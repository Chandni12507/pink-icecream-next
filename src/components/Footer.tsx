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
                <Link href="/retail">Locate Us</Link>
              </li>
              <li>
                <Link href="/horeca">For Business</Link>
              </li>
              {/* Temporarily hidden Capacity & Logistics link
              <li>
                <Link href="/capacity">Capacity &amp; Fleet</Link>
              </li>
              */}
              <li>
                <Link href="/about">About &amp; Certifications</Link>
              </li>
              <li>
                <Link href="/contact">Enquiry &amp; Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Commercial</h4>
            <ul>
              <li>
                <Link href="/horeca#horeca-collection">Party Packs &amp; Menu</Link>
              </li>
              <li>
                <Link href="/horeca#volume-calculator">Business Volume Calculator</Link>
              </li>
              {/* Temporarily hidden Capacity & Logistics anchor
              <li>
                <Link href="/capacity#coverage">Distribution Hubs</Link>
              </li>
              */}
              <li>
                <Link href="/about#quality">Quality &amp; Lab Standards</Link>
              </li>
              <li>
                <Link href="/contact?channel=bulk#rfq-form">Request Business Quote</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Headquarters</h4>
            <p
              style={{ fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '0.35rem' }}
              data-config-address
            >
              {CONFIG.address}
            </p>
            <p style={{ fontSize: '0.84rem', marginBottom: '0.6rem' }}>
              <a
                href={CONFIG.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline', fontWeight: 600 }}
              >
                View on Google Maps &rarr;
              </a>
            </p>
            <p style={{ fontSize: '0.85rem', marginBottom: '0.3rem' }}>
              Phone:{' '}
              <a href={`tel:${CONFIG.phone.replace(/\s+/g, '')}`} data-config-phone>
                {CONFIG.phone}
              </a>
            </p>
            <p className="footer-email-line">
              <span>Email:</span>{' '}
              <a href={`mailto:${CONFIG.email}`} data-config-email>
                {CONFIG.email}
              </a>
            </p>
            <p className="footer-email-line">
              <span>Alt Email:</span>{' '}
              <a href={`mailto:${CONFIG.secondaryEmail}`}>
                {CONFIG.secondaryEmail}
              </a>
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
