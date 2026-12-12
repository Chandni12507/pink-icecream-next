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
  'Pink Ice Cream (Baba Food Products, Hyderabad) supplies pure dairy cups, sticks, cones & HORECA party packs with -18°C cold-chain delivery across India.';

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
  category: 'Food & Beverage',
  keywords: [
    'Pink Ice Cream',
    'Pink Ice Cream Hyderabad',
    'Baba Food Products',
    'Baba Food Products Hyderabad',
    'ice cream manufacturer Hyderabad Telangana',
    'pure dairy ice cream supplier India',
    'HORECA ice cream party packs',
    'bulk ice cream supplier Hyderabad',
    'wedding catering ice cream Hyderabad Secunderabad',
    'wholesale ice cream Warangal Karimnagar Nizamabad Khammam',
    'ice cream distributor Nalgonda Mahabubnagar Medchal Sangareddy',
    'bulk ice cream Vijayawada Guntur Visakhapatnam Kurnool Tirupati',
    'cold chain ice cream delivery',
    'retail ice cream cups sticks cones',
    'commercial ice cream distributor',
    'kulfi family pack ice cream manufacturer',
  ],
  authors: [{ name: 'Baba Food Products — Pink Ice Cream' }],
  creator: 'Baba Food Products',
  publisher: 'Baba Food Products',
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
