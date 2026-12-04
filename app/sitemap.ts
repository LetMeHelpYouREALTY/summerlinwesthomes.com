import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  // No lastmod on unchanged routes: these pages have no stored content-change
  // date, and a build-time stamp would tell Google every URL changed on each deploy.
  // /amenities is the exception. Search Console last crawled it on 2026-05-07 and
  // left it out of the index. The page was rewritten on 2026-12-04.
  return [
    { url: baseUrl },
    { url: `${baseUrl}/about` },
    { url: `${baseUrl}/amenities`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/buying-guide` },
    { url: `${baseUrl}/find-our-office`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/summerlin-in-3d`, lastModified: '2026-12-04' },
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
