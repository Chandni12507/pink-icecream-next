'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { useEnquiry } from '@/context/EnquiryContext';
import type { EnquirySubmission } from '@/types';

export default function EnquiryPage() {
  const router = useRouter();
  const { cart, removeFromCart, clearCart } = useEnquiry();

  const [enquiryType, setEnquiryType] = useState<'Retail' | 'Bulk'>('Retail');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [volume, setVolume] = useState('');
  const [frequency, setFrequency] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const nextErrors: Record<string, boolean> = {
      name: name.trim().length < 2,
      phone: !/^[0-9+\s\-]{8,15}$/.test(phone.trim()),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      company: company.trim().length < 2,
      city: city.trim().length < 2,
      state: stateVal.trim().length < 2,
      consent: !consent,
    };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const refId = 'PIC-ENQ-' + Math.floor(100000 + Math.random() * 900000);
    const enquiryData: EnquirySubmission = {
      refId,
      type: enquiryType,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      company: company.trim(),
      city: city.trim(),
      state: stateVal.trim(),
      volume,
      frequency,
      message: message.trim(),
      products: cart,
      timestamp: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem('pink_ice_cream_enquiries') || '[]'
      );
      existing.push(enquiryData);
      localStorage.setItem('pink_ice_cream_enquiries', JSON.stringify(existing));
      localStorage.setItem('pink_ice_cream_last_enquiry', JSON.stringify(enquiryData));
    } catch {
      // Ignore storage errors
    }

    clearCart();
    router.push('/thank-you');
  };

  return (
    <>
      <section className="page-hero" aria-label="Enquiry Form">
        <div className="container">
          <span className="section-label section-label-light">Commercial Enquiry</span>
          <h1>Submit Your Enquiry</h1>
          <p>
            Tell us about your business and product interests. No pricing is committed at this stage
            — our team will respond with a tailored commercial proposal within 24–48 hours.
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream" aria-label="Enquiry Submission Form">
        <div className="container" style={{ maxWidth: '760px' }}>
          <form id="enquiry-form" noValidate onSubmit={handleSubmit}>
            <div style={{ marginBottom: '2rem' }}>
              <p className="enq-label" style={{ marginBottom: '.75rem', fontWeight: 700 }}>
                Enquiry Type
              </p>
              <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`order-type-btn${enquiryType === 'Retail' ? ' active selected' : ''}`}
                  onClick={() => setEnquiryType('Retail')}
                >
                  🛍️ Retail Enquiry
                </button>
                <button
                  type="button"
                  className={`order-type-btn${enquiryType === 'Bulk' ? ' active selected' : ''}`}
                  onClick={() => setEnquiryType('Bulk')}
                >
                  🏨 Bulk / HORECA Enquiry
                </button>
              </div>
              <input
                type="hidden"
                id="enquiry-type-input"
                name="enquiry_type"
                value={enquiryType}
              />
            </div>

            <div id="enquiry-selected-items" style={{ marginBottom: '2rem' }}>
              <p className="enq-label" style={{ marginBottom: '.6rem', fontWeight: 700 }}>
                Selected Products
              </p>
              <div
                id="enquiry-items-pills"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '.5rem',
                  minHeight: '2.5rem',
                  padding: '.75rem',
                  background: '#fff',
                  border: '2px solid var(--cocoa)',
                  borderRadius: 'var(--radius)',
                }}
              >
                {cart.length === 0 ? (
                  <span style={{ opacity: 0.6, fontSize: '.9rem' }}>
                    No products selected yet —{' '}
                    <Link href="/products" style={{ color: 'var(--pink-ink)', fontWeight: 700 }}>
                      browse catalog &amp; add products
                    </Link>
                  </span>
                ) : (
                  cart.map((item) => (
                    <span
                      key={item.id}
                      className="enquiry-item-pill"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '.5rem',
                        background: 'var(--blush)',
                        border: '1.5px solid var(--cocoa)',
                        borderRadius: '100px',
                        padding: '.3rem .75rem .3rem .4rem',
                        fontSize: '.88rem',
                      }}
                    >
                      <button
                        type="button"
                        className="enquiry-pill-remove"
                        aria-label={`Remove ${item.name}`}
                        style={{
                          background: 'var(--pink-ink)',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '50%',
                          width: '20px',
                          height: '20px',
                          fontSize: '.8rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          lineHeight: 1,
                        }}
                        onClick={() => removeFromCart(item.id)}
                      >
                        &times;
                      </button>
                      <strong>{item.name}</strong>{' '}
                      <span style={{ opacity: 0.65 }}>
                        ({item.pack} &times; {item.qty})
                      </span>
                    </span>
                  ))
                )}
              </div>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <p
                className="enq-label"
                style={{
                  marginBottom: '1rem',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  borderBottom: '2px solid var(--cocoa)',
                  paddingBottom: '.5rem',
                }}
              >
                Contact Details
              </p>

              <div
                className="form-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.25rem',
                  marginBottom: '1.25rem',
                }}
              >
                <div>
                  <label className="enq-label" htmlFor="enq-name">
                    Full Name{' '}
                    <span aria-hidden="true" style={{ color: 'var(--pink-ink)' }}>
                      *
                    </span>
                  </label>
                  <input
                    className={`enq-input${errors.name ? ' error' : ''}`}
                    type="text"
                    id="enq-name"
                    name="name"
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <div
                    className={`enq-error${errors.name ? ' visible' : ''}`}
                    id="err-name"
                    role="alert"
                    aria-live="polite"
                  >
                    {errors.name ? 'Please enter your full name.' : ''}
                  </div>
                </div>
                <div>
                  <label className="enq-label" htmlFor="enq-phone">
                    Phone Number{' '}
                    <span aria-hidden="true" style={{ color: 'var(--pink-ink)' }}>
                      *
                    </span>
                  </label>
                  <input
                    className={`enq-input${errors.phone ? ' error' : ''}`}
                    type="tel"
                    id="enq-phone"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <div
                    className={`enq-error${errors.phone ? ' visible' : ''}`}
                    id="err-phone"
                    role="alert"
                    aria-live="polite"
                  >
                    {errors.phone ? 'Please enter a valid phone number.' : ''}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label className="enq-label" htmlFor="enq-email">
                  Business Email{' '}
                  <span aria-hidden="true" style={{ color: 'var(--pink-ink)' }}>
                    *
                  </span>
                </label>
                <input
                  className={`enq-input${errors.email ? ' error' : ''}`}
                  type="email"
                  id="enq-email"
                  name="email"
                  placeholder="you@yourcompany.com"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div
                  className={`enq-error${errors.email ? ' visible' : ''}`}
                  id="err-email"
                  role="alert"
                  aria-live="polite"
                >
                  {errors.email ? 'Please enter a valid business email.' : ''}
                </div>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label className="enq-label" htmlFor="enq-company">
                  Company / Business Name{' '}
                  <span aria-hidden="true" style={{ color: 'var(--pink-ink)' }}>
                    *
                  </span>
                </label>
                <input
                  className={`enq-input${errors.company ? ' error' : ''}`}
                  type="text"
                  id="enq-company"
                  name="company"
                  placeholder="Your company name"
                  required
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
                <div
                  className={`enq-error${errors.company ? ' visible' : ''}`}
                  id="err-company"
                  role="alert"
                  aria-live="polite"
                >
                  {errors.company ? 'Please enter your company name.' : ''}
                </div>
              </div>

              <div
                className="form-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.25rem',
                  marginBottom: '1.25rem',
                }}
              >
                <div>
                  <label className="enq-label" htmlFor="enq-city">
                    City
                  </label>
                  <input
                    className={`enq-input${errors.city ? ' error' : ''}`}
                    type="text"
                    id="enq-city"
                    name="city"
                    placeholder="Your city"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                  <div
                    className={`enq-error${errors.city ? ' visible' : ''}`}
                    id="err-city"
                    role="alert"
                    aria-live="polite"
                  >
                    {errors.city ? 'Please enter your city.' : ''}
                  </div>
                </div>
                <div>
                  <label className="enq-label" htmlFor="enq-state">
                    State
                  </label>
                  <input
                    className={`enq-input${errors.state ? ' error' : ''}`}
                    type="text"
                    id="enq-state"
                    name="state"
                    placeholder="State / UT"
                    autoComplete="address-level1"
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                  />
                  <div
                    className={`enq-error${errors.state ? ' visible' : ''}`}
                    id="err-state"
                    role="alert"
                    aria-live="polite"
                  >
                    {errors.state ? 'Please enter your state.' : ''}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <p
                className="enq-label"
                style={{
                  marginBottom: '1rem',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  borderBottom: '2px solid var(--cocoa)',
                  paddingBottom: '.5rem',
                }}
              >
                Volume &amp; Frequency
              </p>

              <div
                className="form-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.25rem',
                  marginBottom: '1.25rem',
                }}
              >
                <div>
                  <label className="enq-label" htmlFor="enq-volume">
                    Monthly Volume (approx.)
                  </label>
                  <select
                    className="enq-select"
                    id="enq-volume"
                    name="monthly_volume"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                  >
                    <option value="" disabled>
                      Select monthly volume
                    </option>
                    <option value="under-50l">Under 50 litres</option>
                    <option value="50-200l">50 – 200 litres</option>
                    <option value="200-500l">200 – 500 litres</option>
                    <option value="500-1000l">500 L – 1,000 litres</option>
                    <option value="1000-5000l">1,000 – 5,000 litres</option>
                    <option value="over-5000l">Over 5,000 litres</option>
                  </select>
                </div>
                <div>
                  <label className="enq-label" htmlFor="enq-frequency">
                    Delivery Frequency
                  </label>
                  <select
                    className="enq-select"
                    id="enq-frequency"
                    name="delivery_frequency"
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                  >
                    <option value="" disabled>
                      Select frequency
                    </option>
                    <option value="daily">Daily</option>
                    <option value="twice-weekly">Twice a week</option>
                    <option value="weekly">Weekly</option>
                    <option value="fortnightly">Fortnightly</option>
                    <option value="monthly">Monthly</option>
                    <option value="one-time">One-time / Event</option>
                  </select>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <label className="enq-label" htmlFor="enq-message">
                Additional Requirements
              </label>
              <textarea
                className="enq-textarea"
                id="enq-message"
                name="message"
                rows={4}
                placeholder="Tell us about any specific product requirements, custom flavours, packaging needs, or event details…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
            </div>

            <input
              type="text"
              name="website"
              style={{ display: 'none' }}
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />

            <div style={{ marginBottom: '1.75rem' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '.75rem',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  id="enq-consent"
                  name="consent"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  style={{
                    width: '1.1rem',
                    height: '1.1rem',
                    marginTop: '.15rem',
                    accentColor: 'var(--pink-ink)',
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: '.9rem', lineHeight: 1.5, opacity: 0.85 }}>
                  I consent to Pink Ice Cream storing this information and using it to respond to my
                  commercial enquiry. No pricing is committed by submitting this form. I understand
                  I may be contacted by a sales representative.
                </span>
              </label>
              <div
                className={`enq-error${errors.consent ? ' visible' : ''}`}
                id="err-consent"
                role="alert"
                aria-live="polite"
              >
                {errors.consent ? 'Please confirm consent before submitting.' : ''}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Submit Enquiry →
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
