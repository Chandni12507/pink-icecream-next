'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Temporary cart hide: redirecting /cart directly to the Contact enquiry form while keeping older CartPage commented out below.
export default function CartRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/contact#rfq-form');
  }, [router]);

  return (
    <section className="section-pad bg-cream" aria-label="Redirecting to Contact Form">
      <div className="container" style={{ textAlign: 'center', paddingBlock: '4rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
          Redirecting to Contact &amp; Enquiry Form
        </h1>
        <p style={{ opacity: 0.78, marginBottom: '1.5rem', marginInline: 'auto' }}>
          All retail and business enquiries are currently submitted directly through our Contact
          form.
        </p>
        <Link href="/contact#rfq-form" className="btn btn-primary">
          Continue to Contact Form →
        </Link>
      </div>
    </section>
  );
}

/*
import Link from 'next/link';
import { useEnquiry } from '@/context/EnquiryContext';
import { splitCartByChannel } from '@/lib/quoteChannels';
import type { CartItem } from '@/types';

export default function CartPage() {
  const { cart, addToCart, decrementOrRemove, removeFromCart, clearCart } = useEnquiry();
  const { retailItems, bulkItems } = splitCartByChannel(cart);
  const hasRetail = retailItems.length > 0;
  const hasBulk = bulkItems.length > 0;
  const hasBoth = hasRetail && hasBulk;

  const primaryEnquiryHref =
    hasRetail && !hasBulk
      ? '/contact?channel=retail#rfq-form'
      : hasBulk && !hasRetail
        ? '/contact?channel=bulk#rfq-form'
        : '/contact#rfq-form';

  const renderCartItem = (item: CartItem, channelLabel: string) => (
    <div key={item.id} className="cart-item" data-id={item.id}>
      <div className="cart-item-img">
        <img
          src={item.img || '/assets/images/product-cups.jpg'}
          alt={item.name}
          width={80}
          height={80}
          referrerPolicy="no-referrer"
          style={{
            width: '80px',
            height: '80px',
            objectFit: 'cover',
            borderRadius: '8px',
          }}
        />
      </div>
      <div>
        <div className="cart-item-name">{item.name}</div>
        <div className="cart-item-meta">
          {channelLabel} · {item.pack}
        </div>
      </div>
      <div className="cart-item-qty-wrap">
        <button
          type="button"
          suppressHydrationWarning
          className="qty-btn cart-qty-minus"
          aria-label="Decrease quantity"
          style={{
            width: '32px',
            height: '32px',
            border: '1.5px solid var(--line-pink)',
            borderRadius: '4px',
            fontWeight: 800,
            background: 'var(--cream)',
            color: 'var(--cocoa)',
            cursor: 'pointer',
          }}
          onClick={() => decrementOrRemove(item.id)}
        >
          −
        </button>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            minWidth: '32px',
            textAlign: 'center',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {item.qty}
        </span>
        <button
          type="button"
          suppressHydrationWarning
          className="qty-btn cart-qty-plus"
          aria-label="Increase quantity"
          style={{
            width: '32px',
            height: '32px',
            border: '1.5px solid var(--line-pink)',
            borderRadius: '4px',
            fontWeight: 800,
            background: 'var(--cream)',
            color: 'var(--cocoa)',
            cursor: 'pointer',
          }}
          onClick={() =>
            addToCart({
              id: item.id,
              name: item.name,
              category: item.category,
              pack: item.pack,
              img: item.img,
              qty: 1,
            })
          }
        >
          +
        </button>
      </div>
      <button
        type="button"
        suppressHydrationWarning
        className="cart-item-remove"
        aria-label={`Remove ${item.name}`}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--pink-ink)',
          fontSize: '1.8rem',
          cursor: 'pointer',
          padding: '0.25rem 0.5rem',
          lineHeight: 1,
        }}
        onClick={() => removeFromCart(item.id)}
      >
        &times;
      </button>
    </div>
  );

  return (
    <>
      <section className="page-hero" aria-label="Quote List">
        <div className="container">
          <span className="section-label">B2B Quote List</span>
          <h1>Your Commercial Quote List</h1>
          <p>
            Retail ice creams and Bulk HORECA tubs are grouped separately so our commercial desk can
            quote the right pack sizes, minimums, and cold-chain schedules for each buy.
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream" aria-label="Quote List Contents">
        <div className="container">
          <div className="cart-page">
            {cart.length === 0 ? (
              <div id="cart-empty-state" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
                <h2 style={{ marginBottom: '.75rem', fontSize: '1.75rem' }}>
                  Your quote list is empty
                </h2>
                <p
                  style={{
                    color: 'var(--text-body)',
                    marginBottom: '2rem',
                    maxWidth: '42ch',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                  }}
                >
                  Browse our Retail and HORECA product ranges and add ice creams to begin your
                  commercial contact enquiry.
                </p>
                <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link href="/retail" className="btn btn-primary">
                    Browse Retail →
                  </Link>
                  <Link href="/horeca" className="btn btn-outline">
                    Browse HORECA →
                  </Link>
                </div>
              </div>
            ) : (
              <div id="cart-filled-state">
                {hasRetail && (
                  <div style={{ marginBottom: '2rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        marginBottom: '0.9rem',
                        paddingBottom: '0.6rem',
                        borderBottom: '1.5px solid var(--line-pink)',
                      }}
                    >
                      <div>
                        <span className="section-label" style={{ marginBottom: '0.2rem' }}>
                          Retail · Direct Consumer Orders (No Business Details Required)
                        </span>
                        <h2 style={{ fontSize: '1.35rem' }}>
                          Retail Ice Creams ({retailItems.length})
                        </h2>
                      </div>
                      {hasBoth && (
                        <Link
                          href="/contact?channel=retail#rfq-form"
                          className="btn btn-outline btn-sm"
                        >
                          Enquire Retail Only →
                        </Link>
                      )}
                    </div>
                    <div className="cart-items-list" style={{ marginBottom: 0 }}>
                      {retailItems.map((item) => renderCartItem(item, 'Retail Only'))}
                    </div>
                  </div>
                )}

                {hasBulk && (
                  <div style={{ marginBottom: '2rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        marginBottom: '0.9rem',
                        paddingBottom: '0.6rem',
                        borderBottom: '1.5px solid var(--line-pink)',
                      }}
                    >
                      <div>
                        <span className="section-label" style={{ marginBottom: '0.2rem' }}>
                          Bulk / HORECA Channel · 5L &amp; 10L Catering Tubs
                        </span>
                        <h2 style={{ fontSize: '1.35rem' }}>
                          Bulk / HORECA Ice Creams ({bulkItems.length})
                        </h2>
                      </div>
                      {hasBoth && (
                        <Link
                          href="/contact?channel=bulk#rfq-form"
                          className="btn btn-outline btn-sm"
                        >
                          Enquire Bulk Only →
                        </Link>
                      )}
                    </div>
                    <div className="cart-items-list" style={{ marginBottom: 0 }}>
                      {bulkItems.map((item) => renderCartItem(item, 'Bulk / HORECA Only'))}
                    </div>
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    marginTop: '1.5rem',
                    marginBottom: '2.5rem',
                  }}
                >
                  <Link href="/retail" className="btn btn-outline">
                    ← Add Retail Items
                  </Link>
                  <Link href="/horeca" className="btn btn-outline">
                    + Add HORECA Items
                  </Link>
                  <button
                    type="button"
                    suppressHydrationWarning
                    id="clear-cart-btn"
                    className="btn btn-ghost"
                    style={{ color: 'var(--pink-ink)' }}
                    onClick={clearCart}
                  >
                    Clear All
                  </button>
                </div>

                <div className="cart-summary">
                  <h3 style={{ marginBottom: '.5rem' }}>
                    {hasBoth
                      ? 'Ready to Submit Your Commercial Enquiry?'
                      : hasBulk
                        ? 'Ready to Submit Your Bulk / HORECA Enquiry?'
                        : 'Ready to Submit Your Retail Enquiry?'}
                  </h3>
                  <p
                    style={{
                      fontSize: '.93rem',
                      color: 'var(--text-body)',
                      marginBottom: '1.5rem',
                      maxWidth: '56ch',
                      marginInline: 'auto',
                    }}
                  >
                    {hasBoth
                      ? 'Retail ice creams are for direct consumer orders (no company or GST details needed), while Bulk HORECA tubs use our business RFQ form. Proceed below or submit each group separately.'
                      : hasBulk
                        ? 'Continue to our Contact RFQ form with your Bulk / HORECA tubs pre-loaded. Our commercial team responds within 1 working day.'
                        : 'Continue straight to our Consumer Order form with your retail ice creams pre-loaded — only your name, contact, and delivery location are required.'}
                  </p>
                  <div className="cart-actions">
                    <Link
                      href={primaryEnquiryHref}
                      className="btn btn-primary btn-lg"
                      id="proceed-to-enquiry"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      Proceed to Enquiry →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
*/
