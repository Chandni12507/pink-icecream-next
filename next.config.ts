import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  serverExternalPackages: ['nodemailer'],
  allowedDevOrigins: [
    '**.run.app',
    '**.asia-east1.run.app',
    '**.cloudworkstations.dev',
    '**.googleusercontent.com',
    '**.google.com',
    'aistudio.google.com',
    'localhost',
    '127.0.0.1',
  ],
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: false },
      { source: '/products.html', destination: '/retail', permanent: false },
      { source: '/capacity.html', destination: '/capacity', permanent: false },
      { source: '/about.html', destination: '/about', permanent: false },
      { source: '/contact.html', destination: '/contact', permanent: false },
      { source: '/cart.html', destination: '/cart', permanent: false },
      { source: '/enquiry.html', destination: '/enquiry', permanent: false },
      { source: '/thank-you.html', destination: '/thank-you', permanent: false },
    ];
  },
};

export default nextConfig;
