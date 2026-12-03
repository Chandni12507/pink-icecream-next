import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo';

const CONTACT_TITLE = 'Retail Order & Bulk Quote Enquiry';
const CONTACT_DESCRIPTION =
  'Place a direct consumer retail ice cream order or request tiered commercial pricing and sample kits for bulk HORECA supply. Fast 1-day response.';

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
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
