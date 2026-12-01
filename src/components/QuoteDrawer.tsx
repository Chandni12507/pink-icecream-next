'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useEnquiry } from '@/context/EnquiryContext';
import { getCartItemChannel, splitCartByChannel } from '@/lib/quoteChannels';

export function QuoteDrawer() {
  const router = useRouter();
  const { cart, isQuoteDrawerOpen, closeQuoteDrawer, updateQty, removeFromCart } = useEnquiry();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { retailItems, bulkItems } = splitCartByChannel(cart);

  const checkoutHref =
    retailItems.length > 0 && bulkItems.length === 0
      ? '/contact?channel=retail#rfq-form'
      : bulkItems.length > 0 && retailItems.length === 0
        ? '/contact?channel=bulk#rfq-form'
        : '/contact#rfq-form';

  useEffect(() => {
    if (!isQuoteDrawerOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuoteDrawer();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isQuoteDrawerOpen, closeQuoteDrawer]);

  return (
    <aside
      id="quote-panel"
      className={`quote-panel${isQuoteDrawerOpen ? ' open' : ''}`}
      aria-label="Quote List Drawer"
    >
      <div className="quote-panel-header">
        <h3>Your Commercial Quote List</h3>
        <button
          ref={closeBtnRef}
          id="quote-panel-close"
          type="button"
          suppressHydrationWarning
          className="quote-panel-close"
          aria-label="Close Quote Panel"
          onClick={closeQuoteDrawer}
        >
          &times;
        </button>
      </div>

      <div id="quote-panel-items" className="quote-panel-body">
        {cart.length === 0 ? (
          <div className="quote-empty">
            Your quote list is empty.
            <br />
            Browse products and add items to request pricing.
          </div>
        ) : (
          cart.map((item) => {
            const channel = getCartItemChannel(item);
            return (
              <div key={item.id} className="quote-item" data-id={item.id}>
                <div className="quote-item-name">
                  {item.name}
                  <div style={{ fontSize: '0.75rem', color: 'rgba(59,31,43,0.6)' }}>
                    {channel === 'bulk' ? 'Bulk / HORECA' : 'Retail'} · {item.pack}
                  </div>
                </div>
                <input
                  type="number"
                  suppressHydrationWarning
                  className="quote-item-qty"
                  value={item.qty}
                  min={1}
                  max={999}
                  aria-label={`Quantity for ${item.name}`}
                  onChange={(e) => updateQty(item.id, parseInt(e.target.value, 10) || 1)}
                />
                <button
                  type="button"
                  suppressHydrationWarning
                  className="quote-item-remove"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeFromCart(item.id)}
                >
                  &times;
                </button>
              </div>
            );
          })
        )}
      </div>

      <div className="quote-panel-footer">
        <button
          id="quote-checkout-btn"
          type="button"
          suppressHydrationWarning
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => {
            closeQuoteDrawer();
            router.push(checkoutHref);
          }}
        >
          Proceed to Enquiry &rarr;
        </button>
      </div>
    </aside>
  );
}
