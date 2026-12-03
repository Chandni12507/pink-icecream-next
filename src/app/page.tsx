'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CountUpStat } from '@/components/CountUpStat';
import { Lightbox, type LightboxImage } from '@/components/Lightbox';
import { VolumeCalculator } from '@/components/VolumeCalculator';
import { useEnquiry } from '@/context/EnquiryContext';
import { CONFIG } from '@/data/config';
import {
  BUYER_CATEGORIES,
  FAQS,
  GALLERY_ROW_LEFT,
  GALLERY_ROW_RIGHT,
  INDUSTRY_CARDS,
  SUPPLY_STEPS,
  TESTIMONIALS,
} from '@/data/content';
import { HOME_PRODUCTS, HOME_PRODUCT_TABS } from '@/data/products';
import heroStudioImg from '@/assets/images/hero_pink_icecream_studio_1796280828747.jpg';
import { getAllFlavourAccents, getFlavourSwatchesForText } from '@/lib/flavourColors';

const HERO_FLAVOURS = getAllFlavourAccents();

export default function HomePage() {
  const { addToCart } = useEnquiry();
  const [heroMode, setHeroMode] = useState<'retail' | 'bulk'>('retail');
  const [activeTab, setActiveTab] = useState<string>('all');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [timelineActive, setTimelineActive] = useState(false);
  const [timelineStepsRevealed, setTimelineStepsRevealed] = useState<number>(0);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTimelineActive(true);
      setTimelineStepsRevealed(SUPPLY_STEPS.length);
      return;
    }

    let stepTimers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimelineActive(true);
            stepTimers = SUPPLY_STEPS.map((_, idx) =>
              setTimeout(() => {
                setTimelineStepsRevealed((prev) => Math.max(prev, idx + 1));
              }, idx * 220)
            );
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      stepTimers.forEach(clearTimeout);
    };
  }, []);

  const filteredProducts = useMemo(
    () =>
      activeTab === 'all'
        ? HOME_PRODUCTS
        : HOME_PRODUCTS.filter((p) => p.cat === activeTab),
    [activeTab]
  );

  const allGalleryImages: LightboxImage[] = useMemo(() => {
    const left = GALLERY_ROW_LEFT.map((g) => ({ src: g.img, alt: g.alt }));
    const right = GALLERY_ROW_RIGHT.map((g) => ({ src: g.img, alt: g.alt }));
    return [...left, ...left, ...right, ...right];
  }, []);

  const handleAddQuote = (product: (typeof HOME_PRODUCTS)[number]) => {
    addToCart({
      id: product.id,
      name: product.name,
      category: 'Commercial Range',
      pack: product.pack,
      img: product.img,
      qty: 1,
    });
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
  };

  return (
    <>
      <section className="hero" aria-label="Hero Introduction">
        <div className="container">
          <div className="hero-layout">
            <div className="hero-content">
              <p className="hero-kicker">
                Pure Dairy Creamery · 100% Real Milkfat · Zero Palm Oil
              </p>
              <h1>
                Pure dairy ice cream,
                <br />
                crafted to serve <span className="playful-word">cold.</span>
              </h1>
              <p className="hero-sub">
                {heroMode === 'retail'
                  ? 'Velvety strawberry, Belgian chocolate, and classic Indian flavours churned with fresh cream—available in crisp cones, family 1L tubs, and celebratory party packs.'
                  : 'We manufacture 20,000+ litres daily in our ISO 22000 dairy plant and deliver in -18°C GPS reefer trucks for hotels, caterers, and retail chains.'}
              </p>

              <div
                className="hero-mode-switch"
                role="tablist"
                aria-label="Choose Ordering Channel"
              >
                <button
                  type="button"
                  role="tab"
                  suppressHydrationWarning
                  aria-selected={heroMode === 'retail'}
                  className={`hero-mode-btn${heroMode === 'retail' ? ' active' : ''}`}
                  onClick={() => setHeroMode('retail')}
                >
                  Retail &amp; Home Packs
                </button>
                <button
                  type="button"
                  role="tab"
                  suppressHydrationWarning
                  aria-selected={heroMode === 'bulk'}
                  className={`hero-mode-btn${heroMode === 'bulk' ? ' active' : ''}`}
                  onClick={() => setHeroMode('bulk')}
                >
                  Bulk &amp; HORECA Supply
                </button>
              </div>

              <div className="hero-actions">
                {heroMode === 'retail' ? (
                  <>
                    <Link href="/products" className="btn btn-primary btn-lg">
                      Explore Retail Flavours
                    </Link>
                    <Link
                      href="/contact?channel=retail#rfq-form"
                      className="btn btn-outline-white btn-lg"
                    >
                      Direct Consumer Order
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/contact?channel=bulk#rfq-form"
                      className="btn btn-primary btn-lg"
                    >
                      Request Commercial Quote
                    </Link>
                    <Link
                      href="/products?category=horeca"
                      className="btn btn-outline-white btn-lg"
                    >
                      Browse HORECA Tubs
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="hero-showcase">
              <div className="hero-media">
                <img
                  src={
                    heroMode === 'retail'
                      ? heroStudioImg.src
                      : '/assets/images/hero-factory.webp'
                  }
                  width={1200}
                  height={900}
                  referrerPolicy="no-referrer"
                  alt={
                    heroMode === 'retail'
                      ? 'Creamy strawberry pink and dark chocolate ice cream scoops in a crisp waffle cone beside a chilled stainless steel parlour tub'
                      : 'Clean modern automated ice cream factory with stainless steel tanks and filling line'
                  }
                />
              </div>
              <div className="hero-media-caption">
                <span>
                  {heroMode === 'retail'
                    ? 'Signature Scoops · Cones, Cups & 1L Home Tubs'
                    : 'ISO 22000 Plant · 5L & 10L Catering Tubs · -18°C Cold Chain'}
                </span>
                <span className="hero-flavour-dots" aria-label="Signature flavour colours">
                  {HERO_FLAVOURS.map((flavour) => (
                    <span
                      key={flavour.label}
                      className="hero-flavour-dot"
                      style={{ backgroundColor: flavour.color }}
                      title={flavour.label}
                    />
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="capacity-strip" aria-label="Factory Capacity Figures">
        <div className="container">
          <div className="stat-grid">
            <CountUpStat target={20000} label="Litres / Day Output" />
            <CountUpStat target={1200} label="Cold Storage Pallets" />
            <CountUpStat target={48} label="Dedicated Reefer Fleet" />
            <CountUpStat target={35} label="Distribution Hubs" />
          </div>
        </div>
      </section>

      <section className="marquee-band" aria-label="Buyer Categories">
        <div className="marquee-track">
          {[...BUYER_CATEGORIES, ...BUYER_CATEGORIES].map((item, idx) => (
            <span key={`${item}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center' }}>
              <span className="marquee-item">{item}</span>
              <span className="marquee-sep">•</span>
            </span>
          ))}
        </div>
      </section>

      <div className="wave-divider bg-blush" aria-hidden="true">
        <img src="/assets/svg/wave-divider-cocoa-frost.svg" width={1440} height={40} alt="" />
      </div>

      <section id="volume-calculator" className="section-pad bg-frost" aria-labelledby="calc-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label section-label-frost">Instant Feasibility Test</span>
            <h2 id="calc-heading" className="text-frost">
              Can we handle your volume?
            </h2>
            <p className="text-frost" style={{ marginInline: 'auto', color: 'var(--text-body)' }}>
              Input your estimated monthly requirement and delivery parameters to instantly view
              dispatch batching and vehicle allocation.
            </p>
          </div>

          <VolumeCalculator defaultVolume={15000} maxRange={150000} variant="home" />
        </div>
      </section>

      <div className="wave-divider" style={{ background: 'var(--white)' }} aria-hidden="true">
        <img src="/assets/svg/wave-divider-frost-blush.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-blush" aria-labelledby="timeline-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label">Frictionless Commercial Flow</span>
            <h2 id="timeline-heading">How supply works</h2>
            <p style={{ marginInline: 'auto' }}>
              A transparent, SLA-backed 5-step lifecycle from your first enquiry to repeat automated
              replenishment.
            </p>
          </div>

          <div ref={timelineRef} className="supply-timeline">
            <div className="timeline-track" aria-hidden="true">
              <div
                className="timeline-progress"
                style={{ width: timelineActive ? '100%' : '0' }}
              ></div>
            </div>

            <div className="timeline-steps">
              {SUPPLY_STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  className={`step-item${timelineStepsRevealed > idx ? ' revealed' : ''}`}
                >
                  <div className="step-num">{step.num}</div>
                  <h3 className="step-name">{step.name}</h3>
                  <p className="step-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="wave-divider bg-blush" aria-hidden="true">
        <img src="/assets/svg/wave-divider-blush-cream.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-cream" aria-labelledby="who-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label">Commercial Verticals</span>
            <h2 id="who-heading">Tailored commercial supply programs</h2>
            <p style={{ marginInline: 'auto' }}>
              Whether stocking retail supermarket deep freezers or scooping 5,000 banquet servings,
              we configure pricing and packaging to match your operations.
            </p>
          </div>

          <div className="industry-grid reveal">
            {INDUSTRY_CARDS.map((card) => (
              <div key={card.title} className="industry-card" tabIndex={0}>
                <img
                  src={card.img}
                  width={card.width}
                  height={card.height}
                  loading="lazy"
                  alt={card.alt}
                />
                <div className="industry-card-overlay">
                  <h3 className="industry-card-title">{card.title}</h3>
                  <div className="industry-card-reveal">{card.reveal}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wave-divider bg-cream" aria-hidden="true">
        <img src="/assets/svg/wave-divider-cream-pink.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-blush" aria-labelledby="velocity-heading">
        <div className="container">
          <div className="consumer-split">
            <div className="collage-wrap reveal">
              <span className="sticker-badge">★ High Sell-Through Rate</span>

              <div className="collage-main">
                <img
                  src="/assets/images/consumer-teens-popsicles.jpg"
                  width={800}
                  height={500}
                  loading="lazy"
                  alt="Teenagers happily enjoying Pink Ice Cream popsicles outdoors under blue sky"
                />
              </div>

              <div className="collage-overlay-card">
                <img
                  src="/assets/images/consumer-girl-cone.jpg"
                  width={300}
                  height={400}
                  loading="lazy"
                  alt="Smiling girl holding a fresh scoop of ice cream in a crispy waffle cone"
                />
              </div>
            </div>

            <div className="reveal">
              <span className="section-label">Retail Velocity</span>
              <h2 id="velocity-heading">
                Loved by consumers.
                <br />
                Trusted by high-volume retailers.
              </h2>
              <p
                style={{
                  marginTop: '0.5rem',
                  fontSize: '1.05rem',
                  lineHeight: 1.6,
                  color: 'var(--text-body)',
                }}
              >
                Wholesale buyers know that delivery capacity only matters if the product moves
                rapidly off freezer shelves. Our high-butterfat formulations and colorful impulse
                packaging drive organic footfall and exceptional repeat purchase velocity across
                India.
              </p>

              <div className="velocity-points">
                <div className="velocity-item">
                  <div className="velocity-icon" aria-hidden="true">
                    ⚡
                  </div>
                  <div>
                    <h4>Zero Freezer Stagnation</h4>
                    <p>
                      Fast-moving impulse formats (popsicles, crown cones, portion cups) engineered
                      for high inventory turns and rapid retail cash cycles.
                    </p>
                  </div>
                </div>

                <div className="velocity-item">
                  <div className="velocity-icon" aria-hidden="true">
                    🥛
                  </div>
                  <div>
                    <h4>100% Pure Milk Cream Taste</h4>
                    <p>
                      Zero vegetable oil substitution. Premium creamy mouthfeel that creates brand
                      loyalty and repeat visits to your stores and parlours.
                    </p>
                  </div>
                </div>

                <div className="velocity-item">
                  <div className="velocity-icon" aria-hidden="true">
                    📈
                  </div>
                  <div>
                    <h4>Distributor Margin Protection</h4>
                    <p>
                      Competitive wholesale tiered price structures providing up to 32% gross
                      margins for distributors and modern trade supermarket chains.
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/contact#rfq-form" className="btn btn-primary">
                  Become a Distribution Partner
                </Link>
                <Link href="/products" className="btn btn-outline">
                  Explore Retail Formats
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wave-divider bg-blush" aria-hidden="true">
        <img src="/assets/svg/wave-divider-blush-cream.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-cream" aria-labelledby="products-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label">Commercial Range</span>
            <h2 id="products-heading">Formulated for commercial scale</h2>
            <p style={{ marginInline: 'auto' }}>
              Select SKUs below to populate your commercial RFQ. All batches are manufactured with
              pure dairy cream and natural ingredients.
            </p>
          </div>

          <div className="tabs-nav reveal" role="tablist" aria-label="Product categories">
            {HOME_PRODUCT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                suppressHydrationWarning
                className={`tab-btn${activeTab === tab.cat ? ' active' : ''}`}
                role="tab"
                aria-selected={activeTab === tab.cat}
                data-tab={tab.id}
                onClick={() => setActiveTab(tab.cat)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="products-grid reveal">
            {filteredProducts.map((product) => {
              const isAdded = Boolean(addedIds[product.id]);
              const swatches = getFlavourSwatchesForText(`${product.name} ${product.sizes}`);
              return (
                <div key={product.id} className="product-card" data-cat={product.cat}>
                  <div className="product-card-img">
                    <img
                      src={product.img}
                      width={400}
                      height={400}
                      loading="lazy"
                      alt={product.alt}
                    />
                  </div>
                  <div className="product-card-body">
                    <h3 className="product-card-name">{product.name}</h3>
                    <div className="product-card-sizes">{product.sizes}</div>
                    {swatches.length > 0 && (
                      <div className="flavour-swatch-row" aria-label="Flavour notes">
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
                    <button
                      type="button"
                      suppressHydrationWarning
                      className="btn btn-outline btn-sm add-quote-btn"
                      style={
                        isAdded
                          ? {
                              background: 'var(--blush)',
                              color: 'var(--pink-bright)',
                              borderColor: 'var(--pink-bright)',
                            }
                          : undefined
                      }
                      onClick={() => handleAddQuote(product)}
                    >
                      {isAdded ? '✓ Added to Quote' : 'Add to Quote List'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-4">
            <Link href="/products" className="btn btn-primary btn-lg">
              View Full 42-SKU Commercial Catalogue &rarr;
            </Link>
          </div>
        </div>
      </section>

      <div className="wave-divider bg-cream" aria-hidden="true">
        <img src="/assets/svg/wave-divider-pink-cocoa.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-cocoa text-white" aria-labelledby="coldchain-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label section-label-light">Zero Melt Guarantee</span>
            <h2 id="coldchain-heading" className="text-white">
              Unbroken cold chain &amp; lab certified quality
            </h2>
            <p style={{ marginInline: 'auto', opacity: 0.8 }}>
              From continuous freezing at -25°C to GPS-tracked refrigerated trailers maintaining
              -18°C, we safeguard the crystal structure and shelf life of every batch.
            </p>
          </div>

          <div className="cold-chain-grid reveal">
            <div className="cold-point">
              <div className="cold-icon" aria-hidden="true">
                ❄️
              </div>
              <div>
                <h4>-25°C Blast Tunnel Hardening</h4>
                <p>
                  Rapid core freezing locks micro-crystal emulsion within 40 minutes of filling to
                  guarantee velvety scoop texture.
                </p>
              </div>
            </div>

            <div className="cold-point">
              <div className="cold-icon" aria-hidden="true">
                🚚
              </div>
              <div>
                <h4>Active Reefer Fleet Tracking</h4>
                <p>
                  Every transport truck features live IoT thermal dataloggers with automatic SMS
                  alerts if cabin exceeds -16°C.
                </p>
              </div>
            </div>

            <div className="cold-point">
              <div className="cold-icon" aria-hidden="true">
                🔬
              </div>
              <div>
                <h4>NABL Accredited In-House Lab</h4>
                <p>
                  Daily 14-parameter microbiological, butterfat, and adulteration testing before
                  batch release authorization.
                </p>
              </div>
            </div>

            <div className="cold-point">
              <div className="cold-icon" aria-hidden="true">
                📦
              </div>
              <div>
                <h4>Dry Ice Banquet Liners</h4>
                <p>
                  Custom insulated thermal shippers keeping products solid for 12 hours without
                  active plug-in power.
                </p>
              </div>
            </div>
          </div>

          <div className="cert-badges reveal">
            <div className="cert-badge">
              <span className="cert-badge-icon">✓</span>
              <div>
                <div>FSSAI Central License</div>
                <small style={{ opacity: 0.6 }}>
                  Lic. No. <span data-config-fssai>{CONFIG.fssaiNumber}</span>{' '}
                  <span className="review-tag">[sample – client to confirm]</span>
                </small>
              </div>
            </div>

            <div className="cert-badge">
              <span className="cert-badge-icon">✓</span>
              <div>
                <div>ISO 22000:2018</div>
                <small style={{ opacity: 0.6 }}>
                  Food Safety Management System{' '}
                  <span className="review-tag">[sample – client to confirm]</span>
                </small>
              </div>
            </div>

            <div className="cert-badge">
              <span className="cert-badge-icon">✓</span>
              <div>
                <div>HACCP Certified</div>
                <small style={{ opacity: 0.6 }}>
                  Hazard Analysis &amp; Critical Points{' '}
                  <span className="review-tag">[sample – client to confirm]</span>
                </small>
              </div>
            </div>

            <div className="cert-badge">
              <span className="cert-badge-icon">✓</span>
              <div>
                <div>100% Pure Dairy Cream</div>
                <small style={{ opacity: 0.6 }}>Zero vegetable fat substitution policy</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wave-divider bg-cocoa" aria-hidden="true">
        <img src="/assets/svg/wave-divider-blush-cream.svg" width={1440} height={40} alt="" />
      </div>

      <section className="gallery-section bg-cream" aria-labelledby="gallery-heading">
        <div className="container text-center mb-4 reveal">
          <span className="section-label">Inside Our Facility &amp; Formats</span>
          <h2 id="gallery-heading">Factory floor to field dispatch</h2>
          <p style={{ marginInline: 'auto', maxWidth: '64ch' }}>
            A live visual stream of our processing lines, automated packing bays, refrigerated fleet,
            and finished commercial creations.
          </p>
        </div>

        <div className="gallery-showcase" aria-label="Interactive moving photo gallery">
          <div className="gallery-stream-row row-left">
            {[...GALLERY_ROW_LEFT, ...GALLERY_ROW_LEFT].map((item, idx) => {
              const isDup = idx >= GALLERY_ROW_LEFT.length;
              const globalIdx = idx;
              return (
                <div
                  key={`left-${item.badge}-${idx}`}
                  className="gallery-card"
                  tabIndex={0}
                  aria-hidden={isDup ? 'true' : undefined}
                  onClick={() => setLightboxIdx(globalIdx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIdx(globalIdx);
                    }
                  }}
                >
                  <span className="gallery-card-badge">{item.badge}</span>
                  <img
                    src={item.img}
                    width={600}
                    height={350}
                    loading="lazy"
                    alt={isDup ? '' : item.alt}
                  />
                  <div className="gallery-card-overlay">
                    <div className="gallery-card-caption">
                      <span>{item.caption}</span>
                      <span className="gallery-zoom-icon">🔍</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="gallery-stream-row row-right">
            {[...GALLERY_ROW_RIGHT, ...GALLERY_ROW_RIGHT].map((item, idx) => {
              const isDup = idx >= GALLERY_ROW_RIGHT.length;
              const globalIdx = GALLERY_ROW_LEFT.length * 2 + idx;
              return (
                <div
                  key={`right-${item.badge}-${idx}`}
                  className="gallery-card"
                  tabIndex={0}
                  aria-hidden={isDup ? 'true' : undefined}
                  onClick={() => setLightboxIdx(globalIdx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIdx(globalIdx);
                    }
                  }}
                >
                  <span className="gallery-card-badge">{item.badge}</span>
                  <img
                    src={item.img}
                    width={600}
                    height={350}
                    loading="lazy"
                    alt={isDup ? '' : item.alt}
                  />
                  <div className="gallery-card-overlay">
                    <div className="gallery-card-caption">
                      <span>{item.caption}</span>
                      <span className="gallery-zoom-icon">🔍</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="container text-center mt-3">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'var(--white)',
              border: '1px solid var(--line-pink)',
              padding: '0.45rem 1.25rem',
              borderRadius: '100px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--cocoa)',
            }}
          >
            <span>✨ Hover over any photo to pause movement</span>
            <span style={{ opacity: 0.4 }}>•</span>
            <span>Click to enlarge in full-screen view</span>
          </div>
        </div>
      </section>

      <div className="wave-divider bg-cream" aria-hidden="true">
        <img src="/assets/svg/wave-divider-cream-pink.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-blush" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label">Client Verification</span>
            <h2 id="testimonials-heading">Trusted by high-volume buyers</h2>
            <p style={{ marginInline: 'auto' }}>
              Procurement feedback from our regional distribution networks and hospitality accounts.
            </p>
          </div>

          <div className="testimonials-track reveal">
            {TESTIMONIALS.map((t) => (
              <div key={t.role} className="testimonial-card">
                <div className="testimonial-stars" aria-hidden="true">
                  ★★★★★
                </div>
                <p className="testimonial-quote">{t.quote}</p>
                <div className="testimonial-role">
                  {t.role} <span className="review-tag">[sample – client to confirm]</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wave-divider bg-blush" aria-hidden="true">
        <img src="/assets/svg/wave-divider-blush-cream.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-cream" aria-labelledby="faq-heading">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="text-center mb-4 reveal">
            <span className="section-label">Buyer Clarifications</span>
            <h2 id="faq-heading">Commercial Procurement FAQ</h2>
            <p style={{ marginInline: 'auto' }}>
              Key answers covering order minimums, delivery radius, certifications, and payment
              terms.
            </p>
          </div>

          <div className="faq-list reveal">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="faq-item" data-open={isOpen ? 'true' : undefined}>
                  <button
                    type="button"
                    suppressHydrationWarning
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="faq-answer">
                      {faq.a}{' '}
                      {faq.sample && (
                        <span className="review-tag">[sample – client to confirm]</span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band" aria-label="Call to Action">
        <div className="container reveal">
          <h2>
            Tell us your volume.
            <br />
            We&apos;ll tell you what&apos;s possible.
          </h2>
          <p>
            Whether you require 2,000 Litres for a weekend festival or 100,000 Litres monthly across
            5 states, our operations team will structure an SLA within 24 hours.
          </p>
          <div className="btn-actions">
            <Link href="/contact#rfq-form" className="btn btn-primary btn-lg">
              Request a Bulk Quote
            </Link>
            <Link href="/capacity" className="btn btn-outline btn-lg">
              View Fleet &amp; Hub Map
            </Link>
          </div>
        </div>
      </section>

      <Lightbox
        images={allGalleryImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(idx) => setLightboxIdx(idx)}
      />
    </>
  );
}
