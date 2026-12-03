'use client';

import { ArrowLeft, ArrowUpRight, Check, Minus, Plus, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useEnquiry } from '@/context/EnquiryContext';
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
  const { addToCart, isInCart } = useEnquiry();
  const specs = product.horecaSpecs;
  const packOptions = specs?.packOptions?.length
    ? specs.packOptions
    : DEFAULT_PACK_OPTIONS(product.pack);

  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedPackIdx(0);
    setQty(1);
    setJustAdded(false);
  }, [product.id]);

  const activePack = packOptions[selectedPackIdx] ?? packOptions[0];
  const cartItemId =
    selectedPackIdx === 0 ? product.id : `${product.id}-${activePack.slug}`;
  const alreadyInCart = isInCart(cartItemId);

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
          <p className="hpdp-desc" id={variant === 'modal' ? 'modal-desc' : undefined}>
            {product.desc}
          </p>
        </div>

        <div className="hpdp-section">
          <div className="hpdp-section-head">
            <span className="hpdp-label">Commercial Pack Format</span>
            <span className="hpdp-yield-readout hpdp-tabular">{activePack.yieldLabel}</span>
          </div>
          <div className="hpdp-pack-grid" role="radiogroup" aria-label="Pack Format">
            {packOptions.map((option, idx) => {
              const selected = idx === selectedPackIdx;
              return (
                <button
                  key={option.slug}
                  type="button"
                  suppressHydrationWarning
                  role="radio"
                  aria-checked={selected}
                  className={`hpdp-pack-btn${selected ? ' selected' : ''}`}
                  onClick={() => setSelectedPackIdx(idx)}
                >
                  <span className="hpdp-pack-name">{option.label}</span>
                  <span className="hpdp-pack-sub hpdp-tabular">
                    {option.yieldLabel} · {option.caseNote}
                  </span>
                </button>
              );
            })}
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
          <div className="hpdp-qty-control">
            <span className="hpdp-label" style={{ marginBottom: 0 }}>
              Units
            </span>
            <div className="hpdp-stepper">
              <button
                type="button"
                suppressHydrationWarning
                className="hpdp-step-btn"
                aria-label="Decrease quantity"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              >
                <Minus size={15} aria-hidden="true" />
              </button>
              <input
                type="number"
                suppressHydrationWarning
                className="hpdp-qty-input hpdp-tabular"
                aria-label="Quantity"
                min={1}
                max={99}
                value={qty}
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
                className="hpdp-step-btn"
                aria-label="Increase quantity"
                onClick={() => setQty((prev) => Math.min(99, prev + 1))}
              >
                <Plus size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hpdp-cta-row">
            <button
              type="button"
              suppressHydrationWarning
              className={`hpdp-cta-primary${justAdded ? ' added' : ''}`}
              id={variant === 'modal' ? 'modal-add-btn' : undefined}
              onClick={handleAdd}
            >
              {justAdded ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>Added to Enquiry Cart</span>
                </>
              ) : alreadyInCart ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>Add More to Enquiry</span>
                </>
              ) : (
                <span>Add to Enquiry Cart</span>
              )}
            </button>

            {variant === 'modal' ? (
              <Link
                href={`/products/${product.id}`}
                className="hpdp-cta-secondary"
                onClick={onClose}
              >
                <span>Full Spec Sheet</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ) : alreadyInCart || justAdded ? (
              <Link href="/cart" className="hpdp-cta-secondary">
                <span>View Enquiry Cart</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <Link href="/contact#rfq-form" className="hpdp-cta-secondary">
                <span>Request Tasting Sample</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {specs?.pairings && specs.pairings.length > 0 && (
          <div className="hpdp-pairings">
            <span className="hpdp-label">Culinary Applications &amp; Service Pairings</span>
            <ul className="hpdp-pairing-list">
              {specs.pairings.map((pairing) => (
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
          <Link href="/products?category=horeca" className="hpdp-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to HORECA Collection</span>
          </Link>
          <div className="hpdp-crumb-trail" aria-hidden="true">
            <span>Products</span>
            <span>/</span>
            <span>HORECA</span>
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
              <Link href="/products?category=horeca" className="hpdp-cta-secondary">
                <span>All HORECA Flavours</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="hpdp-related-grid">
              {relatedHoreca.map((rel) => (
                <Link key={rel.id} href={`/products/${rel.id}`} className="hpdp-related-card">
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
