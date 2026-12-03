import type { Metadata } from 'next';
import { HomeClient } from '@/components/HomeClient';
import { JsonLd } from '@/components/JsonLd';
import { FAQS } from '@/data/content';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo';

const HOME_TITLE = 'Pink Ice Cream — Pure Dairy & Bulk Ice Cream Supplier';
const HOME_DESCRIPTION =
  'Pure dairy retail ice cream and 600,000L/month bulk HORECA supply with -18°C cold-chain fleet delivery across India. Order retail packs or request a quote.';

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: '/',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: 'Pink Ice Cream strawberry and dark chocolate scoops in a waffle cone and chilled parlour tub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([{ name: 'Home', path: '/' }]),
          buildFaqSchema(FAQS),
        ]}
      />
      <HomeClient />
    </>
  );
}
