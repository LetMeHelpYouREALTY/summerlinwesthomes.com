import type { SiteImageId } from '@/lib/images';

/**
 * Single source of truth for Google Business Profile NAP, entity links,
 * services, communities, and verified updates.
 * Verified against live Google Business Profile:
 * https://share.google/jIqAhiIrDOHXMN53Q (kgmid /g/11kj8fn6_b, CID 14664415685960018187,
 * Place ID ChIJO3KBufO_yIARCylQ-F54gss).
 * Visible NAP, JSON-LD, AEO blocks, and CTAs must stay character-consistent with this file.
 */
export const BUSINESS = {
  gbpName: 'Summerlin Real Estate',
  gbpTitle: 'Summerlin Real Estate | Homes by Dr. Jan Duffy',
  shortName: 'Summerlin West Homes',
  primaryCategory: 'Real estate agent',
  agentName: 'Dr. Jan Duffy',
  agentCredentials: 'REALTOR®',
  brokerage: 'Berkshire Hathaway HomeServices Nevada Properties',
  license: 'S.0197614.LLC',
  description:
    'Summerlin Real Estate | Homes by Dr. Jan Duffy serves buyers, sellers, and investors across Summerlin, Las Vegas, Henderson, and Clark County. Services include luxury residential home sales, buyer representation, new construction sales, 55+ active adult community sales, investment property consulting, divorce and probate real estate, and relocation services. Specializing in The Ridges, Summerlin West, Red Rock Country Club, Sun City, and Del Webb communities.',
  streetAddress: '10777 W Twain Ave #333',
  addressLocality: 'Las Vegas',
  addressRegion: 'NV',
  postalCode: '89135',
  addressCountry: 'US',
  phoneDisplay: '(702) 842-0410',
  phoneTel: '+17028420410',
  website: 'https://www.summerlinwesthomes.com',
  gbpShareUrl: 'https://share.google/jIqAhiIrDOHXMN53Q',
  kgmid: '/g/11kj8fn6_b',
  kgUrl: 'https://www.google.com/search?kgmid=/g/11kj8fn6_b',
  placeId: 'ChIJO3KBufO_yIARCylQ-F54gss',
  mapsUri: 'https://maps.google.com/maps?cid=14664415685960018187',
  mapsCid: '14664415685960018187',
  newReviewUri:
    'https://search.google.com/local/writereview?placeid=ChIJO3KBufO_yIARCylQ-F54gss',
  reviewsUri:
    'https://search.google.com/local/reviews?placeid=ChIJO3KBufO_yIARCylQ-F54gss',
  latitude: 36.1234609,
  longitude: -115.3267013,
  geoRegion: 'US-NV',
  geoPlacename: 'Summerlin West, Las Vegas, Nevada',
  priceRange: '$$$',
  calendlyUrl: 'https://calendly.com/drjanduffy/showing',
  gbpAppointmentUrl:
    'https://calendly.com/drjanduffy/buyer-consultation-30-min',
  realScoutAgentId: 'QWdlbnQtMjI1MDUw',
  realScoutSharedSearchUrl:
    'https://drjanduffy.realscout.com/homesearch/shared-searches/U2hhcmVhYmxlU2VhcmNoTGluay05NTMy',
  realScoutMapSearchUrl:
    'https://drjanduffy.realscout.com/homesearch/map?geo_type=neighborhood&geo_id=7408&for_sale=1&for_rent=0',
  realScoutOnboardingUrl: 'https://drjanduffy.realscout.com/onboarding',
  realScoutHomeValueUrl: 'https://drjanduffy.realscout.com/whats-my-home-worth',
  hoursLabel: 'Daily 8:00 AM–8:00 PM',
  hours: [
    { day: 'Sunday', opens: '08:00', closes: '20:00' },
    { day: 'Monday', opens: '08:00', closes: '20:00' },
    { day: 'Tuesday', opens: '08:00', closes: '20:00' },
    { day: 'Wednesday', opens: '08:00', closes: '20:00' },
    { day: 'Thursday', opens: '08:00', closes: '20:00' },
    { day: 'Friday', opens: '08:00', closes: '20:00' },
    { day: 'Saturday', opens: '08:00', closes: '20:00' },
  ],
  serviceZipCodes: ['89134', '89135', '89138', '89144', '89166'],
  serviceAreas: [
    'Summerlin West',
    'The Ridges',
    'Red Rock Country Club',
    'Sun City Summerlin',
    'Del Webb',
    'Summerlin',
    'Las Vegas',
    'Henderson',
    'Clark County',
  ],
} as const;

export type BusinessDayHours = (typeof BUSINESS.hours)[number];

export type GbpService = {
  id: string;
  name: string;
  shortDescription: string;
  href: string;
  ctaLabel: string;
  imageId: SiteImageId;
};

