import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import nodemailer, { type Transporter } from 'nodemailer';
import { getCrossChannelConflict, validateEmailFormat } from '@/lib/quoteChannels';
import type { CartItem } from '@/types';

export type EnquiryChannel = 'retail' | 'horeca';

export interface EmailDomainVerificationResult {
  ok: boolean;
  normalized: string;
  mxVerified: boolean;
  error?: string;
  suggestion?: string;
}

const DNS_TIMEOUT_MS = 3500;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => {
      setTimeout(() => reject(Object.assign(new Error('DNS timeout'), { code: 'ETIMEOUT' })), ms);
    }),
  ]);
}

export async function verifyEmailDeliverable(rawEmail: string): Promise<EmailDomainVerificationResult> {
  const format = validateEmailFormat(rawEmail);
  if (!format.valid) {
    return {
      ok: false,
      normalized: format.normalized,
      mxVerified: false,
      error: format.error,
      suggestion: format.suggestion,
    };
  }

  const domain = format.normalized.split('@')[1];
  if (!domain) {
    return {
      ok: false,
      normalized: format.normalized,
      mxVerified: false,
      error: 'Please enter a valid email address.',
    };
  }

  try {
    const mxRecords = await withTimeout(dns.resolveMx(domain), DNS_TIMEOUT_MS);
    if (Array.isArray(mxRecords) && mxRecords.length > 0 && mxRecords.some((r) => Boolean(r.exchange))) {
      return { ok: true, normalized: format.normalized, mxVerified: true };
    }
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === 'ETIMEOUT' || code === 'EAI_AGAIN' || code === 'ECONNREFUSED') {
      return { ok: true, normalized: format.normalized, mxVerified: false };
    }
    if (code !== 'ENODATA' && code !== 'ENOTFOUND') {
      return { ok: true, normalized: format.normalized, mxVerified: false };
    }
  }

  try {
    const aRecords = await withTimeout(dns.resolve4(domain), DNS_TIMEOUT_MS);
    if (Array.isArray(aRecords) && aRecords.length > 0) {
      return { ok: true, normalized: format.normalized, mxVerified: true };
    }
  } catch {
    // Continue to AAAA / failure
  }

  try {
    const aaaaRecords = await withTimeout(dns.resolve6(domain), DNS_TIMEOUT_MS);
    if (Array.isArray(aaaaRecords) && aaaaRecords.length > 0) {
      return { ok: true, normalized: format.normalized, mxVerified: true };
    }
  } catch {
    // Domain cannot receive mail
  }

  return {
    ok: false,
    normalized: format.normalized,
    mxVerified: false,
    error: `The email domain "${domain}" could not be verified to receive emails. Please check for typos.`,
  };
}

export interface ValidatedEnquiryPayload {
  channel: EnquiryChannel;
  buyerType: string;
  company: string;
  contact: string;
  phone: string;
  email: string;
  deliveryAddress: string;
  city: string;
  state: string;
  volume: string;
  frequency: string;
  gst: string;
  products: string[];
  quoteItems: CartItem[];
  message: string;
  clientSubmissionId?: string;
}

export interface StoredEnquiryRecord {
  referenceId: string;
  channel: EnquiryChannel;
  to: string;
  subject: string;
  emailDelivered: boolean;
  deliveryProvider: 'smtp' | 'resend' | 'ledger_queue';
  submittedAt: string;
  payload: ValidatedEnquiryPayload;
}

const DEFAULT_RECIPIENT = 'sales@pinkicecream.in';
const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'pink-ice-cream-data')
  : path.resolve(process.cwd(), 'data');
const LEDGER_FILE = path.resolve(DATA_DIR, 'enquiries.jsonl');

let writeQueue: Promise<void> = Promise.resolve();
let cachedTransporter: Transporter | null = null;
let cachedTransportSignature = '';

function sanitizeHeaderValue(value: string, maxLen = 180): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeText(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getRecipientEmail(): string {
  const configured =
    process.env.ENQUIRY_TO_EMAIL?.trim() || process.env.RECEIVER_EMAIL?.trim();
  if (configured && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configured)) {
    return sanitizeHeaderValue(configured, 160);
  }
  return DEFAULT_RECIPIENT;
}

export function generateReferenceId(channel: EnquiryChannel): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const code = crypto.randomBytes(3).toString('hex').toUpperCase();
  const prefix = channel === 'retail' ? 'RTL' : 'HRC';
  return `PIC-${prefix}-${y}${m}${d}-${code}`;
}

export function buildEnquirySubject(channel: EnquiryChannel, referenceId: string): string {
  const label = channel === 'retail' ? 'retail' : 'horeca';
  return sanitizeHeaderValue(`Enquiry for ${label} [Ref: ${referenceId}]`, 180);
}

