import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { ProductModal } from '@/components/ProductModal';
// Temporary cart hide: preserving QuoteDrawer import for later restore
// import { QuoteDrawer } from '@/components/QuoteDrawer';
import { ReviewModeHandler } from '@/components/ReviewModeHandler';
import { ScrollRevealObserver } from '@/components/ScrollRevealObserver';
import { WhatsAppDesk } from '@/components/WhatsAppDesk';
import { EnquiryProvider } from '@/context/EnquiryContext';
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
  DEFAULT_OG_IMAGE,
  SITE_URL,
} from '@/lib/seo';
import './globals.css';

const ROOT_TITLE = 'Pink Ice Cream — Pure Dairy & Bulk Ice Cream Supplier';
const ROOT_DESCRIPTION =
  'Pure dairy retail ice cream and 600,000L/month bulk HORECA supply with -18°C cold-chain fleet delivery across India. Order retail packs or request a quote.';

export const viewport: Viewport = {
  themeColor: '#E83F78',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: ROOT_TITLE,
    template: '%s | Pink Ice Cream',
  },
  description: ROOT_DESCRIPTION,
  applicationName: 'Pink Ice Cream',
  keywords: [
    'Pink Ice Cream',
    'bulk ice cream supplier India',
    'HORECA ice cream 5L 10L tubs',
    'pure dairy ice cream manufacturer',
    'cold chain ice cream delivery',
    'retail ice cream cones and cups',
    'commercial ice cream distributor',
    'catering ice cream supplier',
  ],
  authors: [{ name: 'Pink Ice Cream' }],
  creator: 'Pink Ice Cream',
  publisher: 'Pink Ice Cream',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Pink Ice Cream',
    title: ROOT_TITLE,
    description: ROOT_DESCRIPTION,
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
    title: ROOT_TITLE,
    description: ROOT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <JsonLd data={[buildOrganizationSchema(), buildWebsiteSchema()]} />
        <EnquiryProvider>
          <Suspense fallback={null}>
            <ReviewModeHandler />
          </Suspense>
          <ScrollRevealObserver />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppDesk />
          {/* Temporary cart hide: preserving QuoteDrawer for later restore
          <QuoteDrawer />
          */}
          <ProductModal />
        </EnquiryProvider>
      </body>
    </html>
  );
}
