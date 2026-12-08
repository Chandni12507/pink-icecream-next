import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PRODUCT_MODAL_DATA } from '@/data/products';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo';

const RETAIL_TITLE = 'Retail Cups, Sticks & Cones Menu';
const RETAIL_DESCRIPTION =
  'Browse 17 pure dairy cups, sticks & waffle cones starting at ₹5. Locate Pink Ice Cream counters or place a retail order across India.';

const retailProducts = Object.values(PRODUCT_MODAL_DATA).filter((p) => !p.horeca);

export const metadata: Metadata = {
  title: {
    default: RETAIL_TITLE,
    template: '%s | Pink Ice Cream',
  },
  description: RETAIL_DESCRIPTION,
  keywords: [
    'Pink Ice Cream retail menu',
    'pure dairy cups sticks cones',
    'ice cream price Hyderabad',
    'strawberry cup butterscotch cone',
    'Baba Food Products ice cream',
  ],
  alternates: {
    canonical: '/retail',
  },
  openGraph: {
    type: 'website',
    title: `${RETAIL_TITLE} | Pink Ice Cream`,
    description: RETAIL_DESCRIPTION,
    url: '/retail',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: 'Pink Ice Cream retail waffle cones and strawberry dark chocolate scoops',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${RETAIL_TITLE} | Pink Ice Cream`,
    description: RETAIL_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RetailLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Pink Ice Cream Retail Collection',
            url: absoluteUrl('/retail'),
            description: RETAIL_DESCRIPTION,
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: retailProducts.length,
              itemListElement: retailProducts.map((product, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: absoluteUrl(`/retail/${product.id}`),
                name: product.name,
              })),
            },
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Locate Us', path: '/retail' },
          ]),
        ]}
      />
      {children}
    </>
  );
}
