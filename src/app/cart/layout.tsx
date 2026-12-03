import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Commercial Quote List',
  description:
    'Review your selected retail and bulk HORECA ice cream items before submitting your enquiry.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function CartLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
