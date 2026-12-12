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
  'Pink Ice Cream (Baba Food Products, Hyderabad) supplies pure dairy cups, sticks, cones & HORECA party packs with -18°C cold-chain delivery across India.';

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  keywords: [
    'Pink Ice Cream',
    'Pink Ice Cream Hyderabad',
    'Baba Food Products',
    'Baba Food Products Hyderabad',
    'Baba Food Products Mallapur',
    'pure dairy ice cream India',
    '100% milkfat zero palm oil ice cream',
    'ice cream manufacturer Hyderabad',
    'bulk ice cream supplier Hyderabad',
    'wholesale ice cream distributor Telangana',
    'HORECA ice cream party packs',
    'wedding catering ice cream supplier Hyderabad',
    'hotel banquet ice cream bulk supply',
    'retail ice cream cups sticks waffle cones',
    'kulfi matka kulfi 1L family pack ice cream',
    'ice cream supplier Secunderabad Uppal Nacharam Mallapur',
    'ice cream supplier Medchal Sangareddy Siddipet',
    'bulk ice cream Warangal Karimnagar Nizamabad',
    'wholesale ice cream Khammam Nalgonda Suryapet Mahabubnagar',
    'ice cream distributor Vijayawada Guntur Visakhapatnam Tirupati Kurnool',
    'cold chain ice cream delivery Telangana Andhra Pradesh',
  ],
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
