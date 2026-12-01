import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  // No lastmod: these pages have no stored content-change date, and build-time
  // (or made-up "days ago") dates would tell Google every URL changed on each deploy.
  // Only routes that have a matching app/.../page.tsx (no sitemap-only placeholders).
  return [
    { url: baseUrl },
    { url: `${baseUrl}/about` },
    { url: `${baseUrl}/amenities` },
    { url: `${baseUrl}/buying-guide` },
    { url: `${baseUrl}/home-valuation` },
    { url: `${baseUrl}/listings` },
    { url: `${baseUrl}/market-data` },
    { url: `${baseUrl}/mortgage-calculator` },
    { url: `${baseUrl}/properties/search` },
    { url: `${baseUrl}/schools` },
    { url: `${baseUrl}/sell-your-home` },
    { url: `${baseUrl}/summerlin-west-market-snapshot` },
    { url: `${baseUrl}/summerlin-west-schools-commute-amenities` },
    { url: `${baseUrl}/summerlin-west-villages-comparison` },
    { url: `${baseUrl}/transportation` },
    { url: `${baseUrl}/villages` },
  ];
}
