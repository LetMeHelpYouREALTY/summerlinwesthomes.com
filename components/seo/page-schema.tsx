import { BUSINESS } from '@/lib/business';
import { imageMeta, imageSrc } from '@/lib/images';
import { getRouteSeo } from '@/lib/route-seo';
import { getSiteUrl } from '@/lib/site-url';

type PageSchemaProps = {
  path: string;
};

/**
 * Server-rendered per-page JSON-LD @graph supporting SEO, GEO, and AEO.
 * Every route emits a single, non-duplicate WebPage + ImageObject + Speakable +
 * BreadcrumbList + FAQPage (+ optional Service / HowTo / ItemList) graph
 * referencing the verified GBP entity at https://share.google/jIqAhiIrDOHXMN53Q.
 */
export default function PageSchema({ path }: PageSchemaProps) {
  const siteUrl = getSiteUrl();
  const seo = getRouteSeo(path);
  const canonicalUrl = path === '/' ? siteUrl : `${siteUrl}${path}`;
  const heroMeta = imageMeta(seo.heroImageId);
  const heroUrl = `${siteUrl}${imageSrc(seo.heroImageId)}`;

  const breadcrumbItems =
    path === '/'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: seo.breadcrumbLabel,
            item: siteUrl,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Summerlin West Homes',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: seo.breadcrumbLabel,
            item: canonicalUrl,
          },
        ];

  const nodes: Record<string, unknown>[] = [
    {
      '@type': seo.schemaType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-US',
      isPartOf: { '@id': `${siteUrl}/#website` },
      about: { '@id': `${siteUrl}/#organization` },
      author: { '@id': `${siteUrl}/#agent` },
      publisher: { '@id': `${siteUrl}/#organization` },
      primaryImageOfPage: { '@id': `${canonicalUrl}#primaryimage` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      mentions: [
        {
          '@type': 'Thing',
          name: BUSINESS.gbpTitle,
          sameAs: [BUSINESS.gbpShareUrl, BUSINESS.mapsUri, BUSINESS.kgUrl],
        },
        ...seo.geoFocus.map((place) => ({
          '@type': 'Place',
          name: place,
        })),
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
    {
      '@type': 'ImageObject',
      '@id': `${canonicalUrl}#primaryimage`,
      url: heroUrl,
      contentUrl: heroUrl,
      width: heroMeta.width,
      height: heroMeta.height,
      caption: heroMeta.alt,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      url: canonicalUrl,
      isPartOf: { '@id': `${canonicalUrl}#webpage` },
      about: { '@id': `${siteUrl}/#organization` },
      mainEntity: seo.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  if (seo.serviceName && seo.serviceDescription) {
    nodes.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: seo.serviceName,
      description: seo.serviceDescription,
      url: canonicalUrl,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: seo.geoFocus.map((name) => ({ '@type': 'Place', name })),
      sameAs: BUSINESS.gbpShareUrl,
    });
  }

  if (seo.howToName && seo.howToSteps?.length) {
    nodes.push({
      '@type': 'HowTo',
      '@id': `${canonicalUrl}#howto`,
      name: seo.howToName,
      description: seo.description,
      step: seo.howToSteps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }

  if (seo.itemListName && seo.itemListEntries?.length) {
    nodes.push({
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#itemlist`,
      name: seo.itemListName,
      numberOfItems: seo.itemListEntries.length,
      itemListElement: seo.itemListEntries.map((entry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: entry,
      })),
    });
  }

  const graph = {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
      }}
    />
  );
}
