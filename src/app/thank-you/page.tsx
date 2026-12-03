'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { launchSprinkles } from '@/lib/sprinkles';
import type { CartItem, EnquirySubmission } from '@/types';

export default function ThankYouPage() {
  const [refId, setRefId] = useState('PIC-ENQ-XXXXXX');
  const [products, setProducts] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('pink_ice_cream_last_enquiry');
      if (raw) {
        const last: EnquirySubmission = JSON.parse(raw);
        setRefId(
          last.refId || 'PIC-ENQ-' + Math.floor(100000 + Math.random() * 900000)
        );
        if (last.products && last.products.length > 0) {
          setProducts(last.products);
        }
        localStorage.removeItem('pink_ice_cream_last_enquiry');
      }
    } catch {
      // Ignore storage errors
    }

    launchSprinkles();
  }, []);

  return (
    <section className="section-pad bg-cream" aria-label="Enquiry Confirmation">
      <div className="container">
        <div className="thank-you-page">
          <div className="ty-icon" aria-hidden="true">
            ✓
          </div>

          <span
            className="section-label"
            style={{ marginBottom: '1rem', display: 'inline-block' }}
          >
            Enquiry Confirmed
          </span>

          <h1 style={{ marginBottom: '1rem' }}>Thank you!</h1>

          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-body)',
              maxWidth: '52ch',
              margin: '0 auto 1.5rem',
            }}
          >
            Your commercial enquiry has been received. A member of our sales team will review your
            requirements and get back to you within <strong>24–48 hours</strong> on the contact
            details you provided.
          </p>

          <div className="ty-ref" id="ty-ref-id">
            {refId}
          </div>

          <p className="ty-sla">
            Please note: no pricing has been confirmed by this submission. This is a commercial
            interest enquiry only. Our team will follow up with availability, volume feasibility,
            and a tailored quote.
          </p>

          {products.length > 0 && (
            <div id="ty-products-summary">
              <p style={{ fontWeight: 700, marginBottom: '.75rem', fontSize: '.95rem' }}>
                Products in your enquiry:
              </p>
              <div id="ty-products-list">
                {products.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      padding: '.5rem 0',
                      borderBottom: '1px solid var(--line-pink)',
                      fontSize: '.95rem',
                    }}
                  >
                    <strong>{p.name}</strong>{' '}
                    <span style={{ color: 'var(--text-muted)' }}>
                      — {p.category} · {p.pack} · Qty: {p.qty}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
              marginTop: '2.5rem',
            }}
          >
            <Link href="/retail" className="btn btn-primary">
              Explore Retail
            </Link>
            <Link href="/horeca" className="btn btn-outline">
              Explore HORECA
            </Link>
            <Link href="/" className="btn btn-outline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
