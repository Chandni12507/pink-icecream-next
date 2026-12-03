import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Redirecting to Quote Form',
  description: 'All retail and bulk ice cream enquiries are routed through our unified contact form.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function EnquiryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
