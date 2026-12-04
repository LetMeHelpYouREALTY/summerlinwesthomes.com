import type { Metadata } from 'next';
import { BUSINESS } from '@/lib/business';
import { imageMeta, imageSrc } from '@/lib/images';
import { getRouteSeo } from '@/lib/route-seo';

/**
 * Per-route SEO + GEO + OpenGraph + Twitter metadata generator.
 * Anchors every route to the verified Google Business Profile entity
 * (https://share.google/jIqAhiIrDOHXMN53Q) and unique page-matched imagery.
 */
export function segmentMetadata(
  path: string,
  segmentTitle?: string,
  description?: string,
): Metadata {
  const seo = getRouteSeo(path);
  const resolvedTitle = segmentTitle ?? seo.title;
  const resolvedDescription = description ?? seo.description;
  const heroMeta = imageMeta(seo.heroImageId);
  const heroUrl = imageSrc(seo.heroImageId);

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    keywords: seo.keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: path,
      siteName: BUSINESS.gbpTitle,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: heroUrl,
          width: heroMeta.width,
          height: heroMeta.height,
          alt: heroMeta.alt,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: resolvedDescription,
      images: [
        {
          url: heroUrl,
          alt: heroMeta.alt,
        },
      ],
    },
    other: {
      'geo.region': BUSINESS.geoRegion,
      'geo.placename': BUSINESS.geoPlacename,
      'geo.position': `${BUSINESS.latitude};${BUSINESS.longitude}`,
      ICBM: `${BUSINESS.latitude}, ${BUSINESS.longitude}`,
      'business:contact_data:street_address': BUSINESS.streetAddress,
      'business:contact_data:locality': BUSINESS.addressLocality,
      'business:contact_data:region': BUSINESS.addressRegion,
      'business:contact_data:postal_code': BUSINESS.postalCode,
      'business:contact_data:country_name': 'United States',
      'business:contact_data:phone_number': BUSINESS.phoneDisplay,
    },
  };
}
