import { BRAND_NAME, CONFIG } from '@/data/config';
import type { ProductModalData } from '@/types';

const rawSiteUrl =
  process.env.APP_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://pinkicecream.in';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const DEFAULT_OG_IMAGE = '/assets/images/og-pink-ice-cream.jpg';

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function formatSeoDescription(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
}

function extractInrPrice(priceLabel?: string): string | undefined {
  if (!priceLabel) return undefined;
  const match = priceLabel.match(/₹\s*([0-9]+(?:\.[0-9]+)?)/);
  return match?.[1];
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'WholesaleStore', 'FoodEstablishment'],
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    legalName: 'Baba Food Products',
    url: SITE_URL,
    logo: absoluteUrl('/assets/images/pink-logo.png'),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description:
      'Pure dairy ice cream manufacturer (Baba Food Products, Hyderabad) supplying retail cups, sticks & cones plus 1/2 ltr HORECA party packs with -18°C cold-chain logistics across India.',
    email: CONFIG.email,
    telephone: CONFIG.phone,
    taxID: '36AATFB9097P1Z7',
    brand: {
      '@type': 'Brand',
      name: BRAND_NAME,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3-4-143/2, Annapurna Colony, Mallapur, Nacharam, Uppal',
      addressLocality: 'Hyderabad, Medchal Dist.',
      addressRegion: 'Telangana',
      postalCode: '500076',
      addressCountry: 'IN',
    },
    hasMap: CONFIG.mapUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CONFIG.coordinates.lat,
      longitude: CONFIG.coordinates.lng,
    },
    areaServed: [
      {
        '@type': 'Country',
        name: 'India',
      },
      {
        '@type': 'State',
        name: 'Telangana',
      },
      {
        '@type': 'State',
        name: 'Andhra Pradesh',
      },
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'City', name: 'Secunderabad' },
      { '@type': 'City', name: 'Medchal' },
      { '@type': 'City', name: 'Sangareddy' },
      { '@type': 'City', name: 'Warangal' },
      { '@type': 'City', name: 'Karimnagar' },
      { '@type': 'City', name: 'Nizamabad' },
      { '@type': 'City', name: 'Khammam' },
      { '@type': 'City', name: 'Nalgonda' },
      { '@type': 'City', name: 'Suryapet' },
      { '@type': 'City', name: 'Mahabubnagar' },
      { '@type': 'City', name: 'Siddipet' },
      { '@type': 'City', name: 'Vijayawada' },
      { '@type': 'City', name: 'Guntur' },
      { '@type': 'City', name: 'Visakhapatnam' },
      { '@type': 'City', name: 'Kurnool' },
      { '@type': 'City', name: 'Tirupati' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: CONFIG.phone,
        email: CONFIG.email,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Telugu'],
      },
    ],
    openingHours: 'Mo-Sa 08:00-20:00',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    knowsAbout: [
      'Pure Dairy Ice Cream Manufacturing',
      'HORECA Party Packs & Bulk Supply',
      'Cold Chain Reefer Logistics',
      'ISO 22000 & HACCP Food Safety',
      'Retail Ice Cream Cups, Sticks & Cones',
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BRAND_NAME,
    alternateName: 'Baba Food Products — Pink Ice Cream',
    url: SITE_URL,
    description:
      'Pure dairy retail cups, sticks & cones and HORECA party packs from Baba Food Products, Hyderabad with -18°C cold-chain supply across India.',
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function buildProductSchema(product: ProductModalData) {
  const productUrl = absoluteUrl(product.horeca ? `/horeca/${product.id}` : `/retail/${product.id}`);
  const numericPrice = extractInrPrice(product.priceLabel);

  const additionalProperty: Array<{ '@type': 'PropertyValue'; name: string; value: string }> = [
    { '@type': 'PropertyValue', name: 'Pack Format', value: product.pack },
    {
      '@type': 'PropertyValue',
      name: 'Supply Channel',
      value: product.horeca ? 'For Business — Party Packs & Bulk HORECA' : 'Retail Direct Consumer',
    },
  ];

  if (product.horecaSpecs) {
    additionalProperty.push(
      { '@type': 'PropertyValue', name: 'Storage Temperature', value: product.horecaSpecs.storageTemp },
      { '@type': 'PropertyValue', name: 'Butterfat Profile', value: product.horecaSpecs.butterfat },
      { '@type': 'PropertyValue', name: 'Shelf Life', value: product.horecaSpecs.shelfLife },
      { '@type': 'PropertyValue', name: 'Minimum Order Quantity', value: product.horecaSpecs.moq }
    );
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.id.toUpperCase(),
    category: product.category,
    description: product.desc,
    image: [absoluteUrl(product.img)],
    url: productUrl,
    brand: {
      '@type': 'Brand',
      name: BRAND_NAME,
    },
    manufacturer: {
      '@id': `${SITE_URL}/#organization`,
    },
    ...(numericPrice
      ? {
          offers: {
            '@type': 'Offer',
            url: productUrl,
            priceCurrency: 'INR',
            price: numericPrice,
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            seller: {
              '@id': `${SITE_URL}/#organization`,
            },
          },
        }
      : {}),
    additionalProperty,
  };
}

export function buildCatalogItemListSchema(products: ProductModalData[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Pink Ice Cream Retail & HORECA Catalog',
    url: absoluteUrl('/horeca'),
    description:
      'Browse pure dairy retail cups, sticks, and cones alongside 1/2 ltr HORECA party packs from Baba Food Products.',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(product.horeca ? `/horeca/${product.id}` : `/retail/${product.id}`),
        name: product.name,
      })),
    },
  };
}
