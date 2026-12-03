'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { useEnquiry } from '@/context/EnquiryContext';
import { PRODUCT_MODAL_DATA, RETAIL_PRODUCTS } from '@/data/products';
import { getFlavourSwatchesForText } from '@/lib/flavourColors';

function RetailContent() {
  const searchParams = useSearchParams();
  const { addToCart, openProductModal } = useEnquiry();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const viewParam = searchParams.get('view') || searchParams.get('product');
    if (viewParam && PRODUCT_MODAL_DATA[viewParam]) {
      openProductModal(viewParam);
    }
  }, [searchParams, openProductModal]);

  const handleAdd = (item: {
    id: string;
    name: string;
    category: string;
    pack: string;
    img: string;
  }) => {
    addToCart({ ...item, qty: 1 });
    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1400);
  };

  return (
    <>
      <section className="page-hero" aria-label="Retail Ice Cream Introduction">
        <div className="container">
          <span className="section-label">Pure Dairy Retail Range</span>
          <h1>Retail Ice Cream Collection</h1>
          <p>
            Crisp waffle cones, layered sundae cups, and classic parlour tubs crafted with 100% real
            dairy cream—ready for direct consumer orders and retail freezers.
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream" aria-label="Retail Products">
        <div className="container">
          <div className="mb-3">
            <span className="section-label">Packaged for Consumers &amp; Parlours</span>
            <h2>Cones, Sundaes &amp; Retail Packs</h2>
            <p>
              Pre-packaged pure dairy ice cream formats designed for direct home enjoyment, retail
              parlours, and supermarket freezer displays.
            </p>
          </div>

          <div className="retail-grid">
            {RETAIL_PRODUCTS.map((product) => {
              const isAdded = Boolean(addedIds[product.id]);
              const swatches = getFlavourSwatchesForText(`${product.name} ${product.desc}`);
              return (
                <div key={product.id} className="retail-card reveal">
                  <div className="retail-card-img">
                    <img
                      src={product.img}
                      width={400}
                      height={260}
                      alt={product.alt}
                      loading="lazy"
                    />
                  </div>
                  <div className="retail-card-body">
                    <span className="retail-card-tag">{product.tag}</span>
                    <h3 className="retail-card-name">{product.name}</h3>
                    <p className="retail-card-desc">{product.desc}</p>
                    {swatches.length > 0 && (
                      <div className="flavour-swatch-row" aria-label="Available flavour accents">
                        {swatches.map((sw) => (
                          <span key={sw.label} className="flavour-swatch-item">
                            <span
                              className="flavour-dot"
                              style={{ background: sw.color }}
                              aria-hidden="true"
                            />
                            <span>{sw.label}</span>
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="retail-card-actions">
                      <button
                        type="button"
                        suppressHydrationWarning
                        className="btn btn-outline btn-sm"
                        onClick={() => openProductModal(product.id)}
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        suppressHydrationWarning
                        className="btn btn-primary btn-sm add-to-cart-btn"
                        style={isAdded ? { opacity: 0.88 } : undefined}
                        onClick={() =>
                          handleAdd({
                            id: product.id,
                            name: product.name,
                            category: 'Retail',
                            pack: product.pack,
                            img: product.img,
                          })
                        }
                      >
                        {isAdded ? '✓ Added to Cart!' : 'Add to Enquiry'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="text-center"
            style={{
              marginTop: '3rem',
              padding: '2rem',
              background: 'var(--white)',
              border: '1.5px solid var(--line-pink)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-hard)',
            }}
          >
            <h3 style={{ marginBottom: '.5rem' }}>Ready to order from our retail range?</h3>
            <p
              style={{
                fontSize: '.95rem',
                color: 'var(--text-body)',
                marginBottom: '1.5rem',
                marginInline: 'auto',
              }}
            >
              Add your favourite retail packs to your quote list or place a direct consumer retail
              order with zero business details required.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/cart" className="btn btn-primary">
                View Quote List →
              </Link>
              <Link href="/contact?channel=retail#rfq-form" className="btn btn-outline">
                Direct Consumer Order
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function RetailPage() {
  return (
    <Suspense fallback={null}>
      <RetailContent />
    </Suspense>
  );
}
