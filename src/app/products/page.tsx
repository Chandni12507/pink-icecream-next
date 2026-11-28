'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import { useEnquiry } from '@/context/EnquiryContext';
import {
  HORECA_ADDITIONAL_PRODUCTS,
  HORECA_DEMAND_PRODUCTS,
  HORECA_PREMIUM_PRODUCTS,
  PRODUCT_MODAL_DATA,
  RETAIL_PRODUCTS,
} from '@/data/products';

function ProductsContent() {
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
          <span className="section-label section-label-light">Our Product Range</span>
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
                      <div className="retail-card-actions">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => openProductModal(product.id)}
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm add-to-cart-btn"
                          style={isAdded ? { opacity: 0.85 } : undefined}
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
                background: 'var(--blush)',
                border: '2px solid var(--cocoa)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <h3 style={{ marginBottom: '.5rem' }}>Ready to stock our retail range?</h3>
              <p style={{ fontSize: '.95rem', opacity: 0.75, marginBottom: '1.5rem' }}>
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
        <section className="horeca-hero" aria-label="HORECA Premium Collection">
          <div className="horeca-hero-visual" aria-hidden="true">
            <img
              src="/assets/images/hotel-buffet.webp"
              width={1200}
              height={800}
              alt=""
              loading="lazy"
            />
          </div>
          <div className="container horeca-hero-content">
            <span className="horeca-eyebrow">HORECA • Premium Collection</span>
            <h2>
              Crafted for <em>Exceptional</em>
              <br />
              Dining Experiences
            </h2>
            <p className="horeca-hero-sub">
              A curated selection of premium ice cream flavours developed for hotels, fine dining
              restaurants, boutique cafes, and exclusive catering events.
            </p>
            <a
              href="#horeca-collection"
              className="btn-horeca-cta"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '.5rem',
                textDecoration: 'none',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                padding: '1rem 2.25rem',
                borderRadius: 'var(--radius)',
                background: 'linear-gradient(135deg,#c8973d,#e8b85c)',
                color: '#0d0608',
                boxShadow: '5px 5px 0 rgba(200,151,61,.4)',
                transition: '200ms',
              }}
            >
              Explore Premium Collection ↓
            </a>
          </div>
        </section>

        <section
          id="horeca-collection"
          className="section-pad-horeca"
          aria-label="HORECA Flavour Collection"
        >
          <div className="container">
            <div className="horeca-tier-nav" role="tablist">
              <button
                type="button"
                className={`horeca-tier-btn${activeTier === 'premium' ? ' active' : ''}`}
                role="tab"
                aria-selected={activeTier === 'premium'}
                onClick={() => setActiveTier('premium')}
              >
                ★ Premium Flavours
              </button>
              <button
                type="button"
                className={`horeca-tier-btn${activeTier === 'demand' ? ' active' : ''}`}
                role="tab"
                aria-selected={activeTier === 'demand'}
                onClick={() => setActiveTier('demand')}
              >
                Flavours in Demand
              </button>
              <button
                type="button"
                className={`horeca-tier-btn${activeTier === 'additional' ? ' active' : ''}`}
                role="tab"
                aria-selected={activeTier === 'additional'}
                onClick={() => setActiveTier('additional')}
              >
                Additional Flavours
              </button>
            </div>

            <div
              id="tier-premium"
              className={`horeca-tier-panel${activeTier === 'premium' ? ' active' : ''}`}
            >
              <div className="premium-flavour-list">
                {HORECA_PREMIUM_PRODUCTS.map((item) => {
                  const isAdded = Boolean(addedIds[item.id]);
                  const visual = (
                    <div className="pf-visual">
                      <img
                        src={item.img}
                        width={800}
                        height={600}
                        alt={item.alt}
                        loading="lazy"
                      />
                    </div>
                  );
                  const content = (
                    <div className="pf-content">
                      <span className="pf-tier-badge">★ Premium Collection</span>
                      <h3 className="pf-name">{item.name}</h3>
                      <p className="pf-desc">{item.desc}</p>
                      <div className="pf-notes">
                        {item.notes.map((note) => (
                          <span key={note} className="pf-note">
                            {note}
                          </span>
                        ))}
                      </div>
                      <div className="pf-actions">
                        <button
                          type="button"
                          className="btn-pf-view btn btn-sm"
                          onClick={() => openProductModal(item.id)}
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          className="btn-pf-add add-to-cart-btn"
                          style={isAdded ? { opacity: 0.85 } : undefined}
                          onClick={() =>
                            handleAdd({
                              id: item.id,
                              name: item.name,
                              category: 'HORECA Premium',
                              pack: item.pack,
                              img: item.img,
                            })
                          }
                        >
                          {isAdded ? '✓ Added to Cart!' : '+ Add to Enquiry'}
                        </button>
                      </div>
                    </div>
                  );

                  return (
                    <div
                      key={item.id}
                      className={`premium-flavour-card${item.reverse ? ' reverse' : ''} reveal`}
                    >
                      {item.reverse ? (
                        <>
                          {content}
                          {visual}
                        </>
                      ) : (
                        <>
                          {visual}
                          {content}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              id="tier-demand"
              className={`horeca-tier-panel${activeTier === 'demand' ? ' active' : ''}`}
            >
              <div style={{ marginBottom: '2rem' }}>
                <span className="horeca-section-label">High Volume HORECA Staples</span>
                <h3 className="horeca-section-title">Flavours in Demand</h3>
                <p className="horeca-section-sub">
                  Our highest-volume commercial flavours trusted by hotels, restaurant chains, and
                  institutional caterers across India.
                </p>
              </div>
              <div className="demand-grid">
                {HORECA_DEMAND_PRODUCTS.map((item) => {
                  const isAdded = Boolean(addedIds[item.id]);
                  return (
                    <div key={item.id} className="demand-card reveal">
                      <div className="demand-card-img">
                        <img
                          src={item.img}
                          width={400}
                          height={220}
                          alt={item.name}
                          loading="lazy"
                        />
                      </div>
                      <div className="demand-card-body">
                        <h4 className="demand-card-name">{item.name}</h4>
                        <p className="demand-card-desc">{item.desc}</p>
                        <div className="demand-card-actions">
                          <button
                            type="button"
                            className="btn-pf-add add-to-cart-btn"
                            style={isAdded ? { opacity: 0.85 } : undefined}
                            onClick={() =>
                              handleAdd({
                                id: item.id,
                                name: item.name,
                                category: 'HORECA',
                                pack: item.pack,
                                img: item.img,
                              })
                            }
                          >
                            {isAdded ? '✓ Added to Cart!' : '+ Add to Enquiry'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              id="tier-additional"
              className={`horeca-tier-panel${activeTier === 'additional' ? ' active' : ''}`}
            >
              <div style={{ marginBottom: '2rem' }}>
                <span className="horeca-section-label">Specialty &amp; Novelty Range</span>
                <h3 className="horeca-section-title">Additional Flavours</h3>
                <p className="horeca-section-sub">
                  Specialty flavours for bespoke menus, themed events, and restaurants seeking
                  distinctive dessert offerings.
                </p>
              </div>
              <div className="additional-grid">
                {HORECA_ADDITIONAL_PRODUCTS.map((item) => {
                  const isAdded = Boolean(addedIds[item.id]);
                  return (
                    <div key={item.id} className="additional-card reveal">
                      <div className="additional-card-icon">
                        <img
                          src={item.img}
                          width={60}
                          height={60}
                          alt={item.name}
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <div className="additional-card-name">{item.name}</div>
                        <div className="additional-card-desc">{item.desc}</div>
                      </div>
                      <button
                        type="button"
                        className="additional-card-btn add-to-cart-btn"
                        style={isAdded ? { opacity: 0.85 } : undefined}
                        onClick={() =>
                          handleAdd({
                            id: item.id,
                            name: item.name,
                            category: 'HORECA',
                            pack: item.pack,
                            img: item.img,
                          })
                        }
                      >
                        {isAdded ? '✓ Added!' : '+ Enquire'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                marginTop: '4rem',
                background: 'rgba(200,151,61,.08)',
                border: '1px solid rgba(200,151,61,.3)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.5rem',
                textAlign: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '.15em',
                  color: '#c8973d',
                  display: 'block',
                  marginBottom: '.75rem',
                }}
              >
                Bulk HORECA Supply
              </span>
              <h3
                style={{
                  color: '#f8f0e3',
                  marginBottom: '.75rem',
                  fontSize: 'clamp(1.4rem,3vw,2rem)',
                }}
              >
                Ready to place a Bulk Enquiry?
              </h3>
              <p
                style={{
                  color: 'rgba(248,240,227,.65)',
                  fontSize: '.95rem',
                  marginBottom: '1.75rem',
                  marginInline: 'auto',
                }}
              >
                Add flavours to your cart, then submit a HORECA Bulk Enquiry. Our commercial team
                responds within 24 hours with customised logistics and volume feasibility.
              </p>
              <Link
                href="/cart"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '.5rem',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  padding: '1rem 2.25rem',
                  borderRadius: 'var(--radius)',
                  background: 'linear-gradient(135deg,#c8973d,#e8b85c)',
                  color: '#0d0608',
                  textDecoration: 'none',
                  boxShadow: '5px 5px 0 rgba(200,151,61,.35)',
                  transition: '200ms',
                }}
              >
                View Enquiry Cart →
              </Link>
            </div>
          </div>
        </section>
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
