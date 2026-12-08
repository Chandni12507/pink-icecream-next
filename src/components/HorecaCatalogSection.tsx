'use client';

import { ArrowDownRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import {
  HORECA_ADDITIONAL_PRODUCTS,
  HORECA_DEMAND_PRODUCTS,
  HORECA_PREMIUM_PRODUCTS,
  PRODUCT_MODAL_DATA,
} from '@/data/products';
import { getFlavourAccent } from '@/lib/flavourColors';

export type HorecaTierFilter = 'all' | 'premium' | 'demand' | 'additional';

interface HorecaCatalogSectionProps {
  activeTier: HorecaTierFilter;
  onTierChange: (tier: HorecaTierFilter) => void;
  /* Temporary cart hide: preserving cart props for later restore
  addedIds: Record<string, boolean>;
  onAdd: (item: {
    id: string;
    name: string;
    category: string;
    pack: string;
    img: string;
  }) => void;
  */
}

export function HorecaCatalogSection({
  activeTier,
  onTierChange,
}: HorecaCatalogSectionProps) {
  const totalPartyPacks =
    HORECA_PREMIUM_PRODUCTS.length +
    HORECA_DEMAND_PRODUCTS.length +
    HORECA_ADDITIONAL_PRODUCTS.length;

  const showPremium = activeTier === 'all' || activeTier === 'premium';
  const showDemand = activeTier === 'all' || activeTier === 'demand';
  const showAdditional = activeTier === 'all' || activeTier === 'additional';

  return (
    <>
      <section className="hrc-hero" aria-label="For Business Party Packs and HORECA Supply">
        <div className="container">
          <nav className="hrc-topbar" aria-label="Breadcrumb">
            <Link href="/" className="hpdp-back-link">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Home</span>
            </Link>
            <div className="hpdp-crumb-trail" aria-hidden="true">
              <span>Home</span>
              <span>/</span>
              <span className="hpdp-crumb-current">For Business</span>
            </div>
          </nav>

          <div className="hrc-hero-grid">
            <div className="hrc-hero-copy">
              <div className="hrc-kicker">
                <span>For Business · Party Packs &amp; HORECA</span>
                <span aria-hidden="true">·</span>
                <span>Hospitality &amp; Banquets</span>
              </div>

              <h1 className="hrc-hero-title">
                Party Packs &amp; <em>Business</em> Supply
              </h1>

              <p className="hrc-hero-sub">
                22 pure dairy Party Pack flavours crafted for events, restaurants, cafés, and
                banquet catering—starting from just ₹60 per 1/2 ltr pack.
              </p>

              <div className="hrc-hero-actions">
                <a href="#horeca-collection" className="hrc-btn-gold">
                  <span>Explore Party Packs</span>
                  <ArrowDownRight size={16} aria-hidden="true" />
                </a>
                <a href="#volume-calculator" className="hrc-btn-ghost">
                  <span>Volume Calculator</span>
                  <ArrowDownRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="hrc-hero-metrics" aria-label="Business Supply Specifications">
                <div>
                  <span className="hrc-metric-val hrc-tabular">22 Flavours</span>
                  <span className="hrc-metric-label">Party Pack Menu</span>
                </div>
                <div>
                  <span className="hrc-metric-val hrc-tabular">From ₹60</span>
                  <span className="hrc-metric-label">1/2 Ltr Starting Price</span>
                </div>
                <div>
                  <span className="hrc-metric-val hrc-tabular">-18°C</span>
                  <span className="hrc-metric-label">Cold-Chain Dispatch</span>
                </div>
              </div>
            </div>

            <div className="hrc-hero-media">
              <img
                src="/assets/images/indian_hotel_buffet.jpg"
                width={1200}
                height={900}
                alt="Luxury Indian hotel buffet dessert counter with artisanal ice cream pans and Indian chef"
                referrerPolicy="no-referrer"
              />
              <div className="hrc-hero-scrim" aria-hidden="true" />
              <div className="hrc-hero-caption">
                <span>Party Packs &amp; Hospitality Service</span>
                <span aria-hidden="true">·</span>
                <span className="hrc-tabular">Starting from ₹60 (1/2 Ltr)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="horeca-collection"
        className="hrc-collection"
        aria-label="Party Packs Flavour Collection"
      >
        <div className="container">
          <div className="hrc-toolbar">
            <div>
              <div className="hrc-kicker hrc-kicker-tight">
                <span className="hrc-tabular">{totalPartyPacks} Party Pack Flavours</span>
                <span aria-hidden="true">·</span>
                <span>1/2 Ltr Starting Prices</span>
              </div>
              <h2 className="hrc-collection-heading">Party Packs Menu</h2>
            </div>

            <div className="hrc-segmented" role="tablist" aria-label="Party Pack Tier Filter">
              <button
                type="button"
                suppressHydrationWarning
                role="tab"
                aria-selected={activeTier === 'all'}
                className={`hrc-seg-btn${activeTier === 'all' ? ' active' : ''}`}
                onClick={() => onTierChange('all')}
              >
                <span>All Party Packs</span>
                <span className="hrc-seg-count hrc-tabular">{totalPartyPacks}</span>
              </button>
              <button
                type="button"
                suppressHydrationWarning
                role="tab"
                aria-selected={activeTier === 'premium'}
                className={`hrc-seg-btn${activeTier === 'premium' ? ' active' : ''}`}
                onClick={() => onTierChange('premium')}
              >
                <span>Dryfruit &amp; Reserves</span>
                <span className="hrc-seg-count hrc-tabular">{HORECA_PREMIUM_PRODUCTS.length}</span>
              </button>
              <button
                type="button"
                suppressHydrationWarning
                role="tab"
                aria-selected={activeTier === 'demand'}
                className={`hrc-seg-btn${activeTier === 'demand' ? ' active' : ''}`}
                onClick={() => onTierChange('demand')}
              >
                <span>Classics &amp; Cookies</span>
                <span className="hrc-seg-count hrc-tabular">{HORECA_DEMAND_PRODUCTS.length}</span>
              </button>
              <button
                type="button"
                suppressHydrationWarning
                role="tab"
                aria-selected={activeTier === 'additional'}
                className={`hrc-seg-btn${activeTier === 'additional' ? ' active' : ''}`}
                onClick={() => onTierChange('additional')}
              >
                <span>Fruit &amp; Specialty</span>
                <span className="hrc-seg-count hrc-tabular">
                  {HORECA_ADDITIONAL_PRODUCTS.length}
                </span>
              </button>
            </div>
          </div>

          {showPremium && (
            <div id="tier-premium" className="horeca-tier-panel active" style={{ marginBottom: activeTier === 'all' ? '3.5rem' : 0 }}>
              {activeTier === 'all' && (
                <div className="hrc-tier-intro">
                  <h3 className="hrc-tier-title">Signature Reserves &amp; Dryfruit Party Packs</h3>
                  <p className="hrc-tier-desc">
                    Rich dryfruit, dark chocolate, and brownie party packs starting from 1/2 ltr packs.
                  </p>
                </div>
              )}

              <div className="hrc-signature-grid">
                {HORECA_PREMIUM_PRODUCTS.map((item) => {
                  const specs = PRODUCT_MODAL_DATA[item.id]?.horecaSpecs;
                  const flavourAccent = getFlavourAccent(item.name);
                  const enquiryHref = `/contact?channel=bulk&product=${encodeURIComponent(
                    `${item.name} (${item.startingPriceLabel})`
                  )}#rfq-form`;

                  return (
                    <article key={item.id} className="hrc-sig-card">
                      <Link href={`/horeca/${item.id}`} className="hrc-sig-media">
                        <img
                          src={item.img}
                          width={800}
                          height={600}
                          alt={item.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                        <div className="hrc-card-scrim" aria-hidden="true" />
                        <div className="hrc-media-meta">
                          <span className="hrc-tabular" style={{ fontWeight: 700, color: '#fff' }}>
                            {item.startingPriceLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>1/2 Ltr Pack</span>
                        </div>
                      </Link>

                      <div className="hrc-sig-body">
                        <div className="hrc-card-meta">
                          <span style={{ color: 'var(--pink-bright)', fontWeight: 700 }}>
                            {item.startingPriceLabel}
                          </span>
                          {specs?.butterfat && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="hrc-tabular">{specs.butterfat}</span>
                            </>
                          )}
                          {flavourAccent && (
                            <span className="hrc-flavour-tag">
                              <span
                                className="flavour-dot"
                                style={{ background: flavourAccent.color }}
                                aria-hidden="true"
                              />
                              <span>{flavourAccent.label}</span>
                            </span>
                          )}
                        </div>

                        <h4 className="hrc-card-title hrc-card-title-lg">
                          <Link href={`/horeca/${item.id}`}>{item.name}</Link>
                        </h4>

                        <p className="hrc-card-desc">{item.desc}</p>

                        <ul className="hrc-note-list">
                          {item.notes.slice(0, 2).map((note) => (
                            <li key={note}>{note}</li>
                          ))}
                        </ul>

                        <div className="hrc-card-actions">
                          <Link href={`/horeca/${item.id}`} className="hrc-btn-outline">
                            <span>View Details</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                          <Link href={enquiryHref} className="hrc-btn-gold hrc-btn-sm">
                            <span>Enquire Now</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {showDemand && (
            <div id="tier-demand" className="horeca-tier-panel active" style={{ marginBottom: activeTier === 'all' ? '3.5rem' : 0 }}>
              <div className="hrc-tier-intro">
                <h3 className="hrc-tier-title">Classic &amp; Cookie Party Packs</h3>
                <p className="hrc-tier-desc">
                  All-time favourite dairy flavours formulated for reliable scoopability and party
                  menus — 1/2 ltr starting prices listed below.
                </p>
              </div>

              <div className="hrc-demand-grid">
                {HORECA_DEMAND_PRODUCTS.map((item) => {
                  const specs = PRODUCT_MODAL_DATA[item.id]?.horecaSpecs;
                  const flavourAccent = getFlavourAccent(item.name);
                  const enquiryHref = `/contact?channel=bulk&product=${encodeURIComponent(
                    `${item.name} (${item.startingPriceLabel})`
                  )}#rfq-form`;

                  return (
                    <article key={item.id} className="hrc-demand-card">
                      <Link href={`/horeca/${item.id}`} className="hrc-demand-media">
                        <img
                          src={item.img}
                          width={600}
                          height={450}
                          alt={item.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                        <div className="hrc-card-scrim" aria-hidden="true" />
                        <div className="hrc-media-meta">
                          <span className="hrc-tabular" style={{ fontWeight: 700, color: '#fff' }}>
                            {item.startingPriceLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>1/2 Ltr Pack</span>
                        </div>
                      </Link>

                      <div className="hrc-demand-body">
                        <div className="hrc-card-meta">
                          <span style={{ color: 'var(--pink-bright)', fontWeight: 700 }}>
                            {item.startingPriceLabel}
                          </span>
                          {specs?.butterfat && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="hrc-tabular">{specs.butterfat}</span>
                            </>
                          )}
                          {flavourAccent && (
                            <span className="hrc-flavour-tag">
                              <span
                                className="flavour-dot"
                                style={{ background: flavourAccent.color }}
                                aria-hidden="true"
                              />
                              <span>{flavourAccent.label}</span>
                            </span>
                          )}
                        </div>

                        <h4 className="hrc-card-title">
                          <Link href={`/horeca/${item.id}`}>{item.name}</Link>
                        </h4>

                        <p className="hrc-card-desc">{item.desc}</p>

                        <div className="hrc-card-actions">
                          <Link href={`/horeca/${item.id}`} className="hrc-btn-outline">
                            <span>Details</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                          <Link href={enquiryHref} className="hrc-btn-gold hrc-btn-sm">
                            <span>Enquire Now</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {showAdditional && (
            <div id="tier-additional" className="horeca-tier-panel active">
              <div className="hrc-tier-intro">
                <h3 className="hrc-tier-title">Fruit &amp; Specialty Party Packs</h3>
                <p className="hrc-tier-desc">
                  Vibrant fruit, pistachio, and festive banquet flavours with 1/2 ltr starting prices.
                </p>
              </div>

              <div className="hrc-specialty-grid">
                {HORECA_ADDITIONAL_PRODUCTS.map((item) => {
                  const specs = PRODUCT_MODAL_DATA[item.id]?.horecaSpecs;
                  const flavourAccent = getFlavourAccent(item.name);
                  const enquiryHref = `/contact?channel=bulk&product=${encodeURIComponent(
                    `${item.name} (${item.startingPriceLabel})`
                  )}#rfq-form`;

                  return (
                    <article key={item.id} className="hrc-spec-card">
                      <Link href={`/horeca/${item.id}`} className="hrc-spec-thumb">
                        <img
                          src={item.img}
                          width={176}
                          height={176}
                          alt={item.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                      </Link>

                      <div className="hrc-spec-info">
                        <div className="hrc-card-meta">
                          <span style={{ color: 'var(--pink-bright)', fontWeight: 700 }}>
                            {item.startingPriceLabel}
                          </span>
                          {specs?.butterfat && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="hrc-tabular">{specs.butterfat}</span>
                            </>
                          )}
                          {flavourAccent && (
                            <span className="hrc-flavour-tag">
                              <span
                                className="flavour-dot"
                                style={{ background: flavourAccent.color }}
                                aria-hidden="true"
                              />
                              <span>{flavourAccent.label}</span>
                            </span>
                          )}
                        </div>
                        <h4 className="hrc-spec-name">
                          <Link href={`/horeca/${item.id}`}>{item.name}</Link>
                        </h4>
                        <p className="hrc-spec-desc">{item.desc}</p>
                      </div>

                      <div className="hrc-spec-actions">
                        <Link href={`/horeca/${item.id}`} className="hrc-btn-outline hrc-btn-xs">
                          <span>Details</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                        <Link href={enquiryHref} className="hrc-btn-gold hrc-btn-xs">
                          <span>Enquire</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          <div className="hrc-cta-band">
            <div className="hrc-cta-copy">
              <div className="hrc-kicker hrc-kicker-tight">
                <span>For Business · Bulk Supply</span>
                <span aria-hidden="true">·</span>
                <span>24-Hour Commercial Turnaround</span>
              </div>
              <h3 className="hrc-cta-title">Need party packs or bulk pricing for your business?</h3>
              <p className="hrc-cta-sub">
                Enquire directly on our Contact form with your chosen flavours and monthly volume for
                custom bulk tier quotes and cold-chain scheduling.
              </p>
            </div>
            <div className="hrc-cta-actions">
              {/* Temporary cart hide: preserving older View Enquiry Cart link
              <Link href="/cart" className="hrc-btn-gold">
                <span>View Enquiry Cart</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              */}
              <Link href="/contact?channel=bulk#rfq-form" className="hrc-btn-gold">
                <span>Send Business Enquiry</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
