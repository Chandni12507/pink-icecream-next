'use client';

import Link from 'next/link';
import { useEnquiry } from '@/context/EnquiryContext';

export default function CartPage() {
  const { cart, addToCart, decrementOrRemove, removeFromCart, clearCart } = useEnquiry();

  return (
    <>
      <section className="page-hero" aria-label="Enquiry Cart">
        <div className="container">
          <span className="section-label section-label-light">B2B Enquiry</span>
          <h1>Your Enquiry Cart</h1>
          <p>
            This is your commercial interest list, not a shopping cart. No prices are shown or
            committed. Add products you are interested in and submit an enquiry — our sales team
            will follow up within 24–48 hours.
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream" aria-label="Cart Contents">
        <div className="container">
          <div className="cart-page">
            {cart.length === 0 ? (
              <div id="cart-empty-state" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
                <h2 style={{ marginBottom: '.75rem', fontSize: '1.75rem' }}>
                  Your enquiry cart is empty
                </h2>
                <p
                  style={{
                    opacity: 0.7,
                    marginBottom: '2rem',
                    maxWidth: '40ch',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                  }}
                >
                  Browse our retail and HORECA product range and add the products you are
                  interested in to begin your enquiry.
                </p>
                <Link href="/products" className="btn btn-primary">
                  Browse Products →
                </Link>
              </div>
            ) : (
              <div id="cart-filled-state">
                <div className="cart-items-list" id="cart-items-container">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item" data-id={item.id}>
                      <div className="cart-item-img">
                        <img
                          src={item.img || '/assets/images/product-cups.jpg'}
                          alt={item.name}
                          width={80}
                          height={80}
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
                          {item.category} · {item.pack}
                        </div>
                      </div>
                      <div className="cart-item-qty-wrap">
                        <button
                          type="button"
                          className="qty-btn cart-qty-minus"
                          aria-label="Decrease quantity"
                          style={{
                            width: '32px',
                            height: '32px',
                            border: '2px solid var(--cocoa)',
                            borderRadius: '4px',
                            fontWeight: 800,
                            background: 'transparent',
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
                          }}
                        >
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          className="qty-btn cart-qty-plus"
                          aria-label="Increase quantity"
                          style={{
                            width: '32px',
                            height: '32px',
                            border: '2px solid var(--cocoa)',
                            borderRadius: '4px',
                            fontWeight: 800,
                            background: 'transparent',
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
                  ))}
                </div>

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
                  <Link href="/products" className="btn btn-outline">
                    ← Add More Products
                  </Link>
                  <button
                    type="button"
                    id="clear-cart-btn"
                    className="btn btn-ghost"
                    style={{ color: 'var(--pink-ink)' }}
                    onClick={clearCart}
                  >
                    Clear All
                  </button>
                </div>

                <div className="cart-summary">
                  <h3 style={{ marginBottom: '.5rem' }}>Ready to Enquire?</h3>
                  <p
                    style={{
                      fontSize: '.93rem',
                      opacity: 0.75,
                      marginBottom: '1.5rem',
                      maxWidth: '48ch',
                      marginInline: 'auto',
                    }}
                  >
                    No pricing is shown or committed at this stage. Submit your enquiry and our
                    commercial team will respond with availability, volume feasibility, and pricing
                    within 24–48 hours.
                  </p>
                  <Link
                    href="/enquiry"
                    className="btn btn-primary btn-lg"
                    id="proceed-to-enquiry"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Proceed to Enquiry →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
