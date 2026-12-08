import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { BRAND_NAME } from '@/data/config';
import { FOOD_SAFETY_STAGES, GROWTH_MILESTONES } from '@/data/content';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo';

const ABOUT_TITLE = 'About & ISO 22000 Food Safety Standards';
const ABOUT_DESCRIPTION =
  'Learn how Pink Ice Cream (Baba Food Products, Hyderabad) makes 100% pure dairy ice cream under ISO 22000, FSSAI & HACCP standards.';

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  keywords: [
    'Baba Food Products Hyderabad',
    'Pink Ice Cream factory standards',
    'ISO 22000 FSSAI HACCP ice cream',
    '100% pure dairy ice cream manufacturer',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: 'website',
    title: `${ABOUT_TITLE} | Pink Ice Cream`,
    description: ABOUT_DESCRIPTION,
    url: '/about',
    images: [
      {
        url: '/assets/images/factory-facility.jpg',
        width: 1200,
        height: 800,
        alt: 'Pink Ice Cream industrial dairy manufacturing facility exterior',
      },
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: 'Pink Ice Cream scoops and commercial dairy tubs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${ABOUT_TITLE} | Pink Ice Cream`,
    description: ABOUT_DESCRIPTION,
    images: ['/assets/images/factory-facility.jpg'],
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About & Quality', path: '/about' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: ABOUT_TITLE,
            description: ABOUT_DESCRIPTION,
            url: absoluteUrl('/about'),
          },
        ]}
      />
      <section className="page-hero" aria-label="About Pink Ice Cream">
        <div className="container">
          <span className="section-label">
            Manufacturer Heritage &amp; Quality Systems
          </span>
          <h1>Engineered for scale. Built on pure dairy.</h1>
          <p>
            Founded to solve the reliability gap in India&apos;s commercial ice cream supply. We
            combine automated continuous pasteurization lines with cold-chain fleet management.
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream" aria-labelledby="story-heading">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <span className="section-label">Our Purpose</span>
              <h2 id="story-heading" className="mb-2">
                Solving the commercial supply deficit
              </h2>
              <p className="mb-2">
                For too long, commercial buyers faced a frustrating dilemma: artisanal creameries that
                couldn&apos;t reliably scale past 2,000 litres, or consumer mega-brands that
                prioritised retail ad budgets while offering terrible margins and zero delivery
                flexibility to catering and B2B buyers.
              </p>
              <p className="mb-3">
                <span data-brand-name>{BRAND_NAME}</span> was constructed from day one as an
                industrial B2B partner. Every production tank, pasteuriser, blast freezer, and truck
                in our fleet exists solely to fulfill contract volume specifications on time, intact,
                and at profitable margin structures.{' '}
                <span className="review-tag">[sample – client to confirm]</span>
              </p>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <div>
                  <strong
                    style={{
                      fontSize: '1.8rem',
                      fontFamily: 'var(--font-display)',
                      color: 'var(--pink-ink)',
                      display: 'block',
                    }}
                  >
                    100%
                  </strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Pure Fresh Dairy Cream
                  </span>
                </div>
                <div>
                  <strong
                    style={{
                      fontSize: '1.8rem',
                      fontFamily: 'var(--font-display)',
                      color: 'var(--pink-ink)',
                      display: 'block',
                    }}
                  >
                    0%
                  </strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Palm / Vegetable Oil
                  </span>
                </div>
                <div>
                  <strong
                    style={{
                      fontSize: '1.8rem',
                      fontFamily: 'var(--font-display)',
                      color: 'var(--pink-ink)',
                      display: 'block',
                    }}
                  >
                    -25°C
                  </strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Hardening Standard
                  </span>
                </div>
              </div>
            </div>

            <div className="split-img-wrap reveal">
              <img
                src="/assets/images/factory-facility.jpg"
                width={700}
                height={420}
                loading="lazy"
                alt="Pink Ice Cream industrial manufacturing facility exterior"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="wave-divider bg-cream" aria-hidden="true">
        <img src="/assets/svg/wave-divider-pink-cocoa.svg" width={1440} height={40} alt="" />
      </div>

      <section id="quality" className="section-pad bg-cocoa text-white" aria-labelledby="safety-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label section-label-light">Quality Policy</span>
            <h2 id="safety-heading" className="text-white">
              Our 6-Stage Food Safety Protocol
            </h2>
            <p style={{ marginInline: 'auto', color: 'rgba(255, 255, 255, 0.92)' }}>
              Compliant with ISO 22000:2018 and FSSAI manufacturing regulations. No batch enters the
              distribution tunnel without rigorous laboratory sign-off.
            </p>
          </div>

          <div className="cold-chain-grid reveal">
            {FOOD_SAFETY_STAGES.map((stage) => (
              <div key={stage.num} className="cold-point">
                <div className="cold-icon">{stage.num}</div>
                <div>
                  <h4>{stage.title}</h4>
                  <p>{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="split mt-4 reveal" style={{ alignItems: 'center' }}>
            <div className="split-img-wrap">
              <img
                src="/assets/images/indian_quality_lab.jpg"
                width={700}
                height={525}
                loading="lazy"
                referrerPolicy="no-referrer"
                alt="Indian dairy quality scientist in gloves testing milk fat percentage in NABL lab"
              />
            </div>
            <div>
              <h3 className="text-white mb-2">In-House Microbiological Laboratory</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.92)', marginBottom: '1rem' }}>
                Our plant operates a dedicated testing laboratory staffed by dairy technologists. We
                perform standard plate counts, coliform screening, yeast/mould cultures, and sensory
                organoleptic assessments for every single batch code.
              </p>
              <div className="cert-badges">
                <div className="cert-badge">
                  <span className="cert-badge-icon">✓</span>
                  <div>
                    FSSAI Central Lic. <span className="review-tag">[sample – client to confirm]</span>
                  </div>
                </div>
                <div className="cert-badge">
                  <span className="cert-badge-icon">✓</span>
                  <div>
                    ISO 22000 Certified{' '}
                    <span className="review-tag">[sample – client to confirm]</span>
                  </div>
                </div>
                <div className="cert-badge">
                  <span className="cert-badge-icon">✓</span>
                  <div>
                    HACCP Hazard Audited{' '}
                    <span className="review-tag">[sample – client to confirm]</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="split mt-4 reveal" style={{ alignItems: 'center' }}>
            <div>
              <h3 className="text-white mb-2">Automated High-Speed Extrusion &amp; Glazing</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.92)', marginBottom: '1rem' }}>
                Continuous multi-lane extrusion and nitrogen blast tunnel freezing at -25°C preserve
                the delicate micro-crystal dairy emulsion. Every bar and tub receives automated
                tamper-proof seals before robotic carton palletization.
              </p>
              <ul
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  fontSize: '0.92rem',
                  color: 'rgba(255, 255, 255, 0.92)',
                }}
              >
                <li>✓ Continuous automated conveyor dipping for stick novelties &amp; kulfis</li>
                <li>✓ HEPA-filtered cleanroom packaging environments</li>
                <li>✓ Real-time computerized overrun and density regulation</li>
              </ul>
            </div>
            <div className="split-img-wrap">
              <img
                src="/assets/images/conveyor-bars.jpg"
                width={700}
                height={525}
                loading="lazy"
                alt="Continuous pink ice cream dipping conveyor line"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="wave-divider bg-cocoa" aria-hidden="true">
        <img src="/assets/svg/wave-divider-cocoa-frost.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-frost" aria-labelledby="milestones-heading">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="text-center mb-4 reveal">
            <span className="section-label section-label-frost">Scale Progression</span>
            <h2 id="milestones-heading" className="text-frost">
              Growth Milestones
            </h2>
            <p style={{ marginInline: 'auto', color: 'var(--text-body)' }}>
              Our evolution into one of the region&apos;s leading dedicated B2B ice cream
              manufacturing facilities.
            </p>
          </div>

          <div className="milestones reveal">
            {GROWTH_MILESTONES.map((m) => (
              <div key={m.year} className="milestone">
                <div className="milestone-dot"></div>
                <div>
                  <div className="milestone-year">{m.year}</div>
                  <p className="milestone-text">
                    {m.text} <span className="review-tag">[sample – client to confirm]</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" aria-label="Partner CTA">
        <div className="container reveal">
          <h2>Schedule an audit of our manufacturing facility</h2>
          <p>
            We welcome institutional procurement heads, QA directors, and franchise operators to
            tour our processing floor and inspect our cold storage.
          </p>
          <div className="btn-actions">
            <Link href="/contact#rfq-form" className="btn btn-primary btn-lg">
              Request Factory Tour &amp; Quote
            </Link>
            <Link href="/horeca" className="btn btn-outline btn-lg">
              Explore HORECA Range
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