export function validateEnquiryBody(raw: unknown): {
  ok: true;
  data: ValidatedEnquiryPayload;
} | {
  ok: false;
  error: string;
  fields?: Record<string, boolean>;
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Invalid enquiry payload.' };
  }

  const body = raw as Record<string, unknown>;
  const rawChannel = sanitizeText(body.channel, 20).toLowerCase();
  const channel: EnquiryChannel =
    rawChannel === 'retail' ? 'retail' : 'horeca';

  const contact = sanitizeText(body.contact, 120);
  const phone = sanitizeText(body.phone, 32);
  const email = sanitizeText(body.email, 160);
  const city = sanitizeText(body.city, 100);
  const state = sanitizeText(body.state, 100);
  const deliveryAddress = sanitizeText(body.deliveryAddress, 320);
  const company = sanitizeText(body.company, 160);
  const buyerType = sanitizeText(body.buyerType, 80) || (channel === 'retail' ? 'Direct Consumer (Retail)' : 'HoReCa');
  const volume = sanitizeText(body.volume, 80);
  const frequency = sanitizeText(body.frequency, 60);
  const gst = sanitizeText(body.gst, 32);
  const message = sanitizeText(body.message, 4000);
  const clientSubmissionId = sanitizeText(body.clientSubmissionId, 80) || undefined;

  const products = Array.isArray(body.products)
    ? body.products
        .filter((item): item is string => typeof item === 'string')
        .map((item) => sanitizeText(item, 80))
        .filter(Boolean)
        .slice(0, 50)
    : [];

  const quoteItems: CartItem[] = Array.isArray(body.quoteItems)
    ? body.quoteItems
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
        .slice(0, 100)
        .map((item) => ({
          id: sanitizeText(item.id, 60) || 'item',
          name: sanitizeText(item.name, 140) || 'Ice Cream Item',
          category: sanitizeText(item.category, 80) || (channel === 'retail' ? 'Retail' : 'HORECA'),
          pack: sanitizeText(item.pack, 100) || 'Standard Pack',
          img: sanitizeText(item.img, 300),
          qty: Math.max(1, Math.min(9999, Number(item.qty) || 1)),
        }))
    : [];

  const emailCheck = validateEmailFormat(email);
  const fields: Record<string, boolean> = {
    contact: contact.length < 2,
    phone: !/^[0-9+\s()-]{8,20}$/.test(phone),
    email: !emailCheck.valid,
    city: city.length < 2,
    state: state.length < 2,
    deliveryAddress: channel === 'retail' ? deliveryAddress.length < 4 : false,
    company: channel === 'horeca' ? company.length < 2 : false,
  };

  if (Object.values(fields).some(Boolean)) {
    return {
      ok: false,
      error:
        fields.email && emailCheck.error
          ? emailCheck.error
          : 'Please check highlighted fields and try again.',
      fields,
    };
  }

  const messageProductMentions = message
    .split('\n')
    .map((line) => line.match(/^(?:Enquiring about|Product)\s*:\s*(.+)$/i)?.[1]?.trim() || '')
    .filter(Boolean);

  const productItemsToCheck = [
    ...products,
    ...quoteItems.flatMap((item) => [item.id, item.name]),
    ...messageProductMentions,
  ];
  const channelConflict = getCrossChannelConflict(channel, productItemsToCheck);
  if (channelConflict) {
    return {
      ok: false,
      error:
        channel === 'retail'
          ? `HORECA / bulk products (${channelConflict.offending.join(', ')}) cannot be enquired in the Retail form. Please switch to Bulk / HORECA Business (B2B).`
          : `Retail products (${channelConflict.offending.join(', ')}) cannot be enquired in the HORECA bulk form. Please switch to Direct Consumer (Retail).`,
      fields: { products: true },
    };
  }

  return {
    ok: true,
    data: {
      channel,
      buyerType,
      company: channel === 'retail' ? 'Direct Consumer' : company,
      contact,
      phone,
      email: emailCheck.normalized,
      deliveryAddress,
      city,
      state,
      volume,
      frequency,
      gst,
      products,
      quoteItems,
      message,
      clientSubmissionId,
    },
  };
}

