import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HorecaPdpView } from '@/components/HorecaPdpView';
import { PRODUCT_MODAL_DATA } from '@/data/products';

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return Object.keys(PRODUCT_MODAL_DATA).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCT_MODAL_DATA[id];
  if (!product) {
    return { title: 'Product Not Found — Pink Ice Cream' };
  }
  return {
    title: `${product.name} (${product.category}) — Pink Ice Cream`,
    description: product.desc,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = PRODUCT_MODAL_DATA[id];

  if (!product) {
    notFound();
  }

  if (product.horeca) {
    return <HorecaPdpView product={product} variant="page" />;
  }

  return (
    <section className="section-pad bg-cream">
      <div className="container">
        <div className="mb-3">
          <Link href="/products" className="btn btn-outline btn-sm">
            ← Back to Retail Range
          </Link>
        </div>
        <div className="split" style={{ alignItems: 'center' }}>
          <div className="split-img-wrap">
            <img
              src={product.img}
              alt={product.name}
              width={600}
              height={500}
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="section-label">
              {product.category} · {product.pack}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '1rem' }}>
              {product.name}
            </h1>
            <p className="mb-3">{product.desc}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href={`/products?view=${product.id}`} className="btn btn-primary">
                Add to Enquiry Cart
              </Link>
              <Link href="/contact#rfq-form" className="btn btn-outline">
                Request Bulk Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
