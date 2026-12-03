'use client';

import { useEffect, useRef, useState } from 'react';
import { HorecaPdpView } from '@/components/HorecaPdpView';
import { useEnquiry } from '@/context/EnquiryContext';

export function ProductModal() {
  const { activeProductModal, closeProductModal, addToCart, isInCart } = useEnquiry();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeProductModal) {
      setQty(1);
      setJustAdded(false);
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
            <span className="modal-category-badge section-label" id="modal-category">
              {activeProductModal?.category ?? ''}
            </span>
            <h2 className="modal-product-name" id="modal-product-name">
              {activeProductModal?.name ?? ''}
            </h2>
            <p className="modal-desc" id="modal-desc">
              {activeProductModal?.desc ?? ''}
            </p>

            <div className="modal-qty-row">
              <span className="modal-qty-label">Quantity:</span>
              <div className="qty-stepper">
                <button
                  type="button"
                  suppressHydrationWarning
                  className="qty-btn"
                  id="qty-minus"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                >
                  −
                </button>
                <input
                  className="qty-input"
                  type="number"
                  suppressHydrationWarning
                  id="qty-input"
                  value={qty}
                  min={1}
                  max={99}
                  aria-label="Quantity"
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    if (!isNaN(parsed)) {
                      setQty(Math.min(99, Math.max(1, parsed)));
                    }
                  }}
                />
                <button
                  type="button"
                  suppressHydrationWarning
                  className="qty-btn"
                  id="qty-plus"
                  aria-label="Increase quantity"
                  onClick={() => setQty((prev) => Math.min(99, prev + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                suppressHydrationWarning
                className="btn btn-primary"
                id="modal-add-btn"
                style={
                  justAdded
                    ? { background: 'var(--blush)', color: 'var(--pink-bright)', borderColor: 'var(--pink-bright)' }
                    : undefined
                }
                onClick={handleAdd}
              >
                {justAdded
                  ? '✓ Added to Cart!'
                  : inCart
                    ? '✓ Already in Enquiry Cart'
                    : 'Add to Enquiry'}
              </button>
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
