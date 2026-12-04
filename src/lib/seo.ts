import { BRAND_NAME, CONFIG } from '@/data/config';
import type { ProductModalData } from '@/types';

const rawSiteUrl =
  process.env.APP_URL ||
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

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'WholesaleStore'],
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    url: SITE_URL,
    logo: absoluteUrl('/assets/images/pink-logo.png'),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description:
      'Commercial dairy ice cream manufacturer and refrigerated cold-chain supplier offering retail scoops, 1L home tubs, and 5L/10L HORECA catering packs across India.',
    email: CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot 42, Food Park Phase II, Industrial Area',
      addressRegion: 'Gujarat',
      postalCode: '390001',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    openingHours: 'Mo-Sa 08:00-20:00',
    knowsAbout: [
      'Commercial Ice Cream Manufacturing',
      'HORECA Bulk Dairy Supply',
      'Cold Chain Reefer Logistics',
      'ISO 22000 Food Safety',
      'Retail Ice Cream Cones and Tubs',
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BRAND_NAME,
    url: SITE_URL,
    description:
      'Pure dairy retail ice cream and 600,000L/month commercial HORECA bulk ice cream supply with -18°C cold-chain logistics across India.',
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
  const additionalProperty: Array<{ '@type': 'PropertyValue'; name: string; value: string }> = [
    { '@type': 'PropertyValue', name: 'Pack Format', value: product.pack },
    {
      '@type': 'PropertyValue',
      name: 'Supply Channel',
      value: product.horeca ? 'Bulk / HORECA Foodservice' : 'Retail Direct Consumer',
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
    url: absoluteUrl(product.horeca ? `/horeca/${product.id}` : `/retail/${product.id}`),
    brand: {
      '@type': 'Brand',
      name: BRAND_NAME,
    },
    manufacturer: {
      '@id': `${SITE_URL}/#organization`,
    },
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
      'Browse pure dairy retail cones, cups, and family tubs alongside 5L & 10L bulk HORECA ice cream flavours.',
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