export function buildEnquiryEmailContent(
  record: Pick<StoredEnquiryRecord, 'referenceId' | 'channel' | 'subject' | 'submittedAt' | 'payload'>
): { text: string; html: string } {
  const { payload, referenceId, channel, submittedAt } = record;
  const isRetail = channel === 'retail';

  const itemsText =
    payload.quoteItems.length > 0
      ? payload.quoteItems
          .map((item, i) => `  ${i + 1}. ${item.name} (${item.pack}) × ${item.qty}`)
          .join('\n')
      : payload.products.length > 0
        ? `  Formats selected: ${payload.products.join(', ')}`
        : '  General enquiry (no specific SKUs attached)';

  const textLines = [
    `Pink Ice Cream — New ${isRetail ? 'Retail Consumer' : 'HORECA / Bulk'} Enquiry`,
    `Reference ID: ${referenceId}`,
    `Submitted At: ${submittedAt}`,
    `Channel: ${isRetail ? 'Retail' : 'HORECA / Bulk'}`,
    '',
    `Name / Contact: ${payload.contact}`,
    ...(isRetail ? [] : [`Company / Business: ${payload.company}`, `Buyer Type: ${payload.buyerType}`]),
    `Phone / WhatsApp: ${payload.phone}`,
    `Email: ${payload.email}`,
    ...(isRetail && payload.deliveryAddress ? [`Delivery Address: ${payload.deliveryAddress}`] : []),
    `City / State: ${payload.city}, ${payload.state}`,
    ...(isRetail
      ? []
      : [
          `Estimated Monthly Volume: ${payload.volume || 'Not specified'}`,
          `Preferred Delivery Cadence: ${payload.frequency || 'Not specified'}`,
          `GSTIN: ${payload.gst || 'Not provided'}`,
        ]),
    '',
    'Requested Products:',
    itemsText,
    '',
    `Customer Notes / Requirements:`,
    payload.message || 'None provided.',
  ];

  const rows: Array<[string, string]> = [
    ['Reference ID', referenceId],
    ['Channel', isRetail ? 'Retail (Direct Consumer)' : 'HORECA / Bulk Business'],
    ['Submitted At', new Date(submittedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'],
    ['Contact Name', payload.contact],
    ...(isRetail
      ? []
      : ([
          ['Company / Business', payload.company],
          ['Buyer Category', payload.buyerType],
        ] as Array<[string, string]>)),
    ['Phone / WhatsApp', payload.phone],
    ['Email', payload.email],
    ...(isRetail && payload.deliveryAddress
      ? ([['Delivery Address', payload.deliveryAddress]] as Array<[string, string]>)
      : []),
    ['City & State', `${payload.city}, ${payload.state}`],
    ...(isRetail
      ? []
      : ([
          ['Monthly Volume', payload.volume || 'Not specified'],
          ['Delivery Cadence', payload.frequency || 'Not specified'],
          ['GSTIN', payload.gst || 'Not provided'],
        ] as Array<[string, string]>)),
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #f3d5dd;font-weight:700;color:#492a32;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #f3d5dd;color:#4a3339;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  const itemsHtml =
    payload.quoteItems.length > 0
      ? `<ul style="margin:8px 0 0;padding-left:20px;color:#4a3339;">${payload.quoteItems
          .map(
            (item) =>
              `<li style="margin-bottom:6px;"><strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.pack)} &times; ${escapeHtml(String(item.qty))}</li>`
          )
          .join('')}</ul>`
      : payload.products.length > 0
        ? `<p style="margin:8px 0 0;color:#4a3339;">${escapeHtml(payload.products.join(', '))}</p>`
        : '<p style="margin:8px 0 0;color:#7b5c64;">General enquiry (no specific SKUs attached).</p>';

  const html = `
<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background:#fff4f5;font-family:Arial,Helvetica,sans-serif;color:#492a32;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1.5px solid #f3d5dd;border-radius:16px;overflow:hidden;">
    <div style="background:#e83f78;color:#ffffff;padding:20px 24px;">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;opacity:0.9;">
        Pink Ice Cream &mdash; ${isRetail ? 'Retail Consumer Desk' : 'HORECA & Bulk Desk'}
      </div>
      <h1 style="margin:6px 0 0;font-size:22px;line-height:1.25;">${escapeHtml(record.subject)}</h1>
    </div>
    <div style="padding:22px 24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${rowsHtml}
      </table>

      <div style="margin-top:20px;padding:14px 16px;background:#fff9fa;border:1px solid #f3d5dd;border-radius:10px;">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#d62f68;">
          Requested Ice Creams &amp; Formats
        </div>
        ${itemsHtml}
      </div>

      <div style="margin-top:16px;padding:14px 16px;background:#fff9fa;border:1px solid #f3d5dd;border-radius:10px;">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#d62f68;">
          Customer Notes / Requirements
        </div>
        <p style="margin:8px 0 0;font-size:14px;line-height:1.55;white-space:pre-wrap;color:#4a3339;">${escapeHtml(
          payload.message || 'None provided.'
        )}</p>
      </div>
    </div>
    <div style="padding:14px 24px;background:#fef1f5;font-size:12px;color:#7b5c64;border-top:1px solid #f3d5dd;">
      Reply directly to this email to respond to <strong>${escapeHtml(payload.contact)}</strong> (${escapeHtml(payload.email)}).
    </div>
  </div>
</body>
</html>`.trim();

  return { text: textLines.join('\n'), html };
}

function getSmtpTransporter(): Transporter | null {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) return null;

  const host = process.env.SMTP_HOST?.trim() || 'smtpout.secureserver.net';
  const port = Number(process.env.SMTP_PORT?.trim() || '465') || 465;
  const secureEnv = process.env.SMTP_SECURE?.trim();
  const secure =
    port === 465 ? true : port === 587 ? false : secureEnv ? secureEnv !== 'false' : false;

  const sig = `${host}:${port}:${secure}:${user}:${pass.length}`;
  if (!IS_SERVERLESS && cachedTransporter && cachedTransportSignature === sig) {
    return cachedTransporter;
  }

  const transporter = nodemailer.createTransport({
    pool: !IS_SERVERLESS,
    ...(IS_SERVERLESS ? {} : { maxConnections: 5, maxMessages: 100 }),
    host,
    port,
    secure,
    ...(port === 587 && !secure ? { requireTLS: true } : {}),
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: { user, pass },
  });

  if (!IS_SERVERLESS) {
    cachedTransporter = transporter;
    cachedTransportSignature = sig;
  }
  return transporter;
}

