'use client';

import { ArrowDownRight, ArrowLeft, ArrowUpRight, Check, Plus } from 'lucide-react';
import Link from 'next/link';
import {
  HORECA_ADDITIONAL_PRODUCTS,
  HORECA_DEMAND_PRODUCTS,
  HORECA_PREMIUM_PRODUCTS,
  PRODUCT_MODAL_DATA,
} from '@/data/products';
import { getFlavourAccent } from '@/lib/flavourColors';

interface HorecaCatalogSectionProps {
  activeTier: 'premium' | 'demand' | 'additional';
  onTierChange: (tier: 'premium' | 'demand' | 'additional') => void;
  addedIds: Record<string, boolean>;
  onAdd: (item: {
    id: string;
    name: string;
    category: string;
    pack: string;
    img: string;
  }) => void;
  onBack: () => void;
}

export function HorecaCatalogSection({
  activeTier,
  onTierChange,
  addedIds,
  onAdd,
  onBack,
}: HorecaCatalogSectionProps) {
  return (
    <>
      <section className="hrc-hero" aria-label="HORECA Premium Collection">
        <div className="container">
          <nav className="hrc-topbar" aria-label="Breadcrumb">
            <button
              type="button"
              suppressHydrationWarning
              onClick={onBack}
              className="hpdp-back-link"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Products</span>
            </button>
            <div className="hpdp-crumb-trail" aria-hidden="true">
              <span>Products</span>
              <span>/</span>
              <span className="hpdp-crumb-current">HORECA Premium</span>
            </div>
          </nav>

          <div className="hrc-hero-grid">
            <div className="hrc-hero-copy">
              <div className="hrc-kicker">
                <span>HORECA Division</span>
                <span aria-hidden="true">·</span>
                <span>Hospitality &amp; Banquets</span>
              </div>

              <h2 className="hrc-hero-title">
                Crafted for <em>Exceptional</em> Dining Experiences
              </h2>

              <p className="hrc-hero-sub">
                Curated high-butterfat formulations engineered for five-star kitchens, plated
                desserts, boutique cafes, and high-volume banquet service.
              </p>

              <div className="hrc-hero-actions">
                <a href="#horeca-collection" className="hrc-btn-gold">
                  <span>Explore Collection</span>
                  <ArrowDownRight size={16} aria-hidden="true" />
                </a>
                <Link href="/contact#rfq-form" className="hrc-btn-ghost">
                  <span>Request Tasting Kit</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div className="hrc-hero-metrics" aria-label="HORECA Supply Specifications">
                <div>
                  <span className="hrc-metric-val hrc-tabular">600,000 L</span>
                  <span className="hrc-metric-label">Monthly Plant Ceiling</span>
                </div>
                <div>
                  <span className="hrc-metric-val hrc-tabular">-18°C</span>
                  <span className="hrc-metric-label">Active Reefer Fleet</span>
                </div>
                <div>
                  <span className="hrc-metric-val hrc-tabular">5 L &amp; 10 L</span>
                  <span className="hrc-metric-label">Tamper-Sealed Tubs</span>
                </div>
              </div>
            </div>

            <div className="hrc-hero-media">
              <img
                src="/assets/images/hotel-buffet.webp"
                width={1200}
                height={900}
                alt="Luxury hotel buffet dessert service with artisanal ice cream"
                referrerPolicy="no-referrer"
              />
              <div className="hrc-hero-scrim" aria-hidden="true" />
              <div className="hrc-hero-caption">
                <span>Artisan Reserve &amp; Banquet Series</span>
                <span aria-hidden="true">·</span>
                <span className="hrc-tabular">24–48h Hub Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="horeca-collection"
        className="hrc-collection"
        aria-label="HORECA Flavour Collection"
      >
        <div className="container">
          <div className="hrc-toolbar">
            <div>
              <div className="hrc-kicker hrc-kicker-tight">
                <span className="hrc-tabular">16 Foodservice Formulations</span>
                <span aria-hidden="true">·</span>
                <span>100% Pure Dairy</span>
              </div>
              <h3 className="hrc-collection-heading">Hospitality Flavour Ledger</h3>
            </div>

            <div className="hrc-segmented" role="tablist" aria-label="HORECA Tier Filter">
              <button
                type="button"
                suppressHydrationWarning
                role="tab"
                aria-selected={activeTier === 'premium'}
                className={`hrc-seg-btn${activeTier === 'premium' ? ' active' : ''}`}
                onClick={() => onTierChange('premium')}
              >
                <span>Signature Reserves</span>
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
                <span>High-Volume Staples</span>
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
                <span>Specialty &amp; Novelty</span>
                <span className="hrc-seg-count hrc-tabular">
                  {HORECA_ADDITIONAL_PRODUCTS.length}
                </span>
              </button>
            </div>
          </div>

          <div
            id="tier-premium"
            className={`horeca-tier-panel${activeTier === 'premium' ? ' active' : ''}`}
          >
            <div className="hrc-signature-grid">
              {HORECA_PREMIUM_PRODUCTS.map((item) => {
                const isAdded = Boolean(addedIds[item.id]);
                const specs = PRODUCT_MODAL_DATA[item.id]?.horecaSpecs;
                const flavourAccent = getFlavourAccent(item.name);

                return (
                  <article key={item.id} className="hrc-sig-card">
                    <Link href={`/products/${item.id}`} className="hrc-sig-media">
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
                        <span>{item.pack}</span>
                        {specs?.butterfat && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="hrc-tabular">{specs.butterfat}</span>
                          </>
                        )}
                      </div>
                    </Link>

                    <div className="hrc-sig-body">
                      <div className="hrc-card-meta">
                        <span>{specs?.tierLabel ?? 'Artisan Reserve'}</span>
                        {specs?.overrun && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="hrc-tabular">{specs.overrun}</span>
                          </>
                        )}
                        {specs?.moq && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="hrc-tabular">MOQ {specs.moq}</span>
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
                        <Link href={`/products/${item.id}`}>{item.name}</Link>
                      </h4>

                      <p className="hrc-card-desc">{item.desc}</p>

                      <ul className="hrc-note-list">
                        {item.notes.slice(0, 2).map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>

                      <div className="hrc-card-actions">
                        <Link href={`/products/${item.id}`} className="hrc-btn-outline">
                          <span>View Spec Sheet</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          suppressHydrationWarning
                          className={`hrc-btn-gold hrc-btn-sm add-to-cart-btn${isAdded ? ' added' : ''}`}
                          onClick={() =>
                            onAdd({
                              id: item.id,
                              name: item.name,
                              category: 'HORECA Premium',
                              pack: item.pack,
                              img: item.img,
                            })
                          }
                        >
                          {isAdded ? (
                            <>
                              <Check size={14} aria-hidden="true" />
                              <span>Added to Enquiry</span>
                            </>
                          ) : (
                            <>
                              <Plus size={14} aria-hidden="true" />
                              <span>Add to Enquiry</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div
            id="tier-demand"
            className={`horeca-tier-panel${activeTier === 'demand' ? ' active' : ''}`}
          >
            <div className="hrc-tier-intro">
              <h4 className="hrc-tier-title">High-Volume Banquet &amp; Buffet Staples</h4>
              <p className="hrc-tier-desc">
                Essential commercial flavours formulated for reliable scoopability, zero ice
                crystal formation, and rapid replenishment across multi-outlet hotel operations.
              </p>
            </div>

            <div className="hrc-demand-grid">
              {HORECA_DEMAND_PRODUCTS.map((item) => {
                const isAdded = Boolean(addedIds[item.id]);
                const specs = PRODUCT_MODAL_DATA[item.id]?.horecaSpecs;
                const flavourAccent = getFlavourAccent(item.name);

                return (
                  <article key={item.id} className="hrc-demand-card">
                    <Link href={`/products/${item.id}`} className="hrc-demand-media">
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
                        <span>{item.pack}</span>
                        {specs?.butterfat && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="hrc-tabular">{specs.butterfat}</span>
                          </>
                        )}
                      </div>
                    </Link>

                    <div className="hrc-demand-body">
                      <div className="hrc-card-meta">
                        <span>{specs?.overrun ?? 'Smooth Scoop'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="hrc-tabular">{specs?.moq ?? '6 Tubs / Dispatch'}</span>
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
                        <Link href={`/products/${item.id}`}>{item.name}</Link>
                      </h4>

                      <p className="hrc-card-desc">{item.desc}</p>

                      <div className="hrc-card-actions">
                        <Link href={`/products/${item.id}`} className="hrc-btn-outline">
                          <span>Specs</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          suppressHydrationWarning
                          className={`hrc-btn-gold hrc-btn-sm add-to-cart-btn${isAdded ? ' added' : ''}`}
                          onClick={() =>
                            onAdd({
                              id: item.id,
                              name: item.name,
                              category: 'HORECA',
                              pack: item.pack,
                              img: item.img,
                            })
                          }
                        >
                          {isAdded ? (
                            <>
                              <Check size={14} aria-hidden="true" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus size={14} aria-hidden="true" />
                              <span>Add to Enquiry</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div
            id="tier-additional"
            className={`horeca-tier-panel${activeTier === 'additional' ? ' active' : ''}`}
          >
            <div className="hrc-tier-intro">
              <h4 className="hrc-tier-title">Specialty &amp; Menu Novelty Flavours</h4>
              <p className="hrc-tier-desc">
                Distinctive flavour profiles crafted for themed banquet menus, boutique patisseries,
                and seasonal rotation counters.
              </p>
            </div>

            <div className="hrc-specialty-grid">
              {HORECA_ADDITIONAL_PRODUCTS.map((item) => {
                const isAdded = Boolean(addedIds[item.id]);
                const specs = PRODUCT_MODAL_DATA[item.id]?.horecaSpecs;
                const flavourAccent = getFlavourAccent(item.name);

                return (
                  <article key={item.id} className="hrc-spec-card">
                    <Link href={`/products/${item.id}`} className="hrc-spec-thumb">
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
                        <span>{item.pack}</span>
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
                        <Link href={`/products/${item.id}`}>{item.name}</Link>
                      </h4>
                      <p className="hrc-spec-desc">{item.desc}</p>
                    </div>

                    <div className="hrc-spec-actions">
                      <Link href={`/products/${item.id}`} className="hrc-btn-outline hrc-btn-xs">
                        <span>Specs</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        suppressHydrationWarning
                        className={`hrc-btn-gold hrc-btn-xs add-to-cart-btn${isAdded ? ' added' : ''}`}
                        onClick={() =>
                          onAdd({
                            id: item.id,
                            name: item.name,
                            category: 'HORECA',
                            pack: item.pack,
                            img: item.img,
                          })
                        }
                      >
                        {isAdded ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus size={13} aria-hidden="true" />
                            <span>Enquire</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="hrc-cta-band">
            <div className="hrc-cta-copy">
              <div className="hrc-kicker hrc-kicker-tight">
                <span>Bulk HORECA Supply</span>
                <span aria-hidden="true">·</span>
                <span>24-Hour Commercial Turnaround</span>
              </div>
              <h3 className="hrc-cta-title">Ready to structure your kitchen supply?</h3>
              <p className="hrc-cta-sub">
                Add your selected tubs to the enquiry cart, then submit a bulk specification for
                cold-chain scheduling and tiered foodservice pricing.
              </p>
            </div>
            <div className="hrc-cta-actions">
              <Link href="/cart" className="hrc-btn-gold">
                <span>View Enquiry Cart</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/contact#rfq-form" className="hrc-btn-ghost">
                <span>Request Custom Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
