import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PRODUCT_MODAL_DATA } from '@/data/products';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo';

const HORECA_TITLE = 'Party Packs & HORECA Bulk Supply';
const HORECA_DESCRIPTION =
  'Browse 22 pure dairy Party Pack ice cream flavours from ₹60 (1/2 ltr) for hotels, catering & events, plus a bulk volume calculator.';

const horecaProducts = Object.values(PRODUCT_MODAL_DATA).filter((p) => p.horeca);

export const metadata: Metadata = {
  title: {
    default: HORECA_TITLE,
    template: '%s | Pink Ice Cream',
  },
  description: HORECA_DESCRIPTION,
  keywords: [
    'HORECA ice cream supplier Hyderabad',
    'party pack ice cream 1/2 ltr price',
    'bulk catering ice cream Telangana',
    'wedding event ice cream packs',
    'Baba Food Products HORECA',
  ],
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
        url: '/assets/images/indian_hotel_buffet.jpg',
        width: 1200,
        height: 900,
        alt: 'Luxury Indian hotel buffet dessert service with artisanal HORECA ice cream',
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
    images: ['/assets/images/indian_hotel_buffet.jpg'],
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
            name: 'Pink Ice Cream Party Packs & HORECA Bulk Collection',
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
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Pink Ice Cream Bulk Volume & Logistics Calculator',
            url: absoluteUrl('/horeca#volume-calculator'),
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'All',
            description:
              'Calculate monthly bulk ice cream consignment volumes, reefer truck requirements, and delivery lead times.',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
            },
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'For Business', path: '/horeca' },
          ]),
        ]}
      />
      {children}
    </>
  );
}
