'use client';

import Link from 'next/link';
import { useEffect, useRef /* , useState */ } from 'react';
import { HorecaPdpView } from '@/components/HorecaPdpView';
import { useEnquiry } from '@/context/EnquiryContext';

export function ProductModal() {
  const { activeProductModal, closeProductModal /* , addToCart, isInCart */ } = useEnquiry();
  // Temporary cart hide: preserving qty & cart controls for later restore
  // const [qty, setQty] = useState(1);
  // const [justAdded, setJustAdded] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeProductModal) {
      // setQty(1);
      // setJustAdded(false);
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProductModal]);

  useEffect(() => {
    if (!activeProductModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProductModal();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeProductModal, closeProductModal]);

  /* Temporary cart hide: preserving handleAdd for later restore
  const handleAdd = () => {
    if (!activeProductModal) return;
    addToCart({
      id: activeProductModal.id,
      name: activeProductModal.name,
      category: activeProductModal.category,
      pack: activeProductModal.pack,
      img: activeProductModal.img,
      qty,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const inCart = activeProductModal ? isInCart(activeProductModal.id) : false;
  */

  const contactHref = activeProductModal
    ? `/contact?channel=${activeProductModal.horeca ? 'bulk' : 'retail'}&product=${encodeURIComponent(
        `${activeProductModal.name}${activeProductModal.priceLabel ? ` (${activeProductModal.priceLabel})` : ''}`
      )}#rfq-form`
    : '/contact#rfq-form';

  return (
    <div
      id="product-modal-overlay"
      className={`product-modal-overlay${activeProductModal ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-name"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeProductModal();
      }}
    >
      {activeProductModal?.horeca ? (
        <div className="product-modal horeca-modal hpdp-modal-box" id="product-modal-box">
          <HorecaPdpView
            product={activeProductModal}
            variant="modal"
            onClose={closeProductModal}
          />
        </div>
      ) : (
        <div className="product-modal" id="product-modal-box">
          <button
            ref={closeBtnRef}
            type="button"
            suppressHydrationWarning
            className="modal-close"
            id="modal-close-btn"
            aria-label="Close product details"
            onClick={closeProductModal}
          >
            ×
          </button>

          <div className="modal-img-side">
            {activeProductModal && (
              <img
                id="modal-img"
                src={activeProductModal.img}
                alt={activeProductModal.name}
                width={460}
                height={460}
                referrerPolicy="no-referrer"
              />
            )}
          </div>

          <div className="modal-content-side">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                flexWrap: 'wrap',
              }}
            >
              <span className="modal-category-badge section-label" id="modal-category">
                {activeProductModal?.category ?? ''}
              </span>
              {activeProductModal?.priceLabel && (
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '0.95rem',
                    color: 'var(--pink-bright)',
                    background: 'var(--blush)',
                    border: '1px solid var(--line-pink)',
                    padding: '0.18rem 0.6rem',
                    borderRadius: '8px',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {activeProductModal.priceLabel}
                </span>
              )}
            </div>

            <h2 className="modal-product-name" id="modal-product-name">
              {activeProductModal?.name ?? ''}
            </h2>
            <p className="modal-desc" id="modal-desc">
              {activeProductModal?.desc ?? ''}
            </p>

            {activeProductModal?.highlights && activeProductModal.highlights.length > 0 && (
              <div className="modal-highlights-grid" aria-label="Product Specifications">
                {activeProductModal.highlights.map((highlight) => {
                  const [label, ...rest] = highlight.split(':');
                  const value = rest.join(':').trim();
                  return (
                    <div key={highlight} className="modal-highlight-item">
                      {value ? (
                        <>
                          <span className="modal-highlight-key">{label}</span>
                          <span className="modal-highlight-val">{value}</span>
                        </>
                      ) : (
                        <span className="modal-highlight-val">{highlight}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {activeProductModal?.servingNote && (
              <p className="modal-serving-note">{activeProductModal.servingNote}</p>
            )}

            {/* Temporary cart hide: preserving qty stepper for later restore
            <div className="modal-qty-row"> ... </div>
            */}

            <div className="modal-actions">
              <Link
                href={contactHref}
                className="btn btn-primary"
                id="modal-add-btn"
                onClick={closeProductModal}
              >
                Enquire Now →
              </Link>
              {/* Temporary cart hide: preserving Add to Enquiry button for later restore
              <button
                type="button"
                suppressHydrationWarning
                className="btn btn-primary"
                id="modal-add-btn"
                onClick={handleAdd}
              >
                {justAdded ? '✓ Added to Cart!' : inCart ? '✓ Already in Enquiry Cart' : 'Add to Enquiry'}
              </button>
              */}
              <button
                type="button"
                suppressHydrationWarning
                className="btn btn-outline"
                id="modal-close-btn2"
                onClick={closeProductModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
