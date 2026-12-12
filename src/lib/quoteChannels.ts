import {
  HOME_PRODUCTS,
  HORECA_ADDITIONAL_PRODUCTS,
  HORECA_DEMAND_PRODUCTS,
  HORECA_PREMIUM_PRODUCTS,
  RETAIL_PRODUCTS,
} from '@/data/products';
import type { CartItem } from '@/types';

export type QuoteChannel = 'retail' | 'bulk';
export type ProductChannel = 'retail' | 'horeca';

export function getCartItemChannel(item: {
  id: string;
  category?: string;
  pack?: string;
}): QuoteChannel {
  const cat = (item.category || '').toLowerCase();
  const pack = (item.pack || '').toLowerCase();
  const id = item.id.toLowerCase();

  if (
    cat.includes('horeca') ||
    cat.includes('bulk') ||
    id.startsWith('h-') ||
    id === 'p-bulk-10l' ||
    pack.includes('horeca') ||
    pack.includes('5l') ||
    pack.includes('10l')
  ) {
    return 'bulk';
  }

  return 'retail';
}

export function splitCartByChannel(items: CartItem[]): {
  retailItems: CartItem[];
  bulkItems: CartItem[];
} {
  const retailItems: CartItem[] = [];
  const bulkItems: CartItem[] = [];

  for (const item of items) {
    if (getCartItemChannel(item) === 'bulk') {
      bulkItems.push(item);
    } else {
      retailItems.push(item);
    }
  }

  return { retailItems, bulkItems };
}

const HORECA_RFQ_ITEMS: Array<{ id: string; label: string }> = [
  { id: 'p-bulk-10l', label: '10L Catering Mega Tubs' },
  { id: 'p-bulk-5l', label: '5L HoReCa Scoop Tubs' },
  { id: 'h-pack-signature', label: '1/2 Ltr Signature Reserve Party Packs' },
  { id: 'h-pack-classic', label: '1/2 Ltr Classic Menu Party Packs' },
  { id: 'h-pack-specialty', label: '1/2 Ltr Specialty Flavour Party Packs' },
  { id: 'p-party-dryice', label: 'Dry-Ice Banquet & Event Packs' },
];

const CHANNEL_LOOKUP = new Map<string, ProductChannel>();
const DISPLAY_NAME_LOOKUP = new Map<string, string>();

function registerEntry(key: string, channel: ProductChannel, displayName: string) {
  const norm = key.trim().toLowerCase();
  if (!norm) return;
  CHANNEL_LOOKUP.set(norm, channel);
  DISPLAY_NAME_LOOKUP.set(norm, displayName);
}

for (const item of RETAIL_PRODUCTS) {
  registerEntry(item.id, 'retail', item.name);
  registerEntry(item.name, 'retail', item.name);
  if (item.priceLabel) {
    registerEntry(`${item.name} (${item.priceLabel})`, 'retail', item.name);
  }
}

for (const item of HOME_PRODUCTS) {
  const ch: ProductChannel = item.cat === 'bulk' ? 'horeca' : 'retail';
  registerEntry(item.id, ch, item.name);
  registerEntry(item.name, ch, item.name);
}

for (const item of [
  ...HORECA_PREMIUM_PRODUCTS,
  ...HORECA_DEMAND_PRODUCTS,
  ...HORECA_ADDITIONAL_PRODUCTS,
]) {
  registerEntry(item.id, 'horeca', item.name);
  registerEntry(item.name, 'horeca', item.name);
  if (item.startingPriceLabel) {
    registerEntry(`${item.name} (${item.startingPriceLabel})`, 'horeca', item.name);
  }
}

for (const opt of HORECA_RFQ_ITEMS) {
  registerEntry(opt.id, 'horeca', opt.label);
  registerEntry(opt.label, 'horeca', opt.label);
}

export function getProductChannel(nameOrId: string | undefined | null): ProductChannel | null {
  if (!nameOrId) return null;
  const norm = nameOrId.trim().toLowerCase();
  if (!norm) return null;

  const direct = CHANNEL_LOOKUP.get(norm);
  if (direct) return direct;

  const stripped = norm.replace(/\s*\([^)]*\)\s*$/g, '').trim();
  if (stripped && stripped !== norm) {
    const byBase = CHANNEL_LOOKUP.get(stripped);
    if (byBase) return byBase;
  }

  if (norm.startsWith('r-')) return 'retail';
  if (norm.startsWith('h-') || norm.startsWith('p-bulk')) return 'horeca';
  if (norm.includes('starting from ₹') || norm.includes('party pack & bulk')) return 'horeca';
  return null;
}

