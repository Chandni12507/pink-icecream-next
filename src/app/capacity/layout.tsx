import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbSchema,
  DEFAULT_OG_IMAGE,
  SITE_URL,
} from '@/lib/seo';

const CAPACITY_TITLE = 'Production Capacity & Cold-Chain Fleet';
const CAPACITY_DESCRIPTION =
  'Explore Pink Ice Cream’s 600,000L monthly dairy capacity, -25°C blast freezers, 48 GPS reefer trucks, and pan-India cold-chain distribution hubs.';

export const metadata: Metadata = {
  title: CAPACITY_TITLE,
  description: CAPACITY_DESCRIPTION,
  alternates: {
    canonical: '/capacity',
  },
  openGraph: {
    type: 'website',
    title: `${CAPACITY_TITLE} | Pink Ice Cream`,
    description: CAPACITY_DESCRIPTION,
    url: '/capacity',
    images: [
      {
        url: '/assets/images/reefer-truck.webp',
        width: 1200,
        height: 850,
        alt: 'Pink Ice Cream refrigerated transport fleet loading bulk ice cream cartons',
      },
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: 'Pink Ice Cream commercial cold-chain dairy manufacturing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CAPACITY_TITLE} | Pink Ice Cream`,
    description: CAPACITY_DESCRIPTION,
    images: ['/assets/images/reefer-truck.webp'],
  },
};

export default function CapacityLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Capacity & Fleet', path: '/capacity' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Commercial Cold-Chain Ice Cream Distribution',
            serviceType: 'B2B Dairy & Frozen Food Cold-Chain Logistics',
            description: CAPACITY_DESCRIPTION,
            provider: {
              '@id': `${SITE_URL}/#organization`,
            },
            areaServed: {
              '@type': 'Country',
              name: 'India',
            },
          },
        ]}
      />
      {children}
    </>
  );
}
