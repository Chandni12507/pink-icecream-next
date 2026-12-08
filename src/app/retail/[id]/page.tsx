import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PRODUCT_MODAL_DATA } from '@/data/products';
import {
  buildBreadcrumbSchema,
  buildProductSchema,
  formatSeoDescription,
} from '@/lib/seo';

interface RetailDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return Object.values(PRODUCT_MODAL_DATA)
    .filter((p) => !p.horeca)
    .map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: RetailDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCT_MODAL_DATA[id];
  if (!product || product.horeca) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    };
  }
  const shortTitle =
    `${product.name} — Retail Ice Cream`.length <= 42
      ? `${product.name} — Retail Ice Cream`
      : product.name;
  const priceText = product.priceLabel ? ` (${product.priceLabel})` : '';
  const metaDesc = formatSeoDescription(
    `${product.name}${priceText} · ${product.pack} by Pink Ice Cream (Baba Food Products). ${product.desc}`,
    158
  );

  return {
    title: shortTitle,
    description: metaDesc,
    keywords: [
      product.name,
      `${product.name} ice cream`,
      product.category,
      product.pack,
      'pure dairy retail ice cream',
      'Pink Ice Cream Hyderabad',
    ],
    alternates: {
      canonical: `/retail/${id}`,
    },
    openGraph: {
      type: 'website',
      title: `${shortTitle} | Pink Ice Cream`,
      description: metaDesc,
      url: `/retail/${id}`,
      images: [
        {
          url: product.img,
          width: 800,
          height: 600,
          alt: `${product.name} — ${product.pack}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${shortTitle} | Pink Ice Cream`,
      description: metaDesc,
      images: [product.img],
    },
  };
}

export default async function RetailDetailPage({ params }: RetailDetailPageProps) {
  const { id } = await params;
  const product = PRODUCT_MODAL_DATA[id];

  if (!product || product.horeca) {
    notFound();
  }

  const schemas = [
    buildProductSchema(product),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Locate Us', path: '/retail' },
      { name: product.name, path: `/retail/${product.id}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <section className="section-pad bg-cream">
        <div className="container">
          <div className="mb-3">
            <Link href="/retail" className="btn btn-outline btn-sm">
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
                {product.priceLabel ? ` · ${product.priceLabel}` : ''}
              </span>
              <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '1rem' }}>
                {product.name}
              </h1>
              <p className="mb-3">{product.desc}</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {/* Temporary cart hide: preserving older Add to Enquiry Cart link
                <Link href={`/retail?view=${product.id}`} className="btn btn-primary">
                  Add to Enquiry Cart
                </Link>
                */}
                <Link
                  href={`/contact?channel=retail&product=${encodeURIComponent(
                    `${product.name}${product.priceLabel ? ` (${product.priceLabel})` : ''}`
                  )}#rfq-form`}
                  className="btn btn-primary"
                >
                  Enquire Now →
                </Link>
                <Link href="/retail" className="btn btn-outline">
                  Browse All Cups, Sticks &amp; Cones
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
