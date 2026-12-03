import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PRODUCT_MODAL_DATA } from '@/data/products';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo';

const HORECA_TITLE = 'HORECA & Bulk 5L/10L Ice Cream Supply';
const HORECA_DESCRIPTION =
  'Bulk 5L & 10L pure dairy HORECA ice cream tubs for hotels, restaurants, cafes, and caterers—plus our interactive HORECA volume & cold-chain calculator.';

const horecaProducts = Object.values(PRODUCT_MODAL_DATA).filter((p) => p.horeca);

export const metadata: Metadata = {
  title: {
    default: HORECA_TITLE,
    template: '%s | Pink Ice Cream',
  },
  description: HORECA_DESCRIPTION,
  alternates: {
    canonical: '/horeca',
  },
  openGraph: {
    type: 'website',
    title: `${HORECA_TITLE} | Pink Ice Cream`,
    description: HORECA_DESCRIPTION,
    url: '/horeca',
    images: [
      {
        url: '/assets/images/hotel-buffet.webp',
        width: 1200,
        height: 900,
        alt: 'Luxury hotel buffet dessert service with artisanal HORECA ice cream',
      },
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: 'Pink Ice Cream commercial stainless parlour tubs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${HORECA_TITLE} | Pink Ice Cream`,
    description: HORECA_DESCRIPTION,
    images: ['/assets/images/hotel-buffet.webp'],
  },
};

export default function HorecaLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Pink Ice Cream HORECA & Bulk Collection',
            url: absoluteUrl('/horeca'),
            description: HORECA_DESCRIPTION,
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: horecaProducts.length,
              itemListElement: horecaProducts.map((product, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: absoluteUrl(`/horeca/${product.id}`),
                name: product.name,
              })),
            },
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'HORECA', path: '/horeca' },
          ]),
        ]}
      />
      {children}
    </>
  );
}
