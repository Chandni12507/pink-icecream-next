import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HorecaPdpView } from '@/components/HorecaPdpView';
import { JsonLd } from '@/components/JsonLd';
import { PRODUCT_MODAL_DATA } from '@/data/products';
import {
  buildBreadcrumbSchema,
  buildProductSchema,
  formatSeoDescription,
} from '@/lib/seo';

interface HorecaDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return Object.values(PRODUCT_MODAL_DATA)
    .filter((p) => p.horeca)
    .map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: HorecaDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCT_MODAL_DATA[id];
  if (!product || !product.horeca) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    };
  }

  const shortTitle =
    `${product.name} — Party Pack`.length <= 42
      ? `${product.name} — Party Pack`
      : product.name;
  const priceText = product.priceLabel ? ` (${product.priceLabel})` : '';
  const metaDesc = formatSeoDescription(
    `${product.name} Party Pack${priceText} by Pink Ice Cream (Baba Food Products). ${product.desc}`,
    158
  );

  return {
    title: shortTitle,
    description: metaDesc,
    keywords: [
      product.name,
      `${product.name} party pack`,
      product.category,
      product.pack,
      'HORECA bulk ice cream Hyderabad',
      'Pink Ice Cream',
    ],
    alternates: {
      canonical: `/horeca/${id}`,
    },
    openGraph: {
      type: 'website',
      title: `${shortTitle} | Pink Ice Cream`,
      description: metaDesc,
      url: `/horeca/${id}`,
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

export default async function HorecaDetailPage({ params }: HorecaDetailPageProps) {
  const { id } = await params;
  const product = PRODUCT_MODAL_DATA[id];

  if (!product || !product.horeca) {
    notFound();
  }

  const schemas = [
    buildProductSchema(product),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'For Business', path: '/horeca' },
      { name: product.name, path: `/horeca/${product.id}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <HorecaPdpView product={product} variant="page" />
    </>
  );
}
