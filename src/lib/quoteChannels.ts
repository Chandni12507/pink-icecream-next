import type { CartItem } from '@/types';

export type QuoteChannel = 'retail' | 'bulk';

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
