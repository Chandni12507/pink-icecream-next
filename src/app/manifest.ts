import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pink Ice Cream — Pure Dairy & Bulk Supply',
    short_name: 'Pink Ice Cream',
    description:
      'Pure dairy retail ice cream and commercial 600,000L/month bulk HORECA supply with -18°C cold-chain distribution across India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF4F5',
    theme_color: '#E83F78',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
