import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [380, 640, 828, 1080, 1280, 1600, 1920, 2560],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  serverExternalPackages: ['pg', 'bcryptjs', 'nodemailer', 'sharp'],
  experimental: { serverActions: { bodySizeLimit: '4.5mb' } },
  outputFileTracingIncludes: { '/api/setup': ['./db/seed.sql'] },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    // Keep links from the old WordPress site working
    const map: [string, string][] = [
      ['/contact-us', '/contact'],
      ['/yarn-partners', '/partners'],
      ['/theory-of-change', '/about#theory-of-change'],
      ['/amplifying-climate-voices', '/projects/amplifying-climate-voices'],
      ['/seeds-of-change', '/projects/seeds-of-change'],
      ['/food-without-harm', '/projects/food-without-harm'],
      ['/nigerias-path-to-food-sovereignty-lies-in-agroecology-and-family-farms', '/blog/nigerias-path-to-food-sovereignty-lies-in-agroecology-and-family-farms'],
      ['/opinion-agroecology-is-the-missing-link-in-biodiversity-protection', '/blog/agroecology-is-the-missing-link-in-biodiversity-protection'],
      ['/open-letter-to-the-nigerian-government-reevaluate-and-revoke-the-mou-on-factory-and-industrial-meat-production', '/blog/open-letter-revoke-the-mou-on-factory-meat-production'],
      ['/wp-admin', '/admin'],
      ['/wp-login.php', '/admin/login'],
    ];
    return [
      ...map.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: '/category/:path*', destination: '/blog', permanent: true },
      { source: '/projects/page/:n', destination: '/projects', permanent: true },
    ];
  },
};

export default config;
