'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function EnquiryRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/contact#rfq-form');
  }, [router]);

  return (
    <section className="section-pad bg-cream" aria-label="Redirecting to Contact RFQ Form">
      <div className="container" style={{ textAlign: 'center', paddingBlock: '4rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>
          Redirecting to Commercial RFQ Form
        </h1>
        <p style={{ opacity: 0.75, marginBottom: '1.5rem', marginInline: 'auto' }}>
          All retail and bulk enquiries are handled directly through our unified Contact RFQ form.
        </p>
        <Link href="/contact#rfq-form" className="btn btn-primary">
          Continue to Contact Form →
        </Link>
      </div>
    </section>
  );
}
