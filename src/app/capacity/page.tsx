'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CountUpStat } from '@/components/CountUpStat';
import { VolumeCalculator } from '@/components/VolumeCalculator';
import { HUB_LEAD_TIMES, STATES_SERVED } from '@/data/content';

const CHAIN_NODES = [
  { icon: '🏭', title: 'Continuous Factory', sub: 'Pasteurisation & Extrusion' },
  { icon: '❄️', title: '-25°C Blast Tunnel', sub: '1,200 Pallet High Bay' },
  { icon: '🚛', title: 'GPS Reefer Fleet', sub: 'Live -18°C Telematics' },
  { icon: '🏪', title: 'Your Commercial Freezer', sub: 'Verified Dock Receipt' },
];

export default function CapacityPage() {
  const diagramRef = useRef<HTMLDivElement | null>(null);
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const el = diagramRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLitCount(CHAIN_NODES.length);
      return;
    }

    let timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            timers = CHAIN_NODES.map((_, i) =>
              setTimeout(() => {
                setLitCount((prev) => Math.max(prev, i + 1));
              }, i * 350)
            );
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <>
      <section className="page-hero" aria-label="Capacity Introduction">
        <div className="container">
          <span className="section-label">Volume Security &amp; Fleet Proof</span>
          <h1>Can you supply our volume? Yes. Reliably.</h1>
          <p>
            B2B buyers cannot afford mid-season stockouts or melting trucks. Here is the verified
            infrastructure, production tonnage, and thermal cold-chain behind every consignment.
          </p>
        </div>
      </section>

      <section className="capacity-strip" aria-label="Verified Factory Capacity">
        <div className="container">
          <div className="stat-grid">
            <CountUpStat target={600000} label="Monthly Litre Ceiling" />
            <CountUpStat target={1200} label="Pallet Deep Freeze Bays" />
            <CountUpStat target={48} label="Multi-Temp Reefer Trucks" />
            <CountUpStat target={99} label="% On-Time In-Full (OTIF)" />
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream" aria-labelledby="chain-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label">End-to-End Cold Protocol</span>
            <h2 id="chain-heading">The Unbroken Supply Chain</h2>
            <p style={{ marginInline: 'auto' }}>
              How our dairy infrastructure maintains strict -18°C product integrity from dairy intake
              to your walk-in freezer.
            </p>
          </div>

          <div ref={diagramRef} className="supply-chain-diagram reveal">
            <div className="chain-nodes">
              {CHAIN_NODES.map((node, i) => (
                <div key={node.title} style={{ display: 'contents' }}>
                  <div className={`chain-node${litCount > i ? ' lit' : ''}`}>
                    <div className="chain-icon">{node.icon}</div>
                    <div className="chain-label">
                      <strong>{node.title}</strong>
                      <br />
                      <small style={{ color: 'var(--text-muted)' }}>{node.sub}</small>
                    </div>
                  </div>
                  {i < CHAIN_NODES.length - 1 && (
                    <div className={`chain-arrow${litCount > i ? ' lit' : ''}`}>
                      <div className="chain-arrow-fill"></div>
                      <div className="chain-dot"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="split mt-4 reveal" style={{ alignItems: 'center' }}>
            <div>
              <span className="section-label">Factory Hardware</span>
              <h3>German &amp; Italian Engineered Processing Lines</h3>
              <p className="mb-2">
                Our automated filling lines package up to 120 tubs per minute with nitrogen-flushed
                closures. Double hermetic sealing prevents frost formation and oxygen migration,
                guaranteeing 12 months of peak shelf life.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem' }}>
                <li>✓ CIP (Clean-in-Place) automated sanitisation between flavour changes</li>
                <li>✓ In-line X-ray and metal detection on every individual carton</li>
                <li>✓ Batch barcode tracing linked directly to milk supplier tanker source</li>
              </ul>
            </div>
            <div className="split-img-wrap">
              <img
                src="/assets/images/production-line.webp"
                width={700}
                height={500}
                loading="lazy"
                alt="Automated ice cream manufacturing lines with technicians"
              />
            </div>
          </div>

          <div className="split mt-4 reveal" style={{ alignItems: 'center' }}>
            <div className="split-img-wrap">
              <img
                src="/assets/images/reefer-truck.webp"
                width={700}
                height={500}
                loading="lazy"
                alt="Dedicated bulk ice cream supply refrigerated delivery truck loading cartons"
              />
            </div>
            <div>
              <span className="section-label">Dedicated Fleet</span>
              <h3>48 Heavy-Duty Refrigerated Transport Vehicles</h3>
              <p className="mb-2">
                Our proprietary fleet of multi-temp reefer trucks is purpose-built for bulk carton
                pallets. Active cooling maintains -18°C throughout urban congestion and inter-state
                highway transit.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem' }}>
                <li>✓ Live GPS location and thermal telematics accessible to consignee</li>
                <li>✓ Hydraulic tailgate lift for rapid ground-level pallet offloading</li>
                <li>✓ Pre-cooled cargo compartments prior to factory dock loading</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="wave-divider bg-cream" aria-hidden="true">
        <img src="/assets/svg/wave-divider-cocoa-frost.svg" width={1440} height={40} alt="" />
      </div>

      <section id="coverage" className="section-pad bg-frost" aria-labelledby="coverage-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label section-label-frost">Distribution Network</span>
            <h2 id="coverage-heading" className="text-frost">
              Pan-India Hubs &amp; Indicative Lead Times
            </h2>
            <p style={{ marginInline: 'auto', color: 'var(--text-body)' }}>
              Strategically located secondary cold-storage depots ensure rapid next-day dispatches to
              all major commercial metros.
            </p>
          </div>

          <div className="coverage-wrap reveal">
            <div
              style={{
                background: 'var(--white)',
                border: '1.5px solid var(--line-pink)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                display: 'flex',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-hard)',
              }}
            >
              <img
                src="/assets/svg/india-map.svg"
                width={460}
                height={520}
                alt="Map of India showing Pink Ice Cream manufacturing plant and regional distribution hubs"
              />
            </div>

            <div>
              <h3 className="text-frost mb-2">Regional Hubs &amp; Dispatches</h3>
              <p className="text-frost mb-3" style={{ fontSize: '0.95rem' }}>
                Hover or inspect any hub below to review standard transit times for scheduled full
                truckloads and shared reefer dispatches:
              </p>

              <table className="lead-time-table mb-3" aria-label="Lead Time Schedule">
                <thead>
                  <tr>
                    <th>Hub / Territory</th>
                    <th>Coverage Radius</th>
                    <th>Standard Lead Time</th>
                  </tr>
                </thead>
                <tbody>
                  {HUB_LEAD_TIMES.map((row) => (
                    <tr key={row.hub}>
                      <td>
                        <strong>{row.hub}</strong> {row.city}
                      </td>
                      <td>{row.radius}</td>
                      <td>{row.leadTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h4 className="text-frost mb-1" style={{ fontSize: '0.95rem' }}>
                Primary States Served:
              </h4>
              <div className="state-chips">
                {STATES_SERVED.map((state) => (
                  <span key={state.label} className="state-chip" title={state.title}>
                    {state.label}
                  </span>
                ))}
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.75rem',
                  fontStyle: 'italic',
                }}
              >
                * Lead times indicate transit duration after batch release. Contract buyers receive
                guaranteed weekly scheduled time-slots.{' '}
                <span className="review-tag">[sample – client to confirm]</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wave-divider" style={{ background: 'var(--white)' }} aria-hidden="true">
        <img src="/assets/svg/wave-divider-blush-cream.svg" width={1440} height={40} alt="" />
      </div>

      <section className="section-pad bg-cream" aria-labelledby="capacity-calc-heading">
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label">Fleet Allocation Simulation</span>
            <h2 id="capacity-calc-heading">Run your volume requirement</h2>
            <p style={{ marginInline: 'auto' }}>
              Simulate delivery cadence, drop sizing, and reefer vehicle dedication for your
              business.
            </p>
          </div>

          <VolumeCalculator defaultVolume={25000} maxRange={250000} variant="capacity" />
        </div>
      </section>

      <section className="cta-band" aria-label="Contact Call to Action">
        <div className="container reveal">
          <h2>Ready to secure your ice cream supply chain?</h2>
          <p>
            Book a factory tour or request our operations team to conduct a logistics route study for
            your retail chain or catering company.
          </p>
          <div className="btn-actions">
            <Link href="/contact#rfq-form" className="btn btn-primary btn-lg">
              Request Commercial Quote
            </Link>
            <Link href="/about" className="btn btn-outline btn-lg">
              Review Lab &amp; Quality Policies
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
