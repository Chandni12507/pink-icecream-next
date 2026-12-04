import Link from 'next/link';
import { BRAND_NAME, CONFIG } from '@/data/config';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link
              href="/"
              className="logo footer-logo-badge"
              title="Go to Pink Ice Cream Home"
              aria-label="Pink Ice Cream — Peace in Kream Home"
            >
              <img
                src="/assets/images/pink-logo.png"
                alt="Pink — Peace in Kream"
                className="logo-img"
                width={600}
                height={367}
              />
            </Link>
            <p>
              Industrial ice cream manufacturer &amp; cold-chain distribution network. Delivering
              consistency, volume security, and premium dairy quality to commercial partners across
              India.
            </p>
          </div>

          <div className="footer-col">
            <h4>Pages</h4>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/retail">Retail Range</Link>
              </li>
              <li>
                <Link href="/horeca">HORECA &amp; Bulk</Link>
              </li>
              <li>
                <Link href="/capacity">Capacity &amp; Fleet</Link>
              </li>
              <li>
                <Link href="/about">About &amp; Certifications</Link>
              </li>
              <li>
                <Link href="/contact">RFQ &amp; Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Commercial</h4>
            <ul>
              <li>
                <Link href="/horeca#horeca-collection">Bulk Catering 5L &amp; 10L</Link>
              </li>
              <li>
                <Link href="/horeca#volume-calculator">HORECA Volume Calculator</Link>
              </li>
              <li>
                <Link href="/capacity#coverage">Distribution Hubs</Link>
              </li>
              <li>
                <Link href="/about#quality">Quality &amp; Lab Standards</Link>
              </li>
              <li>
                <Link href="/contact?channel=bulk#rfq-form">Request Tasting Kit</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Headquarters</h4>
            <p
              style={{ fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '0.5rem' }}
              data-config-address
            >
              {CONFIG.address} <span className="review-tag">[sample – client to confirm]</span>
            </p>
            <p style={{ fontSize: '0.85rem', marginBottom: '0.3rem' }}>
              Phone: <span data-config-phone>{CONFIG.phone}</span>{' '}
              <span className="review-tag">[sample]</span>
            </p>
            <p style={{ fontSize: '0.85rem', marginBottom: '0.3rem' }}>
              Email: <span data-config-email>{CONFIG.email}</span>{' '}
              <span className="review-tag">[sample]</span>
            </p>
            <p style={{ fontSize: '0.85rem' }} data-config-hours>
              {CONFIG.hours}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; 2026 <span data-brand-name>{BRAND_NAME}</span> Ltd. Commercial Supply Division.
            All rights reserved.
          </div>
          <div className="concept-note">
            Images are concept visuals for design preview. Replace with real photos before launch.
          </div>
        </div>
      </div>
    </footer>
  );
}
