import { BUSINESS, GBP_SERVICES, formattedAddress } from '@/lib/business';
import { getSiteUrl } from '@/lib/site-url';
import { imageSrc } from '@/lib/images';

/**
 * Sitewide SSR Entity Graph (JSON-LD @graph) anchored directly to
 * https://share.google/jIqAhiIrDOHXMN53Q (kgmid /g/11kj8fn6_b,
 * CID 14664415685960018187, Place ID ChIJO3KBufO_yIARCylQ-F54gss).
 * Note: AggregateRating is intentionally omitted because the live GBP
 * currently shows 0 reviews; never fabricate rating schemas.
 */
export default function LocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['RealEstateAgent', 'LocalBusiness'],
        '@id': `${siteUrl}/#organization`,
        name: BUSINESS.gbpTitle,
        alternateName: [
          BUSINESS.gbpName,
          BUSINESS.shortName,
          BUSINESS.agentName,
        ],
        description: BUSINESS.description,
        url: siteUrl,
        telephone: BUSINESS.phoneDisplay,
        image: [
          `${siteUrl}${imageSrc('luxury-hero-estate')}`,
          `${siteUrl}${imageSrc('h3-twain-office')}`,
          `${siteUrl}/images/portrait-dr-jan-duffy.jpg`,
        ],
        logo: `${siteUrl}${imageSrc('og-default')}`,
        identifier: [
          {
            '@type': 'PropertyValue',
            name: 'Google Business Profile Share URL',
            value: BUSINESS.gbpShareUrl,
          },
          {
            '@type': 'PropertyValue',
            name: 'Google Place ID',
            value: BUSINESS.placeId,
          },
          {
            '@type': 'PropertyValue',
            name: 'Google Maps CID',
            value: BUSINESS.mapsCid,
          },
          {
            '@type': 'PropertyValue',
            name: 'Google Knowledge Graph ID',
            value: BUSINESS.kgmid,
          },
          {
            '@type': 'PropertyValue',
            name: 'Nevada Real Estate License',
            value: BUSINESS.license,
          },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.streetAddress,
          addressLocality: BUSINESS.addressLocality,
          addressRegion: BUSINESS.addressRegion,
          postalCode: BUSINESS.postalCode,
          addressCountry: BUSINESS.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS.latitude,
          longitude: BUSINESS.longitude,
        },
        hasMap: BUSINESS.mapsUri,
        openingHoursSpecification: BUSINESS.hours.map((period) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: period.day,
          opens: period.opens,
          closes: period.closes,
        })),
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: BUSINESS.phoneTel,
            contactType: 'customer service',
            areaServed: 'US-NV',
            availableLanguage: ['English'],
            hoursAvailable: BUSINESS.hours.map((period) => ({
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: period.day,
              opens: period.opens,
              closes: period.closes,
            })),
          },
        ],
        areaServed: [
          { '@type': 'Place', name: 'Summerlin West, Las Vegas, NV' },
          { '@type': 'Place', name: 'The Ridges, Summerlin, NV' },
          { '@type': 'Place', name: 'Red Rock Country Club, Las Vegas, NV' },
          { '@type': 'Place', name: 'Sun City Summerlin, Las Vegas, NV' },
          { '@type': 'Place', name: 'Del Webb, Las Vegas, NV' },
          { '@type': 'Place', name: 'Summerlin, Las Vegas, NV' },
          { '@type': 'City', name: 'Las Vegas' },
          { '@type': 'City', name: 'Henderson' },
          { '@type': 'AdministrativeArea', name: 'Clark County, Nevada' },
          ...BUSINESS.serviceZipCodes.map((postalCode) => ({
            '@type': 'PostalAddress',
            postalCode,
            addressLocality: 'Las Vegas',
            addressRegion: 'NV',
            addressCountry: 'US',
          })),
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Summerlin Real Estate Services',
          itemListElement: GBP_SERVICES.map((service, index) => ({
            '@type': 'Offer',
            position: index + 1,
            itemOffered: {
              '@type': 'Service',
              '@id': `${siteUrl}${service.href}#service-${service.id}`,
              name: service.name,
              description: service.shortDescription,
              url: `${siteUrl}${service.href}`,
              provider: { '@id': `${siteUrl}/#organization` },
              areaServed: 'Summerlin, Las Vegas, Henderson, Clark County, NV',
            },
          })),
        },
        knowsAbout: [
          'Luxury residential home sales in Summerlin West',
          'The Ridges custom estates',
          'Red Rock Country Club golf estates',
          'Summerlin West new construction sales',
          '55+ active adult communities Sun City and Del Webb',
          'Las Vegas investment property consulting',
          'Divorce and probate real estate in Clark County',
          'Las Vegas and Summerlin relocation services',
        ],
        parentOrganization: {
          '@type': 'RealEstateAgent',
          name: BUSINESS.brokerage,
        },
        founder: { '@id': `${siteUrl}/#agent` },
        employee: { '@id': `${siteUrl}/#agent` },
        priceRange: BUSINESS.priceRange,
        currenciesAccepted: 'USD',
        sameAs: [
          BUSINESS.gbpShareUrl,
          BUSINESS.mapsUri,
          BUSINESS.reviewsUri,
          BUSINESS.kgUrl,
          BUSINESS.realScoutMapSearchUrl,
        ],
        potentialAction: [
          {
            '@type': 'ReserveAction',
            name: 'Book a 30-Minute Consultation with Dr. Jan Duffy',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: BUSINESS.gbpAppointmentUrl,
              actionPlatform: [
                'http://schema.org/DesktopWebPlatform',
                'http://schema.org/MobileWebPlatform',
              ],
            },
          },
        ],
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#agent`,
        name: BUSINESS.agentName,
        jobTitle: `${BUSINESS.agentCredentials} · Luxury Real Estate Specialist`,
        description:
          'Dr. Jan Duffy is a Nevada licensed REALTOR® (S.0197614.LLC) with Berkshire Hathaway HomeServices Nevada Properties serving Summerlin West, The Ridges, Red Rock Country Club, Sun City, Del Webb, Las Vegas, and Henderson.',
        image: `${siteUrl}/images/portrait-dr-jan-duffy.jpg`,
        url: `${siteUrl}/about`,
        telephone: BUSINESS.phoneDisplay,
        identifier: BUSINESS.license,
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Real Estate License',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Nevada Real Estate Division',
          },
          identifier: BUSINESS.license,
        },
        worksFor: { '@id': `${siteUrl}/#organization` },
        sameAs: [BUSINESS.gbpShareUrl, BUSINESS.mapsUri, BUSINESS.kgUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: BUSINESS.gbpTitle,
        alternateName: BUSINESS.gbpName,
        description: BUSINESS.description,
        inLanguage: 'en-US',
        publisher: { '@id': `${siteUrl}/#organization` },
        about: { '@id': `${siteUrl}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${siteUrl}/properties/search?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
        }}
      />
      <span className="sr-only">
        {BUSINESS.gbpTitle} ({BUSINESS.gbpShareUrl}), {formattedAddress()},{' '}
        {BUSINESS.phoneDisplay}, {BUSINESS.hoursLabel}
      </span>
    </>
  );
}
