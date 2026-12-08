'use client';

import Link from 'next/link';
import { usePathname /* , useRouter */ } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
// Temporary cart hide: preserving EnquiryContext import for later restore
// import { useEnquiry } from '@/context/EnquiryContext';

export function Header() {
  const pathname = usePathname();
  // const router = useRouter();
  // const { totalCount } = useEnquiry();
  const [shrunk, setShrunk] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShrunk(window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    firstMobileLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/retail', label: 'Locate Us' },
    { href: '/horeca', label: 'For Business' },
    // Temporarily hidden Capacity & Logistics page (preserved for later)
    // { href: '/capacity', label: 'Capacity & Logistics' },
    { href: '/about', label: 'About & Quality' },
    { href: '/contact', label: 'Contact' },
  ];

  const bulkQuoteHref = pathname === '/contact' ? '#rfq-form' : '/contact#rfq-form';

  return (
    <header className={`site-header${shrunk ? ' shrunk' : ''}`}>
      <div className="announcement-strip">
        <span className="announcement-desktop">
          -18°C Cold-Chain Dispatch Across 35+ Hubs · Retail &amp; Business Supply
        </span>
        <span className="announcement-mobile">
          -18°C Cold-Chain · Retail &amp; Bulk
        </span>
        <Link href={bulkQuoteHref}>Request Quote →</Link>
      </div>
      <div className="container header-inner">
        <Link
          href="/"
          className="logo"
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

        <nav className="site-nav" aria-label="Primary Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link href={link.href} className={isActive ? 'active' : undefined}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          {/* Temporary cart hide: preserving Quote List button for later restore
          <button
            id="quote-badge"
            type="button"
            suppressHydrationWarning
            aria-label={`View Enquiry Cart (${totalCount} items)`}
            onClick={() => router.push('/cart')}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Quote List <span className="badge-count">{totalCount}</span>
          </button>
          */}

          <Link href={bulkQuoteHref} className="btn btn-primary btn-sm">
            Enquire Now
          </Link>

          <button
            ref={toggleRef}
            type="button"
            suppressHydrationWarning
            className="menu-toggle"
            aria-expanded={mobileOpen}
            aria-label="Toggle Navigation Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <nav className={`mobile-nav${mobileOpen ? ' open' : ''}`} aria-label="Mobile Navigation">
        <Link ref={firstMobileLinkRef} href="/" onClick={() => setMobileOpen(false)}>
          Home
        </Link>
        <Link href="/retail" onClick={() => setMobileOpen(false)}>
          Locate Us
        </Link>
        <Link href="/horeca" onClick={() => setMobileOpen(false)}>
          For Business
        </Link>
        {/* Temporarily hidden Capacity & Logistics page (preserved for later)
        <Link href="/capacity" onClick={() => setMobileOpen(false)}>
          Capacity &amp; Logistics
        </Link>
        */}
        <Link href="/about" onClick={() => setMobileOpen(false)}>
          About &amp; Quality Certifications
        </Link>
        <Link href="/contact" onClick={() => setMobileOpen(false)}>
          Contact &amp; Enquiry
        </Link>
        <Link
          href={bulkQuoteHref}
          className="btn btn-primary"
          onClick={() => setMobileOpen(false)}
        >
          Enquire Now
        </Link>
      </nav>
    </header>
  );
}
