import { NextResponse } from 'next/server';
import {
  buildEnquirySubject,
  dispatchEnquiryEmail,
  generateReferenceId,
  getRecipientEmail,
  persistEnquiryRecord,
  type StoredEnquiryRecord,
  validateEnquiryBody,
} from '@/lib/enquiryMailer';

export const runtime = 'nodejs';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 30;
const ipHits = new Map<string, number[]>();

const DEDUPE_TTL_MS = 2 * 60 * 1000;
const recentSubmissions = new Map<string, { expiresAt: number; result: Record<string, unknown> }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, prev);
    return true;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  if (ipHits.size > 1000) {
    for (const [k, list] of ipHits.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) ipHits.delete(k);
    }
  }
  return false;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions in a short time. Please wait a few minutes.' },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Malformed JSON body.' }, { status: 400 });
  }

  if (rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)) {
    const honeypot = (rawBody as Record<string, unknown>).companyWebsite;
    if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: 'PIC-FILTERED',
        to: getRecipientEmail(),
        subject: 'Enquiry received',
        channel: 'retail',
        emailDelivered: false,
      });
    }
  }

  const validation = validateEnquiryBody(rawBody);
  if (!validation.ok) {
    return NextResponse.json(
      { ok: false, error: validation.error, fields: validation.fields },
      { status: 400 }
    );
  }

  const payload = validation.data;
  const dedupeKey = payload.clientSubmissionId
    ? `${payload.clientSubmissionId}:${payload.channel}`
    : null;

  if (dedupeKey) {
    const now = Date.now();
    for (const [key, entry] of recentSubmissions.entries()) {
      if (entry.expiresAt <= now) recentSubmissions.delete(key);
    }
    const existing = recentSubmissions.get(dedupeKey);
    if (existing) {
      return NextResponse.json(existing.result);
    }
  }

  const to = getRecipientEmail();
  const referenceId = generateReferenceId(payload.channel);
  const subject = buildEnquirySubject(payload.channel, referenceId);
  const submittedAt = new Date().toISOString();

  const delivery = await dispatchEnquiryEmail(
    { referenceId, channel: payload.channel, subject, submittedAt, payload },
    to
  );

  const record: StoredEnquiryRecord = {
    referenceId,
    channel: payload.channel,
    to,
    subject,
    emailDelivered: delivery.delivered,
    deliveryProvider: delivery.provider,
    submittedAt,
    payload,
  };

  await persistEnquiryRecord(record);

  const responsePayload = {
    ok: true,
    referenceId,
    channel: payload.channel,
    to,
    subject,
    submittedAt,
    emailDelivered: delivery.delivered,
    deliveryProvider: delivery.provider,
  };

  if (dedupeKey) {
    recentSubmissions.set(dedupeKey, {
      expiresAt: Date.now() + DEDUPE_TTL_MS,
      result: responsePayload,
    });
  }

  return NextResponse.json(responsePayload);
}
