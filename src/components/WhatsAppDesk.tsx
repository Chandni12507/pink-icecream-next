'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BRAND_NAME, CONFIG } from '@/data/config';
import { useEnquiry } from '@/context/EnquiryContext';

export function WhatsAppDesk() {
  const { cart } = useEnquiry();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const floatBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const message = useMemo(() => {
    const quoteNames = cart.map((i) => `${i.name} (${i.qty})`).join(', ');
    const itemsPart = quoteNames ? `\nProducts of interest: ${quoteNames}` : '';
    return `Hello ${BRAND_NAME} Team,\n\nI am contacting you from your B2B website regarding commercial supply and bulk capacity.${itemsPart}\n\nPlease share your product catalogue and MOQ details.\n\nThank you!`;
  }, [cart]);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        floatBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleOpen = () => {
    if (CONFIG.whatsappNumber && CONFIG.whatsappNumber.trim() !== '') {
      const msg = encodeURIComponent(message);
      const url = `https://wa.me/${CONFIG.whatsappNumber.trim()}?text=${msg}`;
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
      return;
    }
    setOpen(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <>
      <button
        ref={floatBtnRef}
        id="whatsapp-float-btn"
        type="button"
        suppressHydrationWarning
        className="whatsapp-float"
        aria-label="Contact us on WhatsApp"
        onClick={handleOpen}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.08c-1.49 0-2.95-.4-4.22-1.16l-.3-.18-3.13.82.84-3.05-.2-.31a8.13 8.13 0 0 1-1.25-4.29c0-4.51 3.67-8.18 8.18-8.18 2.19 0 4.24.85 5.79 2.4 1.54 1.55 2.4 3.6 2.4 5.79 0 4.51-3.67 8.18-8.18 8.18zm4.49-6.13c-.25-.12-1.46-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.65.81-.8 1-.15.19-.3.21-.55.08-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.08 0 1.23.9 2.42 1.02 2.59.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.59.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29z" />
        </svg>
      </button>

      <div
        id="wa-dialog"
        className={`wa-dialog${open ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="wa-modal-title"
      >
        <div className="wa-dialog-box">
          <button
            ref={closeBtnRef}
            id="wa-dialog-close"
            type="button"
            suppressHydrationWarning
            className="wa-dialog-close"
            aria-label="Close dialog"
            onClick={() => setOpen(false)}
          >
            &times;
          </button>
          <h3 id="wa-modal-title">WhatsApp Commercial Desk</h3>
          <p style={{ fontSize: '0.9rem', marginBottom: '0.75rem', color: 'rgba(59,31,43,0.7)' }}>
            Direct WhatsApp message prepared with your selected products:
          </p>
          <div id="wa-message-text" className="wa-message-box">
            {message}
          </div>
          <div className="wa-dialog-actions">
            <button
              id="wa-copy-btn"
              type="button"
              suppressHydrationWarning
              className="btn btn-primary btn-sm"
              onClick={handleCopy}
            >
              {copied ? '✓ Copied to Clipboard' : 'Copy Message'}
            </button>
            <Link
              href="/contact#rfq-form"
              className="btn btn-outline btn-sm"
              onClick={() => setOpen(false)}
            >
              Open Full RFQ Form
            </Link>
          </div>
          <div className="wa-note">
            Set client sales WhatsApp number in <code>CONFIG.whatsappNumber</code>.
          </div>
        </div>
      </div>
    </>
  );
}
