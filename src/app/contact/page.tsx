'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useEffect, useRef, useState } from 'react';
// Temporary cart hide: preserving EnquiryContext and cart splitting helpers for later restore
// import { useEnquiry } from '@/context/EnquiryContext';
import { CONFIG } from '@/data/config';
import { RFQ_PRODUCT_OPTIONS } from '@/data/content';
// import { splitCartByChannel } from '@/lib/quoteChannels';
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
  const router = useRouter();
  const searchParams = useSearchParams();
  /* Temporary cart hide: preserving Quote List cart state & splitting for later restore
  const { cart, removeFromCart, removeManyFromCart } = useEnquiry();
  const { retailItems, bulkItems } = splitCartByChannel(cart);
  const hasRetail = retailItems.length > 0;
  const hasBulk = bulkItems.length > 0;
  const hasBoth = hasRetail && hasBulk;
  */
  const cart: CartItem[] = [];
  const retailItems: CartItem[] = [];
  const bulkItems: CartItem[] = [];
  const hasRetail = false;
  const hasBulk = false;
  const hasBoth = false;

  const [directOrderType, setDirectOrderType] = useState<'retail' | 'bulk'>('bulk');
  const [selectedProductNote, setSelectedProductNote] = useState('');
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [lastSubmittedChannel, setLastSubmittedChannel] = useState<ChannelSelection>('all');
  const [submittedReceipts, setSubmittedReceipts] = useState<
    Array<{
      referenceId: string;
      channel: 'retail' | 'horeca';
      to: string;
      subject: string;
      emailDelivered: boolean;
      mailtoHref: string;
      submittedAt: string;
    }>
  >([]);

  useEffect(() => {
    const param = searchParams.get('channel');
    const productParam = searchParams.get('product')?.trim() || '';
    if (param === 'retail') {
      setDirectOrderType('retail');
    } else if (param === 'bulk') {
      setDirectOrderType('bulk');
    }
    if (productParam) {
      setSelectedProductNote(productParam);
      setMessage((prev) => (prev.trim() ? prev : `Enquiring about: ${productParam}`));
    }
  }, [searchParams]);

  const effectiveChannel = directOrderType as ChannelSelection;

  const isRetailConsumerMode = effectiveChannel === 'retail';

  const activeQuoteItems: CartItem[] = [];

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

  const buildMailtoHref = (
    to: string,
    subject: string,
    payload: {
      channel: 'retail' | 'horeca';
      referenceId: string;
      contact: string;
      phone: string;
      email: string;
      company: string;
      deliveryAddress?: string;
      city: string;
      state: string;
      volume: string;
      frequency: string;
      gst: string;
      quoteItems: CartItem[];
      message: string;
    }
  ) => {
    const itemsList =
      payload.quoteItems.length > 0
        ? payload.quoteItems.map((i) => `- ${i.name} (${i.pack}) x ${i.qty}`).join('\n')
        : 'General enquiry';
    const bodyLines = [
      `Reference ID: ${payload.referenceId}`,
      `Channel: ${payload.channel === 'retail' ? 'Retail Consumer' : 'HORECA / Bulk'}`,
      `Name: ${payload.contact}`,
      ...(payload.channel === 'horeca' ? [`Company: ${payload.company}`] : []),
      `Phone: ${payload.phone}`,
      `Email: ${payload.email}`,
      ...(payload.deliveryAddress ? [`Delivery Address: ${payload.deliveryAddress}`] : []),
      `City/State: ${payload.city}, ${payload.state}`,
      ...(payload.channel === 'horeca'
        ? [
            `Monthly Volume: ${payload.volume}`,
            `Delivery Cadence: ${payload.frequency}`,
            `GSTIN: ${payload.gst || 'N/A'}`,
          ]
        : []),
      '',
      'Products:',
      itemsList,
      '',
      `Notes: ${payload.message || 'None'}`,
    ].join('\n');

    return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: Record<string, boolean> = isRetailConsumerMode
      ? {
          contact: contact.trim().length < 2,
          phone: !/^[0-9+\s()-]{8,20}$/.test(phone.trim()),
          email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
          deliveryAddress: deliveryAddress.trim().length < 4,
          city: city.trim().length < 2,
          state: stateVal.trim().length < 2,
        }
      : {
          company: company.trim().length < 2,
          contact: contact.trim().length < 2,
          phone: !/^[0-9+\s()-]{8,20}$/.test(phone.trim()),
          email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
          city: city.trim().length < 2,
          state: stateVal.trim().length < 2,
        };

    setErrors(nextErrors);
    setSubmitError('');
    if (Object.values(nextErrors).some(Boolean)) return;

    setIsSubmitting(true);

    const submissionUuid =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    const directProductList = selectedProductNote ? [selectedProductNote] : [];
    const noteMessage =
      selectedProductNote && !message.includes(selectedProductNote)
        ? `Product: ${selectedProductNote}${message.trim() ? `\n${message.trim()}` : ''}`
        : message.trim();

    const buildChannelPayload = (
      targetChannel: 'retail' | 'horeca',
      items: CartItem[]
    ) => ({
      channel: targetChannel,
      buyerType: targetChannel === 'retail' ? 'Direct Consumer (Retail)' : buyerType,
      company: targetChannel === 'retail' ? 'Direct Consumer' : company.trim(),
      contact: contact.trim(),
      phone: phone.trim(),
      email: email.trim(),
      deliveryAddress:
        targetChannel === 'retail'
          ? deliveryAddress.trim() || `${company.trim()} — ${city.trim()}, ${stateVal.trim()}`
          : '',
      city: city.trim(),
      state: stateVal.trim(),
      volume: targetChannel === 'retail' ? 'retail-consumer' : volume,
      frequency: targetChannel === 'retail' ? 'one-time' : frequency,
      gst: targetChannel === 'retail' ? '' : gst.trim(),
      products:
        targetChannel === 'retail'
          ? Array.from(new Set([...directProductList, ...items.map((i) => i.id)]))
          : Array.from(
              new Set([...directProductList, ...selectedProducts, ...items.map((i) => i.id)])
            ),
      quoteItems: items,
      message: noteMessage,
      clientSubmissionId: submissionUuid,
      companyWebsite,
    });

    const payloadsToDispatch =
      effectiveChannel === 'retail'
        ? [buildChannelPayload('retail', activeQuoteItems)]
        : effectiveChannel === 'bulk'
          ? [buildChannelPayload('horeca', activeQuoteItems)]
          : hasBoth
            ? [
                buildChannelPayload('retail', retailItems),
                buildChannelPayload('horeca', bulkItems),
              ]
            : [buildChannelPayload('horeca', activeQuoteItems)];

    try {
      const apiResponses = await Promise.all(
        payloadsToDispatch.map(async (payload) => {
          const res = await fetch('/api/enquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const json = await res.json().catch(() => null);
          if (!res.ok || !json?.ok) {
            throw new Error(json?.error || 'Could not submit your enquiry right now.');
          }
          return { payload, result: json };
        })
      );

      try {
        const existingQuotes: RfqSubmission[] = JSON.parse(
          localStorage.getItem('pink_ice_cream_rfqs') || '[]'
        );
        for (const { payload, result } of apiResponses) {
          existingQuotes.push({
            buyerType: payload.buyerType,
            channel: payload.channel === 'retail' ? 'retail' : 'bulk',
            company: payload.company,
            contact: payload.contact,
            phone: payload.phone,
            email: payload.email,
            city: payload.city,
            state: payload.state,
            deliveryAddress: payload.deliveryAddress || undefined,
            volume: payload.volume,
            frequency: payload.frequency,
            gst: payload.gst,
            products: payload.products,
            quoteItems: payload.quoteItems,
            message: payload.message,
            timestamp: result.submittedAt || new Date().toISOString(),
          });
        }
        localStorage.setItem('pink_ice_cream_rfqs', JSON.stringify(existingQuotes));
      } catch {
        // Ignore storage errors
      }

      const newReceipts = apiResponses.map(({ payload, result }) => ({
        referenceId: String(result.referenceId),
        channel: (result.channel === 'retail' ? 'retail' : 'horeca') as 'retail' | 'horeca',
        to: String(result.to || CONFIG.email),
        subject: String(result.subject),
        emailDelivered: Boolean(result.emailDelivered),
        submittedAt: String(result.submittedAt || new Date().toISOString()),
        mailtoHref: buildMailtoHref(
          String(result.to || CONFIG.email),
          String(result.subject),
          {
            ...payload,
            referenceId: String(result.referenceId),
          }
        ),
      }));

      setSubmittedReceipts((prev) => [...newReceipts, ...prev]);
      setLastSubmittedChannel(effectiveChannel);
      /* Temporary cart hide: preserving removeManyFromCart
      if (activeQuoteItems.length > 0) {
        removeManyFromCart(quoteProductIds);
      }
      */
      setSubmitted(true);
      launchSprinkles();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your enquiry right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartAnotherEnquiry = (keepContactDetails = true) => {
    setErrors({});
    setSubmitError('');
    setMessage('');
    setSelectedProductNote('');
    if (!keepContactDetails) {
      setCompany('');
      setContact('');
      setPhone('');
      setEmail('');
      setDeliveryAddress('');
      setCity('');
      setStateVal('');
      setGst('');
    }
    hasManualBuyerType.current = false;
    setSubmitted(false);
  };

  /* Temporary cart hide: preserving renderQuoteGroup helper for later restore
  const renderQuoteGroup = (title: string, badge: string, items: CartItem[]) => (
    <div>{title} {badge} {items.length}</div>
  );
  */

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
          <div className="contact-split">
            <div className="contact-form-col">
              <div className="mb-3">
                <button
                  type="button"
                  suppressHydrationWarning
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    if (typeof window !== 'undefined' && window.history.length > 1) {
                      router.back();
                    } else {
                      router.push(isRetailConsumerMode ? '/retail' : '/horeca');
                    }
                  }}
                >
                  &larr; Back
                </button>
              </div>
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
                    width: '100%',
                    maxWidth: '100%',
                    overflowX: 'clip',
                  }}
                >
                  <input
                    type="hidden"
                    id="buyer-type-input"
                    value={buyerType}
                    readOnly
                    suppressHydrationWarning
                  />
                  <input
                    type="text"
                    name="companyWebsite"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    suppressHydrationWarning
                    style={{
                      position: 'absolute',
                      left: '-9999px',
                      width: '1px',
                      height: '1px',
                      opacity: 0,
                      pointerEvents: 'none',
                    }}
                  />

                  {selectedProductNote && (
                    <div
                      style={{
                        background: 'var(--blush)',
                        border: '1.5px solid var(--line-pink)',
                        borderRadius: 'var(--radius)',
                        padding: '0.85rem 1rem',
                        marginBottom: '1.35rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div style={{ fontSize: '0.9rem', color: 'var(--cocoa)' }}>
                        <strong style={{ color: 'var(--pink-bright)' }}>Enquiring Product:</strong>{' '}
                        <strong>{selectedProductNote}</strong>
                      </div>
                      <button
                        type="button"
                        suppressHydrationWarning
                        onClick={() => setSelectedProductNote('')}
                        aria-label="Clear selected product"
                        style={{
                          background: '#fff',
                          border: '1px solid var(--line-pink)',
                          borderRadius: '999px',
                          padding: '0.15rem 0.6rem',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: 'var(--cocoa)',
                          cursor: 'pointer',
                        }}
                      >
                        Clear ×
                      </button>
                    </div>
                  )}

                  {/* Temporary cart hide: preserving Quote List attachment block & /cart link for later restore
                  {cart.length > 0 && (
                    ...
                  )}
                  */}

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
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))',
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

                      <div className="form-field full">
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

                  {submitError && (
                    <div
                      role="alert"
                      style={{
                        marginTop: '1rem',
                        padding: '0.8rem 1rem',
                        borderRadius: 'var(--radius)',
                        background: '#fff0f3',
                        border: '1.5px solid #d62f68',
                        color: '#9b1c47',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                      }}
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="mt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      suppressHydrationWarning
                      className="btn btn-primary btn-lg"
                      style={{
                        width: '100%',
                        justifyContent: 'center',
                        opacity: isSubmitting ? 0.72 : 1,
                        cursor: isSubmitting ? 'wait' : 'pointer',
                      }}
                    >
                      {isSubmitting
                        ? 'Submitting Enquiry...'
                        : isRetailConsumerMode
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
                        ? `Your enquiry is dispatched directly to ${CONFIG.email} with Retail channel routing.`
                        : `Dispatched to ${CONFIG.email}. Your commercial details remain strictly confidential.`}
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
                        : 'Commercial & Retail Enquiries Received!'}
                  </h3>
                  <p
                    style={{
                      marginInline: 'auto',
                      maxWidth: '50ch',
                      marginBottom: '1.25rem',
                      color: 'var(--text-body)',
                    }}
                  >
                    {lastSubmittedChannel === 'retail'
                      ? `Thank you! Your retail enquiry has been recorded and routed to ${CONFIG.email}. Our team will contact you shortly via phone or email.`
                      : `Thank you! Your enquiry has been registered and routed to ${CONFIG.email}. Our team will respond within 1 working day.`}
                  </p>

                  {submittedReceipts.length > 0 && (
                    <div
                      style={{
                        textAlign: 'left',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.65rem',
                      }}
                    >
                      {submittedReceipts.map((receipt) => (
                        <div
                          key={receipt.referenceId}
                          style={{
                            background: 'var(--cream)',
                            border: '1.5px solid var(--line-pink)',
                            borderRadius: 'var(--radius)',
                            padding: '0.85rem 1rem',
                            fontSize: '0.85rem',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              flexWrap: 'wrap',
                              gap: '0.5rem',
                              marginBottom: '0.35rem',
                            }}
                          >
                            <strong style={{ color: 'var(--cocoa)' }}>
                              Ref: {receipt.referenceId}
                            </strong>
                            <span
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.06em',
                                color: 'var(--pink-ink)',
                              }}
                            >
                              {receipt.channel === 'retail' ? 'Retail' : 'HORECA'} ·{' '}
                              {receipt.emailDelivered ? 'Email Sent' : 'Recorded'}
                            </span>
                          </div>
                          <div style={{ color: 'var(--text-body)', marginBottom: '0.35rem' }}>
                            <strong>Subject:</strong> {receipt.subject}
                            <br />
                            <strong>Recipient:</strong> {receipt.to}
                          </div>
                          {!receipt.emailDelivered && (
                            <a
                              href={receipt.mailtoHref}
                              style={{
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                color: 'var(--pink-ink)',
                                textDecoration: 'underline',
                              }}
                            >
                              Open pre-filled email in your mail app →
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: '0.85rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    {cart.length > 0 ? (
                      <button
                        type="button"
                        suppressHydrationWarning
                        className="btn btn-primary"
                        onClick={() => handleStartAnotherEnquiry(true)}
                      >
                        Submit Remaining ({cart.length}) Quote Items →
                      </button>
                    ) : (
                      <button
                        type="button"
                        suppressHydrationWarning
                        className="btn btn-primary"
                        onClick={() => handleStartAnotherEnquiry(true)}
                      >
                        Submit Another Enquiry +
                      </button>
                    )}
                    <button
                      type="button"
                      suppressHydrationWarning
                      className="btn btn-outline"
                      onClick={() => handleStartAnotherEnquiry(false)}
                    >
                      New Blank Form
                    </button>
                    <Link
                      href={lastSubmittedChannel === 'bulk' ? '/horeca' : '/retail'}
                      className="btn btn-outline"
                    >
                      {lastSubmittedChannel === 'bulk'
                        ? 'Explore For Business'
                        : 'Locate Us — Retail Menu'}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="contact-sticky-aside">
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
                      {CONFIG.address}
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
                      <a href={`tel:${CONFIG.phone.replace(/\s+/g, '')}`} data-config-phone>
                        {CONFIG.phone}
                      </a>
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
                      <a href={`mailto:${CONFIG.email}`} data-config-email>
                        {CONFIG.email}
                      </a>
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
