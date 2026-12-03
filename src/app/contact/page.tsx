'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useEffect, useRef, useState } from 'react';
import { useEnquiry } from '@/context/EnquiryContext';
import { CONFIG } from '@/data/config';
import { RFQ_PRODUCT_OPTIONS } from '@/data/content';
import { splitCartByChannel } from '@/lib/quoteChannels';
import { launchSprinkles } from '@/lib/sprinkles';
import type { CartItem, RfqSubmission } from '@/types';

const BUYER_TYPES = [
  { value: 'Distributor/Dealer', label: 'Distributor / Dealer' },
  { value: 'Retail Chain', label: 'Retail Supermarket Chain' },
  { value: 'HoReCa', label: 'Hotel / Restaurant / Café' },
  { value: 'Caterer/Events', label: 'Caterer / Event Banquet' },
  { value: 'Institution', label: 'Corporate Canteen / Institution' },
  { value: 'Franchise', label: 'Franchise Seeker' },
  { value: 'Other', label: 'Other Commercial Buyer' },
];

type ChannelSelection = 'all' | 'retail' | 'bulk';

function ContactContent() {
  const searchParams = useSearchParams();
  const { cart, removeFromCart, removeManyFromCart } = useEnquiry();
  const { retailItems, bulkItems } = splitCartByChannel(cart);
  const hasRetail = retailItems.length > 0;
  const hasBulk = bulkItems.length > 0;
  const hasBoth = hasRetail && hasBulk;

  const [channelSelection, setChannelSelection] = useState<ChannelSelection>('all');
  const [directOrderType, setDirectOrderType] = useState<'retail' | 'bulk'>('bulk');
  const [buyerType, setBuyerType] = useState('Distributor/Dealer');
  const hasManualBuyerType = useRef(false);

  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [volume, setVolume] = useState('5000-10000');
  const [frequency, setFrequency] = useState('weekly');
  const [gst, setGst] = useState('');
  const [message, setMessage] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>(() =>
    RFQ_PRODUCT_OPTIONS.filter((o) => o.defaultChecked).map((o) => o.value)
  );
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastSubmittedChannel, setLastSubmittedChannel] = useState<ChannelSelection>('all');

  useEffect(() => {
    const param = searchParams.get('channel');
    if (param === 'retail') {
      setDirectOrderType('retail');
      if (hasRetail) setChannelSelection('retail');
    } else if (param === 'bulk') {
      setDirectOrderType('bulk');
      if (hasBulk) setChannelSelection('bulk');
    } else if (hasRetail && !hasBulk) {
      setChannelSelection('retail');
    } else if (hasBulk && !hasRetail) {
      setChannelSelection('bulk');
    } else {
      setChannelSelection('all');
    }
  }, [searchParams, hasRetail, hasBulk]);

  const effectiveChannel: ChannelSelection =
    cart.length === 0
      ? directOrderType
      : channelSelection === 'retail' && hasRetail
        ? 'retail'
        : channelSelection === 'bulk' && hasBulk
          ? 'bulk'
          : hasRetail && !hasBulk
            ? 'retail'
            : hasBulk && !hasRetail
              ? 'bulk'
              : 'all';

  const isRetailConsumerMode = effectiveChannel === 'retail';

  const activeQuoteItems: CartItem[] =
    effectiveChannel === 'retail'
      ? retailItems
      : effectiveChannel === 'bulk'
        ? bulkItems
        : cart;

  useEffect(() => {
    if (hasManualBuyerType.current) return;
    if (effectiveChannel === 'bulk') {
      setBuyerType('HoReCa');
    }
  }, [effectiveChannel]);

  useEffect(() => {
    try {
      const prefillRaw = sessionStorage.getItem('rfq_prefill');
      if (prefillRaw) {
        const prefill = JSON.parse(prefillRaw);
        if (prefill.volume) {
          const numVol = Number(prefill.volume);
          if (numVol >= 25000) setVolume('25000+');
          else if (numVol >= 10000) setVolume('10000-25000');
          else if (numVol >= 5000) setVolume('5000-10000');
          else setVolume('1000-5000');
        }
        if (prefill.frequency) {
          setFrequency(prefill.frequency);
        }
        sessionStorage.removeItem('rfq_prefill');
      }
    } catch {
      // Ignore parse error
    }
  }, []);

  useEffect(() => {
    if (activeQuoteItems.length === 0) return;

    const inferredFormats: string[] = [];
    const showBulk = effectiveChannel === 'bulk' || (effectiveChannel === 'all' && hasBulk);
    const showRetail = effectiveChannel === 'retail' || (effectiveChannel === 'all' && hasRetail);

    if (showBulk) {
      inferredFormats.push('p-bulk-10l', 'p-bulk-5l');
    }
    if (showRetail) {
      inferredFormats.push('p-tub-1000', 'p-cone-crown', 'p-cup-100');
    }

    if (inferredFormats.length > 0) {
      setSelectedProducts((prev) => Array.from(new Set([...prev, ...inferredFormats])));
    }
  }, [activeQuoteItems.length, effectiveChannel, hasBulk, hasRetail]);

  const toggleProduct = (val: string) => {
    setSelectedProducts((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: Record<string, boolean> = isRetailConsumerMode
      ? {
          contact: contact.trim().length < 2,
          phone: !/^[0-9+\s-]{8,15}$/.test(phone.trim()),
          email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
          deliveryAddress: deliveryAddress.trim().length < 4,
          city: city.trim().length < 2,
          state: stateVal.trim().length < 2,
        }
      : {
          company: company.trim().length < 2,
          contact: contact.trim().length < 2,
          phone: !/^[0-9+\s-]{8,15}$/.test(phone.trim()),
          email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
          city: city.trim().length < 2,
          state: stateVal.trim().length < 2,
        };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const quoteProductIds = activeQuoteItems.map((i) => i.id);
    const formData: RfqSubmission = isRetailConsumerMode
      ? {
          buyerType: 'Direct Consumer (Retail)',
          channel: 'retail',
          company: 'Direct Consumer',
          contact: contact.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim(),
          state: stateVal.trim(),
          deliveryAddress: deliveryAddress.trim(),
          volume: 'retail-consumer',
          frequency: 'one-time',
          gst: '',
          products: quoteProductIds,
          quoteItems: activeQuoteItems,
          message: message.trim(),
          timestamp: new Date().toISOString(),
        }
      : {
          buyerType,
          channel: effectiveChannel,
          company: company.trim(),
          contact: contact.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim(),
          state: stateVal.trim(),
          volume,
          frequency,
          gst: gst.trim(),
          products: Array.from(new Set([...selectedProducts, ...quoteProductIds])),
          quoteItems: activeQuoteItems,
          message: message.trim(),
          timestamp: new Date().toISOString(),
        };

    try {
      const existingQuotes = JSON.parse(
        localStorage.getItem('pink_ice_cream_rfqs') || '[]'
      );
      existingQuotes.push(formData);
      localStorage.setItem('pink_ice_cream_rfqs', JSON.stringify(existingQuotes));
    } catch {
      // Ignore storage errors
    }

    setLastSubmittedChannel(effectiveChannel);
    if (activeQuoteItems.length > 0) {
      removeManyFromCart(quoteProductIds);
    }

    setSubmitted(true);
    launchSprinkles();
  };

  const renderQuoteGroup = (title: string, badge: string, items: CartItem[]) => (
    <div
      style={{
        background: '#fff',
        border: '1.5px solid var(--line-pink)',
        borderRadius: 'var(--radius)',
        padding: '0.85rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '0.6rem',
        }}
      >
        <strong style={{ fontSize: '0.86rem', color: 'var(--cocoa)' }}>{title}</strong>
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--pink-ink)',
          }}
        >
          {badge}
        </span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        {items.map((item) => (
          <span
            key={item.id}
            className="enquiry-item-pill"
            style={{
              margin: 0,
              padding: '0.25rem 0.6rem 0.25rem 0.35rem',
              fontSize: '0.82rem',
            }}
          >
            <button
              type="button"
              suppressHydrationWarning
              aria-label={`Remove ${item.name}`}
              onClick={() => removeFromCart(item.id)}
            >
              &times;
            </button>
            <span>
              <strong>{item.name}</strong> ({item.pack} × {item.qty})
            </span>
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <section className="page-hero" aria-label="Contact Introduction">
        <div className="container">
          <span className="section-label">
            {isRetailConsumerMode ? 'Direct Consumer Retail Order' : 'Direct Commercial Procurement'}
          </span>
          <h1>
            {isRetailConsumerMode
              ? 'Retail Ice Cream Enquiry'
              : 'Request for Commercial Quote (RFQ)'}
          </h1>
          <p>
            {isRetailConsumerMode
              ? 'Ordering from our retail collection? Just share your personal contact and delivery location—no company name, GST, or bulk business details required.'
              : 'Tell us your target volume, product formats, and regional delivery points. Our commercial procurement desk responds with tiered pricing within 1 working day.'}
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream" aria-labelledby="form-heading">
        <div className="container">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              {cart.length === 0 && (
                <div className="mb-3">
                  <span className="section-label">Order Type</span>
                  <div className="chip-group" role="group" aria-label="Order Type Switch">
                    <button
                      type="button"
                      suppressHydrationWarning
                      className={`chip-btn${directOrderType === 'retail' ? ' selected' : ''}`}
                      onClick={() => {
                        setErrors({});
                        setDirectOrderType('retail');
                      }}
                    >
                      Direct Consumer (Retail)
                    </button>
                    <button
                      type="button"
                      suppressHydrationWarning
                      className={`chip-btn${directOrderType === 'bulk' ? ' selected' : ''}`}
                      onClick={() => {
                        setErrors({});
                        setDirectOrderType('bulk');
                      }}
                    >
                      Bulk / HORECA Business (B2B)
                    </button>
                  </div>
                </div>
              )}

              {isRetailConsumerMode ? (
                <div className="mb-3">
                  <span className="section-label">Direct Consumer Details</span>
                  <h2 id="form-heading" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
                    Personal &amp; Delivery Details
                  </h2>
                  <p style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}>
                    Retail ice cream orders are fulfilled directly for consumers—no company name,
                    GSTIN, or trade volume commitments needed.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-3">
                    <span className="section-label">Buyer Profile</span>
                    <h2 id="form-heading" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
                      Commercial Specifications
                    </h2>
                    <p style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}>
                      Select your commercial buyer category to help us assign the appropriate sales
                      engineer:
                    </p>
                  </div>

                  <div className="chip-group" role="group" aria-label="Buyer Type Selection">
                    {BUYER_TYPES.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        suppressHydrationWarning
                        className={`chip-btn${buyerType === type.value ? ' selected' : ''}`}
                        onClick={() => {
                          hasManualBuyerType.current = true;
                          setBuyerType(type.value);
                        }}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {!submitted ? (
                <form
                  id="rfq-form"
                  noValidate
                  suppressHydrationWarning
                  onSubmit={handleSubmit}
                  style={{
                    background: '#fff',
                    border: '1.5px solid var(--line-pink)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                    boxShadow: 'var(--shadow-hard)',
                  }}
                >
                  <input type="hidden" id="buyer-type-input" value={buyerType} suppressHydrationWarning />

                  {cart.length > 0 && (
                    <div
                      style={{
                        background: 'var(--blush)',
                        border: '1.5px solid var(--line-pink)',
                        borderRadius: 'var(--radius)',
                        padding: '1rem 1.15rem',
                        marginBottom: '1.5rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.65rem',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontWeight: 800,
                              fontSize: '0.98rem',
                              color: 'var(--cocoa)',
                            }}
                          >
                            Quote List Attached ({activeQuoteItems.length}{' '}
                            {activeQuoteItems.length === 1 ? 'item' : 'items'})
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-body)' }}>
                            {hasBoth
                              ? 'Retail (consumer) and Bulk HORECA (business) ice creams are separated. Submit one group at a time or together.'
                              : isRetailConsumerMode
                                ? 'Direct consumer retail items — business fields are hidden.'
                                : 'Bulk / HORECA business items from your Quote List.'}
                          </div>
                        </div>
                        <Link
                          href="/cart"
                          style={{
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: 'var(--pink-ink)',
                            textDecoration: 'underline',
                          }}
                        >
                          Edit Quote List
                        </Link>
                      </div>

                      {hasBoth && (
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.45rem',
                            marginBottom: '0.85rem',
                          }}
                          role="group"
                          aria-label="Separate Retail and Bulk Buys"
                        >
                          <button
                            type="button"
                            suppressHydrationWarning
                            className={`chip-btn${effectiveChannel === 'retail' ? ' selected' : ''}`}
                            style={{ padding: '0.35rem 0.85rem', fontSize: '0.8rem' }}
                            onClick={() => {
                              setErrors({});
                              setChannelSelection('retail');
                            }}
                          >
                            Retail Consumer ({retailItems.length})
                          </button>
                          <button
                            type="button"
                            suppressHydrationWarning
                            className={`chip-btn${effectiveChannel === 'bulk' ? ' selected' : ''}`}
                            style={{ padding: '0.35rem 0.85rem', fontSize: '0.8rem' }}
                            onClick={() => {
                              setErrors({});
                              hasManualBuyerType.current = false;
                              setChannelSelection('bulk');
                            }}
                          >
                            Bulk / HORECA ({bulkItems.length})
                          </button>
                          <button
                            type="button"
                            suppressHydrationWarning
                            className={`chip-btn${effectiveChannel === 'all' ? ' selected' : ''}`}
                            style={{ padding: '0.35rem 0.85rem', fontSize: '0.8rem' }}
                            onClick={() => {
                              setErrors({});
                              setChannelSelection('all');
                            }}
                          >
                            Both ({cart.length})
                          </button>
                        </div>
                      )}

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {hasRetail &&
                          (effectiveChannel === 'all' || effectiveChannel === 'retail') &&
                          renderQuoteGroup(
                            'Retail Ice Creams',
                            'Direct Consumer',
                            retailItems
                          )}
                        {hasBulk &&
                          (effectiveChannel === 'all' || effectiveChannel === 'bulk') &&
                          renderQuoteGroup(
                            'Bulk / HORECA Ice Creams',
                            'Bulk / Business',
                            bulkItems
                          )}
                      </div>
                    </div>
                  )}

                  {isRetailConsumerMode ? (
                    <div className="form-grid">
                      <div className="form-field">
                        <label htmlFor="rfq-contact">Full Name *</label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-contact"
                          name="contact"
                          placeholder="e.g. Ananya Verma"
                          required
                          autoComplete="name"
                          className={errors.contact ? 'error' : undefined}
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.contact ? ' visible' : ''}`}
                          id="error-contact"
                        >
                          Please enter your full name.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-phone">Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          suppressHydrationWarning
                          id="rfq-phone"
                          name="phone"
                          placeholder="e.g. +91 98765 43210"
                          required
                          autoComplete="tel"
                          className={errors.phone ? 'error' : undefined}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.phone ? ' visible' : ''}`}
                          id="error-phone"
                        >
                          Please enter a valid phone number.
                        </span>
                      </div>

                      <div className="form-field full">
                        <label htmlFor="rfq-email">Email Address *</label>
                        <input
                          type="email"
                          suppressHydrationWarning
                          id="rfq-email"
                          name="email"
                          placeholder="e.g. you@example.com"
                          required
                          autoComplete="email"
                          className={errors.email ? 'error' : undefined}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.email ? ' visible' : ''}`}
                          id="error-email"
                        >
                          Please enter a valid email address.
                        </span>
                      </div>

                      <div className="form-field full">
                        <label htmlFor="rfq-delivery-address">
                          Delivery Address / Locality &amp; Pin Code *
                        </label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-delivery-address"
                          name="deliveryAddress"
                          placeholder="House/Flat No., Street, Landmark, Pin Code"
                          required
                          autoComplete="street-address"
                          className={errors.deliveryAddress ? 'error' : undefined}
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.deliveryAddress ? ' visible' : ''}`}
                          id="error-delivery-address"
                        >
                          Please enter your delivery address or locality.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-city">City *</label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-city"
                          name="city"
                          placeholder="e.g. Mumbai"
                          required
                          autoComplete="address-level2"
                          className={errors.city ? 'error' : undefined}
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.city ? ' visible' : ''}`}
                          id="error-city"
                        >
                          Please enter your city.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-state">State *</label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-state"
                          name="state"
                          placeholder="e.g. Maharashtra"
                          required
                          autoComplete="address-level1"
                          className={errors.state ? 'error' : undefined}
                          value={stateVal}
                          onChange={(e) => setStateVal(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.state ? ' visible' : ''}`}
                          id="error-state"
                        >
                          Please enter your state.
                        </span>
                      </div>

                      <div className="form-field full">
                        <label htmlFor="rfq-message">
                          Preferred Delivery Time or Flavour Notes (Optional)
                        </label>
                        <textarea
                          id="rfq-message"
                          suppressHydrationWarning
                          name="message"
                          rows={3}
                          placeholder="Any preferred delivery date/time slot, dry-ice pack request, or flavour notes..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                      </div>
                    </div>
                  ) : (
                    <div className="form-grid">
                      <div className="form-field">
                        <label htmlFor="rfq-company">Company / Business Name *</label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-company"
                          name="company"
                          placeholder="e.g. Apex Hospitality Group"
                          required
                          className={errors.company ? 'error' : undefined}
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.company ? ' visible' : ''}`}
                          id="error-company"
                        >
                          Please enter your company or firm name.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-contact">Contact Person *</label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-contact"
                          name="contact"
                          placeholder="e.g. Rahul Sharma"
                          required
                          className={errors.contact ? 'error' : undefined}
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.contact ? ' visible' : ''}`}
                          id="error-contact"
                        >
                          Please enter your contact name.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-phone">Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          suppressHydrationWarning
                          id="rfq-phone"
                          name="phone"
                          placeholder="e.g. +91 98765 43210"
                          required
                          className={errors.phone ? 'error' : undefined}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.phone ? ' visible' : ''}`}
                          id="error-phone"
                        >
                          Please enter a valid phone number.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-email">Business Email *</label>
                        <input
                          type="email"
                          suppressHydrationWarning
                          id="rfq-email"
                          name="email"
                          placeholder="e.g. procurement@company.com"
                          required
                          className={errors.email ? 'error' : undefined}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.email ? ' visible' : ''}`}
                          id="error-email"
                        >
                          Please enter a valid business email.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-city">Destination City *</label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-city"
                          name="city"
                          placeholder="e.g. Mumbai"
                          required
                          className={errors.city ? 'error' : undefined}
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.city ? ' visible' : ''}`}
                          id="error-city"
                        >
                          Please specify your destination city.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-state">State / Province *</label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-state"
                          name="state"
                          placeholder="e.g. Maharashtra"
                          required
                          className={errors.state ? 'error' : undefined}
                          value={stateVal}
                          onChange={(e) => setStateVal(e.target.value)}
                        />
                        <span
                          className={`field-error${errors.state ? ' visible' : ''}`}
                          id="error-state"
                        >
                          Please enter state name.
                        </span>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-volume">Estimated Monthly Volume</label>
                        <select
                          id="rfq-volume"
                          suppressHydrationWarning
                          name="volume"
                          value={volume}
                          onChange={(e) => setVolume(e.target.value)}
                        >
                          <option value="500-1000">500 – 1,000 Litres (Pilot Order)</option>
                          <option value="1000-5000">1,000 – 5,000 Litres / month</option>
                          <option value="5000-10000">5,000 – 10,000 Litres / month</option>
                          <option value="10000-25000">10,000 – 25,000 Litres / month</option>
                          <option value="25000+">25,000+ Litres / month (Contract Fleet)</option>
                        </select>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-frequency">Preferred Delivery Cadence</label>
                        <select
                          id="rfq-frequency"
                          suppressHydrationWarning
                          name="frequency"
                          value={frequency}
                          onChange={(e) => setFrequency(e.target.value)}
                        >
                          <option value="daily">Daily Scheduled Drops</option>
                          <option value="weekly">Weekly Drops (4 drops/month)</option>
                          <option value="fortnightly">Fortnightly Drops (2 drops/month)</option>
                          <option value="monthly">Monthly Consolidated Full Truckload</option>
                        </select>
                      </div>

                      <div className="form-field full">
                        <label style={{ marginBottom: '0.5rem' }}>
                          Products of Interest (Select All That Apply)
                        </label>
                        <div
                          className="checkbox-group"
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                            gap: '0.5rem',
                          }}
                        >
                          {RFQ_PRODUCT_OPTIONS.map((opt) => (
                            <label key={opt.value} className="checkbox-label">
                              <input
                                type="checkbox"
                                suppressHydrationWarning
                                name="products"
                                value={opt.value}
                                checked={selectedProducts.includes(opt.value)}
                                onChange={() => toggleProduct(opt.value)}
                              />
                              <span>{opt.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="form-field">
                        <label htmlFor="rfq-gst">GSTIN Number (Optional)</label>
                        <input
                          type="text"
                          suppressHydrationWarning
                          id="rfq-gst"
                          name="gst"
                          placeholder="e.g. 24AAAAA0000A1Z5"
                          value={gst}
                          onChange={(e) => setGst(e.target.value)}
                        />
                      </div>

                      <div className="form-field full">
                        <label htmlFor="rfq-message">
                          Specific Requirements / Flavour Mix / Target Delivery Date
                        </label>
                        <textarea
                          id="rfq-message"
                          suppressHydrationWarning
                          name="message"
                          rows={3}
                          placeholder="Include any custom fat percentage requirements, event delivery windows, or special packing instructions..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                      </div>
                    </div>
                  )}

                  <div className="mt-3">
                    <button
                      type="submit"
                      suppressHydrationWarning
                      className="btn btn-primary btn-lg"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      {isRetailConsumerMode
                        ? 'Submit Retail Order Enquiry →'
                        : effectiveChannel === 'bulk'
                          ? 'Submit Bulk / HORECA RFQ →'
                          : 'Submit Commercial RFQ →'}
                    </button>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        textAlign: 'center',
                        marginTop: '0.6rem',
                      }}
                    >
                      {isRetailConsumerMode
                        ? 'Your contact and delivery details are used solely to coordinate your retail order.'
                        : '🔒 We respect B2B non-disclosure. Your proprietary requirements will never be shared.'}
                    </div>
                  </div>
                </form>
              ) : (
                <div
                  id="form-success"
                  className="form-success show"
                  style={{
                    background: '#fff',
                    border: '2px solid var(--pink-bright)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-hard)',
                  }}
                >
                  <div className="success-icon">🎉</div>
                  <h3 style={{ color: 'var(--cocoa)', marginBottom: '0.5rem' }}>
                    {lastSubmittedChannel === 'retail'
                      ? 'Retail Order Enquiry Received!'
                      : lastSubmittedChannel === 'bulk'
                        ? 'Bulk / HORECA RFQ Received Successfully!'
                        : 'Commercial RFQ Received Successfully!'}
                  </h3>
                  <p
                    style={{
                      marginInline: 'auto',
                      maxWidth: '48ch',
                      marginBottom: '1.5rem',
                      color: 'var(--text-body)',
                    }}
                  >
                    {lastSubmittedChannel === 'retail'
                      ? 'Thank you! We have received your retail ice cream enquiry and our local dispatch team will contact you via phone or WhatsApp shortly to confirm availability and delivery.'
                      : 'Thank you. Your enquiry has been registered in our commercial operations ledger. A dedicated sales manager will reach out via WhatsApp/Email within 1 working day with tiered pricing and sample dispatch details.'}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: '1rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    {cart.length > 0 && (
                      <button
                        type="button"
                        suppressHydrationWarning
                        className="btn btn-primary"
                        onClick={() => {
                          hasManualBuyerType.current = false;
                          setSubmitted(false);
                        }}
                      >
                        Submit Remaining ({cart.length}) Quote Items →
                      </button>
                    )}
                    <Link href="/" className={cart.length > 0 ? 'btn btn-outline' : 'btn btn-primary'}>
                      Return to Home
                    </Link>
                    <Link
                      href={lastSubmittedChannel === 'bulk' ? '/horeca' : '/retail'}
                      className="btn btn-outline"
                    >
                      {lastSubmittedChannel === 'bulk' ? 'Explore HORECA' : 'Explore Retail'}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div style={{ position: 'sticky', top: '6rem' }}>
              <div className="contact-info-card mb-3">
                <span className="section-label">
                  {isRetailConsumerMode ? 'Consumer Desk' : 'Commercial Desk'}
                </span>
                <h3>Fast-Response Guarantee</h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                  {isRetailConsumerMode
                    ? '"Every retail order enquiry is confirmed directly with cold-packed doorstep or pickup hub timing."'
                    : '"A real person reads every RFQ. We reply within one working day with custom production schedules and freight calculations."'}{' '}
                  <span className="review-tag">[sample – client to confirm]</span>
                </p>

                <div className="info-row">
                  <div className="info-icon">📍</div>
                  <div>
                    <div className="info-label">Central Plant &amp; Cold Storage</div>
                    <div className="info-val" data-config-address>
                      {CONFIG.address} <span className="review-tag">[sample]</span>
                    </div>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-icon">📞</div>
                  <div>
                    <div className="info-label">
                      {isRetailConsumerMode ? 'Customer Support Line' : 'Direct Commercial Hotline'}
                    </div>
                    <div className="info-val">
                      <span data-config-phone>{CONFIG.phone}</span>{' '}
                      <span className="review-tag">[sample]</span>
                    </div>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-icon">✉️</div>
                  <div>
                    <div className="info-label">
                      {isRetailConsumerMode ? 'Customer Care Email' : 'Procurement & Tenders'}
                    </div>
                    <div className="info-val">
                      <span data-config-email>{CONFIG.email}</span>{' '}
                      <span className="review-tag">[sample]</span>
                    </div>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-icon">⏱️</div>
                  <div>
                    <div className="info-label">Operating Dispatch Hours</div>
                    <div className="info-val" data-config-hours>
                      {CONFIG.hours}
                    </div>
                  </div>
                </div>
              </div>

              {!isRetailConsumerMode && (
                <div
                  style={{
                    background: 'var(--white)',
                    border: '1.5px solid var(--line-pink)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.5rem',
                    boxShadow: 'var(--shadow-hard)',
                  }}
                >
                  <h4 className="mb-1" style={{ color: 'var(--cocoa)' }}>Require a Tasting Sample Kit?</h4>
                  <p className="mb-2" style={{ fontSize: '0.85rem', lineHeight: 1.5, color: 'var(--text-body)' }}>
                    We dispatch insulated dry-ice sample packs with 6 signature commercial flavours
                    directly to executive chefs and purchase directors.
                  </p>
                  <a
                    href="#rfq-form"
                    className="btn btn-outline btn-sm"
                  >
                    Request Sample Kit &rarr;
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactContent />
    </Suspense>
  );
}
