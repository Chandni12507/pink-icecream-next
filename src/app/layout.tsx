import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ProductModal } from '@/components/ProductModal';
import { QuoteDrawer } from '@/components/QuoteDrawer';
import { ReviewModeHandler } from '@/components/ReviewModeHandler';
import { ScrollRevealObserver } from '@/components/ScrollRevealObserver';
import { WhatsAppDesk } from '@/components/WhatsAppDesk';
import { EnquiryProvider } from '@/context/EnquiryContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pink Ice Cream — Commercial Ice Cream Supplier & Cold-Chain Logistics',
  description:
    'Industrial scale ice cream manufacturing and refrigerated fleet distribution across India. 600,000L monthly capacity for distributors, hotels, cafes, and retail chains.',
  openGraph: {
    title: 'Pink Ice Cream — Commercial Ice Cream Supplier & Cold-Chain Logistics',
    description:
      'Industrial scale ice cream manufacturing and refrigerated fleet distribution across India. 600,000L monthly capacity for distributors, hotels, cafes, and retail chains.',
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
        <EnquiryProvider>
          <Suspense fallback={null}>
            <ReviewModeHandler />
          </Suspense>
          <ScrollRevealObserver />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppDesk />
          <QuoteDrawer />
          <ProductModal />
        </EnquiryProvider>
      </body>
    </html>
  );
}
