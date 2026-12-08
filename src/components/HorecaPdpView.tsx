'use client';

import { ArrowLeft, ArrowUpRight, /* Check, Minus, Plus, */ X } from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';
// Temporary cart hide: preserving EnquiryContext import for later use
// import { useEnquiry } from '@/context/EnquiryContext';
import { PRODUCT_MODAL_DATA } from '@/data/products';
import { getFlavourAccent } from '@/lib/flavourColors';
import type { HorecaPackOption, ProductModalData } from '@/types';

interface HorecaPdpViewProps {
  product: ProductModalData;
  variant?: 'page' | 'modal';
  onClose?: () => void;
}

const DEFAULT_PACK_OPTIONS = (pack: string): HorecaPackOption[] => [
  {
    slug: 'default',
    label: pack,
    yieldLabel: '55 Scoops (90 ml)',
    caseNote: 'Tamper-sealed HORECA tub',
  },
];

export function HorecaPdpView({ product, variant = 'page', onClose }: HorecaPdpViewProps) {
  // Temporary cart hide: preserving older cart state for later restore
  // const { addToCart, isInCart } = useEnquiry();
  const specs = product.horecaSpecs;
  const packOptions = specs?.packOptions?.length
    ? specs.packOptions
    : DEFAULT_PACK_OPTIONS(product.pack);

  const activePack = packOptions[0];
  /*
  const cartItemId =
    selectedPackIdx === 0 ? product.id : `${product.id}-${activePack.slug}`;
  const alreadyInCart = isInCart(cartItemId);
  */

  const relatedHoreca = useMemo(() => {
    if (variant !== 'page') return [];
    const allHoreca = Object.values(PRODUCT_MODAL_DATA).filter(
      (p) => p.horeca && p.id !== product.id
    );
    const sameTier = allHoreca.filter(
      (p) => p.horecaSpecs?.tierLabel === specs?.tierLabel
    );
    const pool = sameTier.length >= 3 ? sameTier : allHoreca;
    return pool.slice(0, 3);
  }, [product.id, specs?.tierLabel, variant]);

  /*
  const handleAdd = () => {
    addToCart({
      id: cartItemId,
      name: product.name,
      category: product.category,
      pack: activePack.label,
      img: product.img,
      qty,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };
  */

  const contactHref = `/contact?channel=bulk&product=${encodeURIComponent(
    `${product.name}${product.priceLabel ? ` (${product.priceLabel})` : ''}`
  )}#rfq-form`;

  const mainGrid = (
    <div className={`hpdp-grid${variant === 'modal' ? ' hpdp-grid-modal' : ''}`}>
      <div className="hpdp-gallery">
        <div className="hpdp-image-frame">
          <img
            src={product.img}
            alt={product.name}
            width={720}
            height={600}
            referrerPolicy="no-referrer"
          />
          <div className="hpdp-image-scrim" aria-hidden="true" />
          <div className="hpdp-image-caption">
            <span>{specs?.tierLabel ?? product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="hpdp-tabular">{specs?.storageTemp ?? '-18°C Cold Chain'}</span>
          </div>
        </div>

        {variant === 'page' && (
          <div className="hpdp-assurance-row">
            <div>
              <span className="hpdp-meta-label">Cold Chain</span>
              <span className="hpdp-meta-value hpdp-tabular">-18°C Active Reefer</span>
            </div>
            <div>
              <span className="hpdp-meta-label">Formulation</span>
              <span className="hpdp-meta-value">100% Pure Dairy Cream</span>
            </div>
            <div>
              <span className="hpdp-meta-label">Lead Time</span>
              <span className="hpdp-meta-value hpdp-tabular">24–48h Hub Dispatch</span>
            </div>
          </div>
        )}
      </div>

      <div className="hpdp-module">
        <div className="hpdp-module-head">
          <div className="hpdp-kicker">
            <span>{product.category}</span>
            {specs?.flavourProfile && (
              <>
                <span aria-hidden="true">·</span>
                <span>{specs.flavourProfile}</span>
              </>
            )}
            {(() => {
              const accent = getFlavourAccent(product.name);
              return accent ? (
                <span className="hrc-flavour-tag">
                  <span
                    className="flavour-dot"
                    style={{ background: accent.color }}
                    aria-hidden="true"
                  />
                  <span>{accent.label}</span>
                </span>
              ) : null;
            })()}
          </div>
          {variant === 'page' ? (
            <h1 className="hpdp-title">{product.name}</h1>
          ) : (
            <h2 className="hpdp-title" id="modal-product-name">
              {product.name}
            </h2>
          )}
          {product.priceLabel && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                marginTop: '0.4rem',
                marginBottom: '0.35rem',
                padding: '0.28rem 0.75rem',
                borderRadius: '8px',
                background: 'var(--blush)',
                border: '1px solid var(--line-pink)',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '0.95rem',
                color: 'var(--pink-bright)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <span>{product.priceLabel}</span>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-body)' }}>
                (Bulk HORECA · 1/2 Ltr Starting)
              </span>
            </div>
          )}
          <p className="hpdp-desc" id={variant === 'modal' ? 'modal-desc' : undefined}>
            {product.desc}
          </p>
        </div>

        <div className="hpdp-section">
          <div className="hpdp-section-head">
            <span className="hpdp-label">Commercial Supply Format</span>
            <span className="hpdp-yield-readout hpdp-tabular">Bulk Only</span>
          </div>
          <div className="hpdp-pack-grid">
            <div className="hpdp-pack-btn selected">
              <span className="hpdp-pack-name">{activePack.label}</span>
              <span className="hpdp-pack-sub hpdp-tabular">
                {activePack.yieldLabel} · {activePack.caseNote}
              </span>
            </div>
          </div>
        </div>

        {specs && (
          <div className="hpdp-specs-grid" aria-label="Technical Specifications">
            <div className="hpdp-spec-cell">
              <span className="hpdp-spec-key">Butterfat</span>
              <span className="hpdp-spec-val hpdp-tabular">{specs.butterfat}</span>
            </div>
            <div className="hpdp-spec-cell">
              <span className="hpdp-spec-key">Texture / Overrun</span>
              <span className="hpdp-spec-val hpdp-tabular">{specs.overrun}</span>
            </div>
            <div className="hpdp-spec-cell">
              <span className="hpdp-spec-key">Shelf Life</span>
              <span className="hpdp-spec-val hpdp-tabular">{specs.shelfLife}</span>
            </div>
            <div className="hpdp-spec-cell">
              <span className="hpdp-spec-key">Minimum Order</span>
              <span className="hpdp-spec-val hpdp-tabular">{specs.moq}</span>
            </div>
          </div>
        )}

        <div className="hpdp-purchase-bar">
          {/* Temporary cart hide: preserving unit qty & cart controls for later restore
          <div className="hpdp-qty-control"> ... </div>
          */}

          <div className="hpdp-cta-row">
            <Link
              href={contactHref}
              className="hpdp-cta-primary"
              id={variant === 'modal' ? 'modal-add-btn' : undefined}
              onClick={variant === 'modal' ? onClose : undefined}
            >
              <span>Enquire Now</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            {variant === 'modal' ? (
              <Link
                href={`/horeca/${product.id}`}
                className="hpdp-cta-secondary"
                onClick={onClose}
              >
                <span>Full Details</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <Link href={contactHref} className="hpdp-cta-secondary">
                <span>Request Business Quote</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {specs?.pairings && specs.pairings.length > 0 && (
          <div className="hpdp-pairings">
            <span className="hpdp-label">Culinary Applications &amp; Service Pairings</span>
            <ul className="hpdp-pairing-list">
              {(variant === 'modal' ? specs.pairings.slice(0, 2) : specs.pairings).map((pairing) => (
                <li key={pairing}>{pairing}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );

  if (variant === 'modal') {
    return (
      <div className="hpdp-modal-shell">
        <button
          type="button"
          suppressHydrationWarning
          className="hpdp-modal-close"
          id="modal-close-btn"
          aria-label="Close product details"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
        {mainGrid}
      </div>
    );
  }

  return (
    <div className="hpdp-page">
      <div className="container">
        <nav className="hpdp-breadcrumb" aria-label="Breadcrumb">
          <Link href="/horeca" className="hpdp-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to For Business</span>
          </Link>
          <div className="hpdp-crumb-trail" aria-hidden="true">
            <span>Home</span>
            <span>/</span>
            <span>For Business</span>
            <span>/</span>
            <span className="hpdp-crumb-current">{product.name}</span>
          </div>
        </nav>

        {mainGrid}

        {relatedHoreca.length > 0 && (
          <section className="hpdp-related" aria-labelledby="related-horeca-heading">
            <div className="hpdp-related-header">
              <div>
                <span className="hpdp-kicker">Continue Exploring</span>
                <h2 id="related-horeca-heading" className="hpdp-related-title">
                  Complementary HORECA Flavours
                </h2>
              </div>
              <Link href="/horeca" className="hpdp-cta-secondary">
                <span>All HORECA Flavours</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="hpdp-related-grid">
              {relatedHoreca.map((rel) => (
                <Link key={rel.id} href={`/horeca/${rel.id}`} className="hpdp-related-card">
                  <div className="hpdp-related-img">
                    <img
                      src={rel.img}
                      alt={rel.name}
                      width={400}
                      height={300}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="hpdp-related-body">
                    <span className="hpdp-related-meta">
                      {rel.horecaSpecs?.tierLabel ?? rel.category} · {rel.pack}
                    </span>
                    <h3 className="hpdp-related-name">{rel.name}</h3>
                    <p className="hpdp-related-desc">{rel.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
