import { ArrowUpRight } from 'lucide-react';

export interface ClientPartner {
  id: string;
  name: string;
  location: string;
  sector: string;
  href: string;
  logoSrc: string;
  logoAlt: string;
}

const CLIENT_PARTNERS: ClientPartner[] = [
  {
    id: 'katriya',
    name: 'Katriya Hotel & Towers',
    location: 'Somajiguda, Hyderabad',
    sector: 'Hotel & Conventions',
    href: 'https://share.google/fRdEtigvmlnzeoHCC',
    logoSrc: '/assets/clients/katriya.png',
    logoAlt: 'Katriya Hotel & Towers official logo',
  },
  {
    id: 'tea-time',
    name: 'Tea Time Franchise',
    location: 'Pan-India Network',
    sector: 'Tea & Beverage QSR',
    href: 'https://share.google/1P25XaLfIx1xR51kM',
    logoSrc: '/assets/clients/tea-time.png',
    logoAlt: 'Tea Time Franchise official logo',
  },
  {
    id: 'manohar',
    name: 'The Manohar Hyderabad',
    location: 'Begumpet, Hyderabad',
    sector: 'Luxury Hospitality',
    href: 'https://share.google/pKEMxQwNJaascjyfC',
    logoSrc: '/assets/clients/manohar.jpg',
    logoAlt: 'The Manohar Luxury Star Hotel official logo',
  },
  {
    id: 'gn-caterers',
    name: 'GN Caterers',
    location: 'Hyderabad & Secunderabad',
    sector: 'Events & Bulk Catering',
    href: 'https://share.google/fUjl7ioVhRnyiqrtD',
    logoSrc: '/assets/clients/gn-caterers.png',
    logoAlt: 'GN Caterers official crest logo',
  },
  {
    id: 'lassi-shop',
    name: 'Lassi Shop',
    location: 'Pan-India Franchise',
    sector: 'Beverages & Falooda QSR',
    href: 'https://www.lassishop.in/',
    logoSrc: '/assets/aistudio/image_b7322872.png',
    logoAlt: 'Lassi Shop Since 1986 official logo',
  },
  {
    id: 'chai-clubs',
    name: 'Chai Club',
    location: 'Hyderabad & Pan-India',
    sector: 'Tea Café & Shakes',
    href: 'https://www.instagram.com/chaiclubs/',
    logoSrc: '/assets/aistudio/image_af3d5312.png',
    logoAlt: 'Chai Club official logo',
  },
];

interface ClientLogosProps {
  variant?: 'embedded' | 'section';
}

export function ClientLogos({ variant = 'section' }: ClientLogosProps) {
  const gridContent = (
    <div
      className="clients-grid"
      role="list"
      aria-label="Pink Ice Cream Hospitality & Franchise Clients"
    >
      {CLIENT_PARTNERS.map((client) => (
        <a
          key={client.id}
          href={client.href}
          target="_blank"
          rel="noopener noreferrer"
          className="client-logo-card"
          role="listitem"
          aria-label={`${client.name} — ${client.location}`}
        >
          <div className="client-logo-frame">
            <img
              src={client.logoSrc}
              alt={client.logoAlt}
              className="client-logo-img"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="client-logo-meta">
            <div className="client-logo-name-row">
              <span className="client-logo-name">{client.name}</span>
              <ArrowUpRight size={14} className="client-logo-arrow" aria-hidden="true" />
            </div>
            <div className="client-logo-sub">
              <span>{client.sector}</span>
              <span aria-hidden="true">·</span>
              <span>{client.location}</span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );

  if (variant === 'embedded') {
    return (
      <div className="clients-embedded-wrap reveal">
        <div className="clients-embedded-head">
          <span>Trusted Hospitality, Franchise &amp; Catering Partners</span>
        </div>
        {gridContent}
      </div>
    );
  }

  return (
    <section
      className="section-pad bg-cream"
      aria-labelledby="clients-heading"
      style={{ borderTop: '1px solid var(--line-pink)' }}
    >
      <div className="container">
        <div className="text-center mb-4 reveal">
          <span className="section-label">Our Esteemed Clients</span>
          <h2 id="clients-heading">Hotels, Franchises &amp; Caterers We Supply</h2>
          <p style={{ marginInline: 'auto' }}>
            Powering dessert buffets, franchise beverage counters, and large-scale banquets with
            consistent -18°C cold-chain deliveries.
          </p>
        </div>
        {gridContent}
      </div>
    </section>
  );
}
