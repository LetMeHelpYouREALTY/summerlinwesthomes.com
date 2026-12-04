import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  // No lastmod on unchanged routes: a build-time stamp would tell Google every
  // URL changed on each deploy. Dates below are real content changes on 2026-12-04.
  // /amenities was last crawled on 2026-05-07 and left out of the index.
  return [
    { url: baseUrl, lastModified: '2026-12-04' },
    { url: `${baseUrl}/about`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/amenities`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/buying-guide`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/find-our-office`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/summerlin-in-3d`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/home-valuation` },
    { url: `${baseUrl}/listings`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/market-data`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/mortgage-calculator`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/properties/search` },
    { url: `${baseUrl}/schools` },
    { url: `${baseUrl}/sell-your-home`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/summerlin-west-market-snapshot`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/summerlin-west-schools-commute-amenities`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/summerlin-west-villages-comparison`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/transportation`, lastModified: '2026-12-04' },
    { url: `${baseUrl}/villages`, lastModified: '2026-12-04' },
  ];
}