/** All 7 core services verified on https://share.google/jIqAhiIrDOHXMN53Q */
export const GBP_SERVICES: readonly GbpService[] = [
  {
    id: 'luxury-residential',
    name: 'Luxury Residential Home Sales',
    shortDescription:
      'Bespoke listing strategy, architectural photography, and village-level pricing across The Ridges, Red Rock Country Club, and Summerlin West.',
    href: '/sell-your-home',
    ctaLabel: 'Explore seller representation',
    imageId: 'service-luxury-selling',
  },
  {
    id: 'buyer-representation',
    name: 'Buyer Representation',
    shortDescription:
      'Private showings, off-market alerts, and street-by-street comparable analysis from initial search to closing table.',
    href: '/buying-guide',
    ctaLabel: 'Read buyer guide',
    imageId: 'service-luxury-buying',
  },
  {
    id: 'new-construction',
    name: 'New Construction Sales',
    shortDescription:
      'Independent buyer representation across Summerlin West builders in Stonebridge, Grand Park, Red Point, and Kestrel Commons.',
    href: '/villages',
    ctaLabel: 'Compare villages & builders',
    imageId: 'service-new-construction',
  },
  {
    id: 'active-adult-55-plus',
    name: '55+ Active Adult Community Sales',
    shortDescription:
      'Dedicated advisory for single-story resort living in Sun City Summerlin and Del Webb communities across west Las Vegas.',
    href: '/properties/search',
    ctaLabel: 'Search single-story homes',
    imageId: 'village-sun-city-del-webb',
  },
  {
    id: 'investment-consulting',
    name: 'Investment Property Consulting',
    shortDescription:
      'Data-driven acquisition analysis evaluating HOA rules, rental demand, and long-term appreciation across Summerlin and Henderson.',
    href: '/market-data',
    ctaLabel: 'Review market data',
    imageId: 'service-investment-advisory',
  },
  {
    id: 'divorce-probate',
    name: 'Divorce & Probate Real Estate',
    shortDescription:
      'Discreet, neutral valuation, court-ready timelines, and coordinated property sales handled with clarity and precision.',
    href: '/home-valuation',
    ctaLabel: 'Request private valuation',
    imageId: 'service-private-client-office',
  },
  {
    id: 'relocation-services',
    name: 'Relocation Services',
    shortDescription:
      'End-to-end west Las Vegas orientation covering commute corridors, school zoning research, HOA structures, and virtual tours.',
    href: '/summerlin-west-schools-commute-amenities',
    ctaLabel: 'Plan your relocation',
    imageId: 'service-relocation-valley',
  },
] as const;

export type GbpUpdate = {
  id: string;
  badge: string;
  title: string;
  summary: string;
  actionLabel: string;
  actionHref: string;
  external: boolean;
  imageId: SiteImageId;
};

/** Verified live highlights from Google Business Profile updates */
export const GBP_UPDATES: readonly GbpUpdate[] = [
  {
    id: 'gbp-live-map',
    badge: 'Live MLS Map · 89134–89144',
    title: 'Explore Active Summerlin Listings on One Map',
    summary:
      'Filter active homes across ZIP codes 89134, 89135, 89138, and 89144 by price, square footage, and village proximity to Red Rock Canyon.',
    actionLabel: 'Open live Summerlin map',
    actionHref: BUSINESS.realScoutMapSearchUrl,
    external: true,
    imageId: 'market-luxury-sunset',
  },
  {
    id: 'gbp-relocation-alerts',
    badge: 'Relocation & Private Alerts',
    title: 'Custom Listing Alerts Before Weekend Tours',
    summary:
      'Relocating to Summerlin West, The Ridges, or Red Rock Country Club? Set up custom RealScout alerts so matching homes arrive the hour they list.',
    actionLabel: 'Set up custom alerts',
    actionHref: BUSINESS.realScoutOnboardingUrl,
    external: true,
    imageId: 'service-relocation-valley',
  },
  {
    id: 'gbp-home-valuation',
    badge: 'Seller Advisory · 89135',
    title: 'Street-Level Pricing & Pre-Listing Walkthrough',
    summary:
      'Combine an instant Summerlin equity baseline with a room-by-room walkthrough from Dr. Jan Duffy before deciding your launch price.',
    actionLabel: 'Check your home value',
    actionHref: '/home-valuation',
    external: false,
    imageId: 'service-luxury-selling',
  },
] as const;

export const GBP_PRODUCTS = [
  'Real Estate Flyers Pro',
  'ePropertyWatch',
  'Dream Home Collection App',
  'Percy AI App',
  'SentriGuard Lockbox: Home Security for Homesellers',
  'Las Vegas REALTORS MLS',
  'MLS-Touch Mobile MLS App',
] as const;

export function formattedAddress(separator = ', '): string {
  return [
    BUSINESS.streetAddress,
    `${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}`,
  ].join(separator);
}

export function telHref(): string {
  return `tel:${BUSINESS.phoneTel}`;
}

export function officeDestination(): string {
  return `${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}`;
}

export function directionsHref(origin?: string): string {
  const destination = encodeURIComponent(officeDestination());
  const originParam = origin
    ? `&origin=${encodeURIComponent(origin)}`
    : '';
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}${originParam}`;
}

export function mapsPlaceHref(): string {
  return `https://www.google.com/maps/place/?q=place_id:${BUSINESS.placeId}`;
}

export function mapsEmbedSrc(): string {
  return `https://www.google.com/maps?cid=${BUSINESS.mapsCid}&output=embed`;
}

export function mapsDirectionsEmbedSrc(origin: string): string {
  return `https://maps.google.com/maps?saddr=${encodeURIComponent(origin)}&daddr=${encodeURIComponent(officeDestination())}&output=embed`;
}

export function gbpProfileHref(): string {
  return BUSINESS.gbpShareUrl;
}
