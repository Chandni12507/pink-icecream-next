import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo';

const CONTACT_TITLE = 'Contact & Retail / Bulk Quote Enquiry';
const CONTACT_DESCRIPTION =
  'Order retail ice cream packs or request bulk HORECA pricing from Baba Food Products, Hyderabad. Fast 1-day response across India.';

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  keywords: [
    'contact Pink Ice Cream',
    'Baba Food Products Hyderabad contact',
    'bulk ice cream enquiry India',
    'HORECA ice cream quote',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: 'website',
    title: `${CONTACT_TITLE} | Pink Ice Cream`,
    description: CONTACT_DESCRIPTION,
    url: '/contact',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: 'Pink Ice Cream direct retail order and bulk commercial RFQ desk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CONTACT_TITLE} | Pink Ice Cream`,
    description: CONTACT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact & Quote', path: '/contact' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: CONTACT_TITLE,
            description: CONTACT_DESCRIPTION,
            url: absoluteUrl('/contact'),
          },
        ]}
      />
      {children}
    </>
  );
}
