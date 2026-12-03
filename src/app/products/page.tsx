'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import { HorecaCatalogSection } from '@/components/HorecaCatalogSection';
import { useEnquiry } from '@/context/EnquiryContext';
import { PRODUCT_MODAL_DATA, RETAIL_PRODUCTS } from '@/data/products';
import { getFlavourSwatchesForText } from '@/lib/flavourColors';

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart, openProductModal } = useEnquiry();
  const [activeCat, setActiveCat] = useState<'retail' | 'horeca'>('retail');
  const [activeTier, setActiveTier] = useState<'premium' | 'demand' | 'additional'>('premium');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const horecaPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam === 'horeca') {
      setActiveCat('horeca');
    } else if (catParam === 'retail') {
      setActiveCat('retail');
    }

    const viewParam = searchParams.get('view') || searchParams.get('product');
    if (viewParam && PRODUCT_MODAL_DATA[viewParam]) {
      openProductModal(viewParam);
    }
  }, [searchParams, openProductModal]);

  const handleSelectCat = (cat: 'retail' | 'horeca') => {
    setActiveCat(cat);
    if (cat === 'horeca') {
      setTimeout(() => {
        horecaPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const handleBackToProducts = () => {
    setActiveCat('retail');
    if (searchParams.get('category') === 'horeca') {
      router.replace('/products', { scroll: false });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
      <section className="page-hero" aria-label="Products Introduction">
        <div className="container">
          <span className="section-label">Our Product Range</span>
          <h1>Retail &amp; HORECA Collections</h1>
          <p>
            Premium ice cream crafted for retail partners and hospitality professionals. Select your
            category below to explore products and add to your enquiry list.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: 0 }}>
        <div className="cat-switcher" role="tablist" aria-label="Product Categories">
          <button
            type="button"
            suppressHydrationWarning
            className={`cat-btn${activeCat === 'retail' ? ' active-retail' : ''}`}
            id="btn-retail"
            role="tab"
            aria-selected={activeCat === 'retail'}
            aria-controls="panel-retail"
            onClick={() => handleSelectCat('retail')}
          >
            🛍️ Retail Products
          </button>
          <button
            type="button"
            suppressHydrationWarning
            className={`cat-btn${activeCat === 'horeca' ? ' active-horeca' : ''}`}
            id="btn-horeca"
            role="tab"
            aria-selected={activeCat === 'horeca'}
            aria-controls="panel-horeca"
            onClick={() => handleSelectCat('horeca')}
          >
            ✨ HORECA Premium
          </button>
        </div>
      </div>

      <div
        id="panel-retail"
        className={`cat-panel${activeCat === 'retail' ? ' active' : ''}`}
        role="tabpanel"
        aria-labelledby="btn-retail"
      >
        <section className="section-pad bg-cream" aria-label="Retail Products">
          <div className="container">
            <div className="mb-3">
              <span className="section-label">Retail Range</span>
              <h2>Packaged for Modern Retail</h2>
              <p>
                Pre-packaged ice cream formats designed for supermarkets, distributor networks, and
                retail parlours. Each product is barcoded, sealed, and cold-chain compliant for
                retail shelves.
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
              <h3 style={{ marginBottom: '.5rem' }}>Ready to stock our retail range?</h3>
              <p
                style={{
                  fontSize: '.95rem',
                  color: 'var(--text-body)',
                  marginBottom: '1.5rem',
                  marginInline: 'auto',
                }}
              >
                Add products to your enquiry list, then submit a Retail Enquiry. Our sales team will
                respond within 24 hours.
              </p>
              <Link href="/cart" className="btn btn-primary">
                View Enquiry Cart →
              </Link>
            </div>
          </div>
        </section>
      </div>

      <div
        ref={horecaPanelRef}
        id="panel-horeca"
        className={`cat-panel horeca-panel${activeCat === 'horeca' ? ' active' : ''}`}
        role="tabpanel"
        aria-labelledby="btn-horeca"
      >
        <HorecaCatalogSection
          activeTier={activeTier}
          onTierChange={setActiveTier}
          addedIds={addedIds}
          onAdd={handleAdd}
          onBack={handleBackToProducts}
        />
      </div>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsContent />
    </Suspense>
  );
}
