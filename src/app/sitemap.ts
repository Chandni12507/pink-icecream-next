import type { MetadataRoute } from 'next';
import { PRODUCT_MODAL_DATA } from '@/data/products';
import { absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: absoluteUrl('/retail'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/horeca'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    /* Temporarily hidden Capacity & Logistics route
    {
      url: absoluteUrl('/capacity'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    */
    {
      url: absoluteUrl('/about'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/contact'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = Object.values(PRODUCT_MODAL_DATA).map(
    (product) => ({
      url: absoluteUrl(product.horeca ? `/horeca/${product.id}` : `/retail/${product.id}`),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })
  );

  return [...coreRoutes, ...productRoutes];
}
