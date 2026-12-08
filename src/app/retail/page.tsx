'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useEnquiry } from '@/context/EnquiryContext';
import { PRODUCT_MODAL_DATA, RETAIL_PRODUCTS } from '@/data/products';
import { getFlavourSwatchesForText } from '@/lib/flavourColors';

type RetailGroupFilter = 'All' | 'Cups' | 'Sticks' | 'Cones';

function RetailContent() {
  const searchParams = useSearchParams();
  const { /* addToCart, */ openProductModal } = useEnquiry();
  // Temporary cart hide: preserving older add-to-cart state for later use
  // const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [activeGroup, setActiveGroup] = useState<RetailGroupFilter>('All');

  useEffect(() => {
    const viewParam = searchParams.get('view') || searchParams.get('product');
    if (viewParam && PRODUCT_MODAL_DATA[viewParam]) {
      openProductModal(viewParam);
    }
  }, [searchParams, openProductModal]);

  const counts = useMemo(
    () => ({
      All: RETAIL_PRODUCTS.length,
      Cups: RETAIL_PRODUCTS.filter((p) => p.group === 'Cups').length,
      Sticks: RETAIL_PRODUCTS.filter((p) => p.group === 'Sticks').length,
      Cones: RETAIL_PRODUCTS.filter((p) => p.group === 'Cones').length,
    }),
    []
  );

  const visibleProducts = useMemo(
    () =>
      activeGroup === 'All'
        ? RETAIL_PRODUCTS
        : RETAIL_PRODUCTS.filter((p) => p.group === activeGroup),
    [activeGroup]
  );

  /* Temporary cart hide: preserving older add-to-cart handler for later use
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
  */

  return (
    <>
      <section className="page-hero" aria-label="Locate Us Retail Ice Cream Introduction">
        <div className="container">
          <span className="section-label">Locate Us · Pure Dairy Retail Range</span>
          <h1>Retail Menu — Cups, Sticks &amp; Cones</h1>
          <p>
            Crisp waffle cones, chocolate-dipped sticks, and single-serve cups crafted with 100%
            real dairy cream—ready at our counters and retail freezers near you.
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream" aria-label="Retail Products and Pricing">
        <div className="container">
          <div className="mb-3">
            <span className="section-label">All Retail Items &amp; Prices</span>
            <h2>Cups, Sticks &amp; Cones</h2>
            <p>
              Browse every pure dairy cup, stick bar, and waffle cone with transparent pricing. Click
              any item to view details or enquire directly via our Contact form.
            </p>
          </div>

          <div
            className="tabs-nav"
            role="tablist"
            aria-label="Filter Retail Category"
            style={{ justifyContent: 'flex-start', marginBottom: '2rem' }}
          >
            {(['All', 'Cups', 'Sticks', 'Cones'] as const).map((group) => (
              <button
                key={group}
                type="button"
                suppressHydrationWarning
                role="tab"
                aria-selected={activeGroup === group}
                className={`tab-btn${activeGroup === group ? ' active' : ''}`}
                onClick={() => setActiveGroup(group)}
              >
                {group} ({counts[group]})
              </button>
            ))}
          </div>

          <div className="retail-grid">
            {visibleProducts.map((product) => {
              // const isAdded = Boolean(addedIds[product.id]);
              const swatches = getFlavourSwatchesForText(`${product.name} ${product.desc}`);
              const contactHref = `/contact?channel=retail&product=${encodeURIComponent(
                `${product.name} (${product.priceLabel})`
              )}#rfq-form`;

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
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        marginBottom: '0.35rem',
                      }}
                    >
                      <span className="retail-card-tag" style={{ marginBottom: 0 }}>
                        {product.tag}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: '1.05rem',
                          color: 'var(--pink-bright)',
                          background: 'var(--blush)',
                          border: '1px solid var(--line-pink)',
                          padding: '0.18rem 0.6rem',
                          borderRadius: '8px',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {product.priceLabel}
                      </span>
                    </div>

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

                      <Link href={contactHref} className="btn btn-primary btn-sm">
                        Enquire Now →
                      </Link>

                      {/* Temporary cart hide: preserving older Add to Enquiry cart button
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
                      */}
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
            <h3 style={{ marginBottom: '.5rem' }}>Looking for our ice cream counters or retail orders?</h3>
            <p
              style={{
                fontSize: '.95rem',
                color: 'var(--text-body)',
                marginBottom: '1.5rem',
                marginInline: 'auto',
              }}
            >
              Reach out directly on our Contact form for store locator assistance or personal retail
              enquiries—no business details required.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {/* Temporary cart hide: preserving older View Quote List CTA
              <Link href="/cart" className="btn btn-primary">
                View Quote List →
              </Link>
              */}
              <Link href="/contact?channel=retail#rfq-form" className="btn btn-primary">
                Enquire on Contact Form →
              </Link>
              <Link href="/horeca" className="btn btn-outline">
                Explore For Business (Party Packs)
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
