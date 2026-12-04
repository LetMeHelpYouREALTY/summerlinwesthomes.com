import type { NextConfig } from 'next';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  /** Avoid tracing from a parent-directory lockfile (breaks `vercel build` lambdas on some setups). */
  outputFileTracingRoot: __dirname,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imagedelivery.net',
      },
      {
        protocol: 'https',
        hostname: 'images.cloudflare.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "img-src 'self' data: blob: https: http:",
              "media-src 'self' https:",
            ].join('; '),
          },
        ],
      },
      {
        // Google crawled this manifest as a page and left it out of the index.
        // Keep it available for browsers, and tell Google it is not a web page.
        source: '/site.webmanifest',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex',
          },
        ],
      },
    ];
  },
  async redirects() {
    // www.summerlinwesthomes.com is the production host. The *.vercel.app
    // alias also serves production, so send it permanently to www. The apex
    // domain already redirects at Vercel's edge and never reaches this app.
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'summerlinwesthomes-com.vercel.app',
          },
        ],
        destination: 'https://www.summerlinwesthomes.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