export function getCrossChannelConflict(
  targetChannel: ProductChannel,
  items: string[]
): { offending: string[]; expectedChannel: ProductChannel } | null {
  const offending: string[] = [];
  for (const raw of items) {
    const ch = getProductChannel(raw);
    if (ch && ch !== targetChannel) {
      const norm = raw.trim().toLowerCase();
      const stripped = norm.replace(/\s*\([^)]*\)\s*$/g, '').trim();
      const label =
        DISPLAY_NAME_LOOKUP.get(norm) ||
        DISPLAY_NAME_LOOKUP.get(stripped) ||
        raw.trim();
      if (!offending.includes(label)) {
        offending.push(label);
      }
    }
  }
  if (offending.length === 0) return null;
  return {
    offending,
    expectedChannel: targetChannel === 'retail' ? 'horeca' : 'retail',
  };
}

export interface EmailValidationResult {
  valid: boolean;
  normalized: string;
  error?: string;
  suggestion?: string;
}

const DOMAIN_TYPOS: Record<string, string> = {
  'gamil.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cim': 'gmail.com',
  'gmail.om': 'gmail.com',
  'gnail.com': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'yahoo.co': 'yahoo.com',
  'yhaoo.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'hotmal.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outloo.com': 'outlook.com',
  'outlook.con': 'outlook.com',
  'iclod.com': 'icloud.com',
  'icloud.con': 'icloud.com',
  'protonmal.com': 'protonmail.com',
  'redifmail.com': 'rediffmail.com',
  'rediffmal.com': 'rediffmail.com',
};

const BLOCKED_DOMAINS = new Set([
  'example.com',
  'example.org',
  'example.net',
  'test.com',
  'invalid',
  'localhost',
  'mailinator.com',
  'tempmail.com',
  'temp-mail.org',
  'yopmail.com',
  '10minutemail.com',
  'guerrillamail.com',
  'sharklasers.com',
  'trashmail.com',
  'fakeinbox.com',
  'throwawaymail.com',
  'getnada.com',
]);

const EMAIL_SYNTAX_REGEX =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export function validateEmailFormat(raw: string): EmailValidationResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, normalized: '', error: 'Please enter an email address.' };
  }
  if (trimmed.length > 160 || /\s/.test(trimmed)) {
    return {
      valid: false,
      normalized: trimmed,
      error: 'Please enter a valid email address without spaces.',
    };
  }

  const parts = trimmed.split('@');
  if (parts.length !== 2) {
    return { valid: false, normalized: trimmed, error: 'Please enter a valid email address.' };
  }

  const [local, rawDomain] = parts;
  const domain = rawDomain.toLowerCase();
  const normalized = `${local}@${domain}`;

  if (
    !local ||
    local.length > 64 ||
    local.startsWith('.') ||
    local.endsWith('.') ||
    local.includes('..') ||
    !EMAIL_SYNTAX_REGEX.test(normalized)
  ) {
    return {
      valid: false,
      normalized,
      error: 'Please check the email format (e.g. name@company.com).',
    };
  }

  const labels = domain.split('.');
  const tld = labels[labels.length - 1] || '';
  if (labels.length < 2 || !/^[a-z]{2,24}$/i.test(tld)) {
    return {
      valid: false,
      normalized,
      error: 'Please enter an email address with a valid domain ending (e.g. .com, .in).',
    };
  }

  const typoFix = DOMAIN_TYPOS[domain];
  if (typoFix) {
    const suggestion = `${local}@${typoFix}`;
    return {
      valid: false,
      normalized,
      error: `Possible domain typo ("${domain}"). Did you mean ${suggestion}?`,
      suggestion,
    };
  }

  if (BLOCKED_DOMAINS.has(domain)) {
    return {
      valid: false,
      normalized,
      error: 'Please use a real active email address (temporary or placeholder domains are not accepted).',
    };
  }

  return { valid: true, normalized };
}