export async function dispatchEnquiryEmail(
  record: Pick<StoredEnquiryRecord, 'referenceId' | 'channel' | 'subject' | 'submittedAt' | 'payload'>,
  to: string
): Promise<{ delivered: boolean; provider: 'smtp' | 'resend' | 'ledger_queue' }> {
  const { text, html } = buildEnquiryEmailContent(record);
  const replyToName = sanitizeHeaderValue(record.payload.contact, 100).replace(/"/g, '');
  const replyToEmail = sanitizeHeaderValue(record.payload.email, 160);
  const replyTo = `"${replyToName}" <${replyToEmail}>`;

  const transporter = getSmtpTransporter();
  if (transporter) {
    const smtpUser = process.env.SMTP_USER?.trim() || '';
    const smtpUserDomain = smtpUser.split('@')[1]?.toLowerCase() || '';
    const configuredFrom = sanitizeHeaderValue(process.env.SMTP_FROM?.trim() || '', 180);
    const configuredFromMatchesDomain =
      configuredFrom &&
      smtpUserDomain &&
      configuredFrom.toLowerCase().includes(`@${smtpUserDomain}`);
    const fromHeader = configuredFromMatchesDomain
      ? configuredFrom
      : `"Pink Ice Cream" <${smtpUser}>`;

    try {
      await transporter.sendMail({
        from: fromHeader,
        to,
        replyTo,
        subject: record.subject,
        text,
        html,
      });
      return { delivered: true, provider: 'smtp' };
    } catch (err) {
      console.error('[enquiry-mailer] SMTP delivery failed, persisting to ledger queue:', err);
    } finally {
      if (IS_SERVERLESS) {
        transporter.close();
      }
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fallbackFrom = 'Pink Ice Cream <onboarding@resend.dev>';
    const configuredResendFrom =
      sanitizeHeaderValue(process.env.RESEND_FROM?.trim() || '', 180) ||
      sanitizeHeaderValue(process.env.SMTP_FROM?.trim() || '', 180) ||
      fallbackFrom;

    const sendViaResend = async (fromAddress: string) =>
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [to],
          reply_to: replyToEmail,
          subject: record.subject,
          text,
          html,
        }),
      });

    try {
      let res = await sendViaResend(configuredResendFrom);
      if (!res.ok && configuredResendFrom !== fallbackFrom && (res.status === 403 || res.status === 422)) {
        const errText = await res.text().catch(() => '');
        console.warn('[enquiry-mailer] Resend rejected custom sender, retrying with onboarding@resend.dev:', res.status, errText);
        res = await sendViaResend(fallbackFrom);
      }

      if (res.ok) {
        return { delivered: true, provider: 'resend' };
      }
      const errBody = await res.text().catch(() => '');
      console.error('[enquiry-mailer] Resend API returned non-2xx:', res.status, errBody);
    } catch (err) {
      console.error('[enquiry-mailer] Resend delivery failed, persisting to ledger queue:', err);
    }
  }

  return { delivered: false, provider: 'ledger_queue' };
}

export function persistEnquiryRecord(record: StoredEnquiryRecord): Promise<void> {
  const line = JSON.stringify(record) + '\n';
  const task = writeQueue.then(async () => {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.appendFile(LEDGER_FILE, line, 'utf8');
    } catch (err) {
      console.warn('[enquiry-ledger] Non-fatal ledger write failure:', err);
    }
  });
  writeQueue = task.catch(() => {});
  return task;
}
