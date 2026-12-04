/**
 * Image delivery: Cloudflare Images (hosted) is primary when an image ID
 * has been uploaded; git-backed files in /public/images are the fallback.
 *
 * Delivery URL (Cloudflare Images docs, hosted images):
 * https://imagedelivery.net/<ACCOUNT_HASH>/<IMAGE_ID>/<VARIANT_NAME>
 *
 * Do not orange-cloud the Vercel apex. Serve optimized media from
 * imagedelivery.net while the app stays on Vercel.
 */
import uploadedCloudflareIds from '@/lib/cloudflare-image-ids.json';

export type SiteImageId =
  | 'hero-home'
  | 'luxury-hero-estate'
  | 'hero-about'
  | 'hero-villages'
  | 'hero-listings'
  | 'hero-search'
  | 'hero-market'
  | 'hero-valuation'
  | 'hero-sell'
  | 'hero-buying'
  | 'hero-mortgage'
  | 'hero-schools'
  | 'hero-amenities'
  | 'hero-transportation'
  | 'hero-villages-comparison'
  | 'hero-schools-commute'
  | 'village-the-ridges'
  | 'village-the-paseos'
  | 'village-the-crossing'
  | 'village-red-rock-cc'
  | 'village-sun-city-del-webb'
  | 'service-luxury-buying'
  | 'service-luxury-selling'
  | 'service-new-construction'
  | 'service-relocation-valley'
  | 'service-investment-advisory'
  | 'service-private-client-office'
  | 'amenity-summit-club'
  | 'school-private-campus'
  | 'market-luxury-sunset'
  | 'red-rock-panoramic-1'
  | 'red-rock-panoramic-2'
  | 'section-red-rock'
  | 'section-golf'
  | 'section-downtown-summerlin'
  | 'section-luxury-interior'
  | 'section-new-construction'
  | 'h3-downtown-skyline'
  | 'h3-airport'
  | 'h3-pool-patio'
  | 'h3-trail'
  | 'h3-office'
  | 'h3-entry'
  | 'h3-hospital'
  | 'h3-casino'
  | 'h3-library'
  | 'h3-school'
  | 'h3-beltway'
  | 'h3-transit'
  | 'h3-charleston'
  | 'h3-buyer-keys'
  | 'h3-kitchen'
  | 'h3-village-street'
  | 'h3-closing-table'
  | 'h3-village-park'
  | 'h3-showing'
  | 'h3-staging'
  | 'h3-sold-home'
  | 'h3-cma-review'
  | 'h3-bedroom'
  | 'h3-consultation'
  | 'h3-twain-office'
  | 'h3-elementary'
  | 'og-default';

export type SiteImageMeta = {
  id: SiteImageId;
  alt: string;
  heading: string;
  localPath: string;
  width: number;
  height: number;
};

/**
 * Public Images account hash from the Cloudflare dashboard Developer Resources.
 * Safe to ship in the client bundle — it is already in every delivery URL.
 * Override with NEXT_PUBLIC_CLOUDFLARE_IMAGES_HASH if the account changes.
 */
export const CLOUDFLARE_IMAGES_ACCOUNT_HASH = 'byE6BTe9lNqo21V57n4aPQ';

/** Custom IDs written by `npm run images:upload-cf`. Empty until upload succeeds. */
export const CLOUDFLARE_IMAGE_IDS: Partial<Record<SiteImageId, string>> =
  uploadedCloudflareIds as Partial<Record<SiteImageId, string>>;

export const SITE_IMAGES: Record<SiteImageId, SiteImageMeta> = {
  'hero-home': {
    id: 'hero-home',
    heading: 'Summerlin Real Estate | Homes by Dr. Jan Duffy',
    alt: 'Luxury Summerlin West Las Vegas desert estate at golden hour with Red Rock Canyon mountains behind it',
    localPath: '/images/hero-home.jpg',
    width: 1280,
    height: 720,
  },
  'luxury-hero-estate': {
    id: 'luxury-hero-estate',
    heading: 'Summerlin West Luxury Estates Near Red Rock Canyon',
    alt: 'Cantilevered luxury desert-modern estate with infinity pool in Summerlin West Las Vegas framed by sunset Red Rock Canyon cliffs',
    localPath: '/images/luxury-hero-estate.jpg',
    width: 1408,
    height: 768,
  },
  'hero-about': {
    id: 'hero-about',
    heading: 'About Summerlin Real Estate | Homes by Dr. Jan Duffy',
    alt: 'Downtown Summerlin Las Vegas mixed-use office corridor near 10777 West Twain Avenue',
    localPath: '/images/hero-about.jpg',
    width: 1280,
    height: 720,
  },
  'hero-villages': {
    id: 'hero-villages',
    heading: 'Luxury Villages of Summerlin West Las Vegas',
    alt: 'Aerial view of a Summerlin West master-planned luxury village with desert landscaping and Red Rock Canyon views',
    localPath: '/images/hero-villages.jpg',
    width: 1280,
    height: 720,
  },
  'hero-listings': {
    id: 'hero-listings',
    heading: 'Summerlin Homes for Sale | Live MLS Real Estate Listings',
    alt: 'Modern luxury home exterior listed for sale in Summerlin West Las Vegas NV 89135',
    localPath: '/images/hero-listings.jpg',
    width: 1280,
    height: 720,
  },
  'hero-search': {
    id: 'hero-search',
    heading: 'Search Homes for Sale in Summerlin West Las Vegas',
    alt: 'Luxury indoor-outdoor kitchen and travertine patio in a Summerlin West home with Red Rock mountain light',
    localPath: '/images/hero-search.jpg',
    width: 1280,
    height: 720,
  },
  'hero-market': {
    id: 'hero-market',
    heading: 'Summerlin West Real Estate Market Data & Trends',
    alt: 'Luxury residential enclave in Summerlin West Las Vegas with desert landscaping and mountain backdrop',
    localPath: '/images/hero-market.jpg',
    width: 1280,
    height: 720,
  },
  'hero-valuation': {
    id: 'hero-valuation',
    heading: 'Summerlin West Home Valuation & Equity Advisory',
    alt: 'Custom luxury desert residence at dusk in Summerlin West Las Vegas NV 89135',
    localPath: '/images/hero-valuation.jpg',
    width: 1280,
    height: 720,
  },
  'hero-sell': {
    id: 'hero-sell',
    heading: 'Sell Your Summerlin West Luxury Home',
    alt: 'Professionally staged luxury living room in Summerlin West opening to a desert pool and mountain skyline',
    localPath: '/images/hero-sell.jpg',
    width: 1280,
    height: 720,
  },
  'hero-buying': {
    id: 'hero-buying',
    heading: 'Summerlin West Las Vegas Luxury Home Buying Guide',
    alt: 'Prospective buyer approaching a modern luxury residence in Summerlin West Las Vegas for a private showing',
    localPath: '/images/hero-buying.jpg',
    width: 1280,
    height: 720,
  },
  'hero-mortgage': {
    id: 'hero-mortgage',
    heading: 'Summerlin West Luxury Mortgage & Payment Calculator',
    alt: 'Contemporary desert luxury home facade in west Las Vegas with architectural stonework',
    localPath: '/images/hero-mortgage.jpg',
    width: 1280,
    height: 720,
  },
  'hero-schools': {
    id: 'hero-schools',
    heading: 'Schools Serving Summerlin West Las Vegas',
    alt: 'Modern school campus architecture in west Las Vegas with desert landscaping',
    localPath: '/images/hero-schools.jpg',
    width: 1280,
    height: 720,
  },
  'hero-amenities': {
    id: 'hero-amenities',
    heading: 'Golf, Dining & Recreation in Summerlin West',
    alt: 'Championship golf course fairway in Summerlin West Las Vegas framed by Red Rock Canyon',
    localPath: '/images/hero-amenities.jpg',
    width: 1280,
    height: 720,
  },
  'hero-transportation': {
    id: 'hero-transportation',
    heading: 'Commute Corridors & Airport Access from Summerlin West',
    alt: 'West Las Vegas 215 Beltway curving toward Red Rock Canyon at golden hour',
    localPath: '/images/hero-transportation.jpg',
    width: 1280,
    height: 720,
  },
  'hero-villages-comparison': {
    id: 'hero-villages-comparison',
    heading: 'Compare Summerlin West Villages Side by Side',
    alt: 'Summerlin West village streetscapes contrasting golf-course estates and newer desert-modern neighborhoods',
    localPath: '/images/hero-villages-comparison.jpg',
    width: 1280,
    height: 720,
  },
  'hero-schools-commute': {
    id: 'hero-schools-commute',
    heading: 'Summerlin West Schools, Commute & Amenities Planning Guide',
    alt: 'Landscaped desert trail and park near Red Rock Canyon connecting Summerlin West villages',
    localPath: '/images/hero-schools-commute.jpg',
    width: 1280,
    height: 720,
  },
  'village-the-ridges': {
    id: 'village-the-ridges',
    heading: 'The Ridges — Custom Guard-Gated Luxury Estates',
    alt: 'Custom guard-gated modern desert estate in The Ridges Summerlin West Las Vegas with circular motor court and Red Rock Canyon backdrop',
    localPath: '/images/village-the-ridges.jpg',
    width: 1408,
    height: 768,
  },
  'village-the-paseos': {
    id: 'village-the-paseos',
    heading: 'The Paseos — Trails, Parks & Contemporary Luxury Homes',
    alt: 'Contemporary desert-modern homes bordering a manicured walking trail and park in The Paseos Summerlin West Las Vegas',
    localPath: '/images/village-the-paseos.jpg',
    width: 1408,
    height: 768,
  },
  'village-the-crossing': {
    id: 'village-the-crossing',
    heading: 'The Crossing — Established Summerlin Residences & Parkways',
    alt: 'Refined residences along a tree-lined parkway in The Crossing Summerlin Las Vegas with Spring Mountain views',
    localPath: '/images/village-the-crossing.jpg',
    width: 1408,
    height: 768,
  },
  'village-red-rock-cc': {
    id: 'village-red-rock-cc',
    heading: 'Red Rock Country Club — Guard-Gated Golf Estates',
    alt: 'Guard-gated luxury golf course estate in Red Rock Country Club Summerlin overlooking emerald fairways and Red Rock Canyon cliffs',
    localPath: '/images/village-red-rock-cc.jpg',
    width: 1408,
    height: 768,
  },
  'village-sun-city-del-webb': {
    id: 'village-sun-city-del-webb',
    heading: 'Sun City & Del Webb — 55+ Active Adult Luxury Living',
    alt: 'Single-story luxury desert home and shaded stone courtyard in a 55+ active adult Summerlin Las Vegas community',
    localPath: '/images/village-sun-city-del-webb.jpg',
    width: 1408,
    height: 768,
  },
  'service-luxury-buying': {
    id: 'service-luxury-buying',
    heading: 'Private Buyer Representation in Summerlin West',
    alt: 'Luxury open-concept Summerlin West great room with floor-to-ceiling glass opening to a desert terrace at sunset',
    localPath: '/images/service-luxury-buying.jpg',
    width: 1408,
    height: 768,
  },
  'service-luxury-selling': {
    id: 'service-luxury-selling',
    heading: 'Luxury Listing & Seller Representation in Summerlin West',
    alt: 'Staged Summerlin West luxury residence photographed at twilight with warm interior glow, reflecting pool, and desert mountain silhouette',
    localPath: '/images/service-luxury-selling.jpg',
    width: 1408,
    height: 768,
  },
  'service-new-construction': {
    id: 'service-new-construction',
    heading: 'New Construction Representation in Summerlin West',
    alt: 'Newly constructed contemporary desert-modern luxury residences in Stonebridge and Grand Park Summerlin West Las Vegas',
    localPath: '/images/service-new-construction.jpg',
    width: 1408,
    height: 768,
  },
  'service-relocation-valley': {
    id: 'service-relocation-valley',
    heading: 'West Las Vegas & Summerlin Relocation Advisory',
    alt: 'Elevated golden-hour panorama overlooking Summerlin West luxury rooftops and fairways toward Red Rock Canyon National Conservation Area',
    localPath: '/images/service-relocation-valley.jpg',
    width: 1408,
    height: 768,
  },
  'service-investment-advisory': {
    id: 'service-investment-advisory',
    heading: 'Summerlin & Las Vegas Investment Property Consulting',
    alt: 'Contemporary travertine and architectural concrete luxury residence with desert courtyard landscaping in Summerlin Las Vegas',
    localPath: '/images/service-investment-advisory.jpg',
    width: 1408,
    height: 768,
  },
  'service-private-client-office': {
    id: 'service-private-client-office',
    heading: 'Private Client Advisory — Divorce, Probate & Consultations',
    alt: 'Private luxury real estate advisory suite in Downtown Summerlin Las Vegas with walnut conference table and desert mountain views',
    localPath: '/images/service-private-client-office.jpg',
    width: 1408,
    height: 768,
  },
  'amenity-summit-club': {
    id: 'amenity-summit-club',
    heading: 'Private Club Dining & Social Life in Summerlin',
    alt: 'Private desert country club dining terrace in Summerlin Las Vegas at twilight overlooking golf greens and Red Rock peaks',
    localPath: '/images/amenity-summit-club.jpg',
    width: 1408,
    height: 768,
  },
  'school-private-campus': {
    id: 'school-private-campus',
    heading: 'Private & Preparatory Academies Near Summerlin West',
    alt: 'Modern sandstone and glass private preparatory school campus in west Las Vegas framed by desert landscaping and mountain views',
    localPath: '/images/school-private-campus.jpg',
    width: 1408,
    height: 768,
  },
  'market-luxury-sunset': {
    id: 'market-luxury-sunset',
    heading: 'Summerlin West Luxury Market Intelligence',
    alt: 'Twilight aerial view of a luxury Summerlin West enclave of custom desert estates with illuminated pools against a Red Rock sunset',
    localPath: '/images/market-luxury-sunset.jpg',
    width: 1408,
    height: 768,
  },
  'red-rock-panoramic-1': {
    id: 'red-rock-panoramic-1',
    heading: 'Red Rock Canyon National Conservation Area Escarpment',
    alt: 'Golden-hour crimson Aztec sandstone escarpment of Red Rock Canyon National Conservation Area west of Summerlin Las Vegas',
    localPath: '/images/red-rock-panoramic-1.jpg',
    width: 1408,
    height: 768,
  },
  'red-rock-panoramic-2': {
    id: 'red-rock-panoramic-2',
    heading: 'Summerlin West Trail System Toward Red Rock Canyon',
    alt: 'Landscaped Summerlin West walking and cycling trail winding through desert flora toward sunlit Red Rock Canyon cliffs',
    localPath: '/images/red-rock-panoramic-2.jpg',
    width: 1408,
    height: 768,
  },
  'section-red-rock': {
    id: 'section-red-rock',
    heading: 'Red Rock Canyon views from Summerlin West',
    alt: 'Red Rock Canyon sandstone cliffs at sunrise from a west Las Vegas ridgeline',
    localPath: '/images/section-red-rock.jpg',
    width: 1280,
    height: 720,
  },
  'section-golf': {
    id: 'section-golf',
    heading: 'Golf and recreation in Summerlin West',
    alt: 'Golf green and bunker in Summerlin West with desert mountains beyond',
    localPath: '/images/section-golf.jpg',
    width: 1280,
    height: 720,
  },
  'section-downtown-summerlin': {
    id: 'section-downtown-summerlin',
    heading: 'Shopping and dining at Downtown Summerlin',
    alt: 'Downtown Summerlin outdoor promenade with desert-modern architecture',
    localPath: '/images/section-downtown-summerlin.jpg',
    width: 1280,
    height: 720,
  },
  'section-luxury-interior': {
    id: 'section-luxury-interior',
    heading: 'Luxury interiors in Summerlin West homes',
    alt: 'Luxury primary suite in Summerlin West with mountain views through glass walls',
    localPath: '/images/section-luxury-interior.jpg',
    width: 1280,
    height: 720,
  },
  'section-new-construction': {
    id: 'section-new-construction',
    heading: 'Newer Summerlin West villages and construction',
    alt: 'Newer construction luxury homes in a Summerlin West village',
    localPath: '/images/section-new-construction.jpg',
    width: 1280,
    height: 720,
  },
  'h3-downtown-skyline': {
    id: 'h3-downtown-skyline',
    heading: 'Commute from Summerlin West to Downtown Las Vegas',
    alt: 'Las Vegas skyline at dusk seen from the west valley',
    localPath: '/images/h3-downtown-skyline.jpg',
    width: 1280,
    height: 720,
  },
  'h3-airport': {
    id: 'h3-airport',
    heading: 'Harry Reid International Airport access from Summerlin West',
    alt: 'Harry Reid International Airport exterior in Las Vegas at golden hour',
    localPath: '/images/h3-airport.jpg',
    width: 1280,
    height: 720,
  },
  'h3-pool-patio': {
    id: 'h3-pool-patio',
    heading: 'Tour a Summerlin West backyard and patio',
    alt: 'Luxury Summerlin West pool and covered patio at twilight',
    localPath: '/images/h3-pool-patio.jpg',
    width: 1280,
    height: 720,
  },
  'h3-trail': {
    id: 'h3-trail',
    heading: 'Trails and Red Rock recreation near Summerlin West',
    alt: 'Desert hiking trail toward Red Rock Canyon sandstone cliffs',
    localPath: '/images/h3-trail.jpg',
    width: 1280,
    height: 720,
  },
  'h3-office': {
    id: 'h3-office',
    heading: 'Google Business Profile office on West Twain Avenue',
    alt: 'Mixed-use office plaza in Downtown Summerlin at evening near 10777 West Twain Avenue',
    localPath: '/images/h3-office.jpg',
    width: 1280,
    height: 720,
  },
  'h3-entry': {
    id: 'h3-entry',
    heading: 'Summerlin West home entry and desert landscaping',
    alt: 'Stone entry and desert plants at a Summerlin West luxury home',
    localPath: '/images/h3-entry.jpg',
    width: 1152,
    height: 864,
  },
  'h3-hospital': {
    id: 'h3-hospital',
    heading: 'Healthcare access from Summerlin West',
    alt: 'Summerlin Hospital medical campus in west Las Vegas with mountain views',
    localPath: '/images/h3-hospital.jpg',
    width: 1280,
    height: 720,
  },
  'h3-casino': {
    id: 'h3-casino',
    heading: 'Red Rock Casino Resort and entertainment near Summerlin West',
    alt: 'Desert luxury resort and entertainment destination in west Las Vegas at dusk',
    localPath: '/images/h3-casino.jpg',
    width: 1280,
    height: 720,
  },
  'h3-library': {
    id: 'h3-library',
    heading: 'Library and civic amenities in Summerlin West',
    alt: 'Contemporary public library exterior in Summerlin West Las Vegas',
    localPath: '/images/h3-library.jpg',
    width: 1280,
    height: 720,
  },
  'h3-school': {
    id: 'h3-school',
    heading: 'Campuses serving Summerlin West homes',
    alt: 'Modern west Las Vegas school campus with desert landscaping',
    localPath: '/images/h3-school.jpg',
    width: 1280,
    height: 720,
  },
  'h3-beltway': {
    id: 'h3-beltway',
    heading: '215 Beltway access from Summerlin West',
    alt: 'West Las Vegas 215 Beltway curving toward Red Rock Canyon at golden hour',
    localPath: '/images/h3-beltway.jpg',
    width: 1280,
    height: 720,
  },
  'h3-transit': {
    id: 'h3-transit',
    heading: 'Public transit near Downtown Summerlin',
    alt: 'Modern desert transit plaza near mixed-use buildings in west Las Vegas',
    localPath: '/images/h3-transit.jpg',
    width: 1280,
    height: 720,
  },
  'h3-charleston': {
    id: 'h3-charleston',
    heading: 'Charleston Boulevard corridor to Red Rock',
    alt: 'Charleston Boulevard heading west toward Red Rock Canyon through desert landscaping',
    localPath: '/images/h3-charleston.jpg',
    width: 1280,
    height: 720,
  },
  'h3-buyer-keys': {
    id: 'h3-buyer-keys',
    heading: 'Tour a Summerlin West home before you write an offer',
    alt: 'Adult buyers at the stone entry of a luxury Summerlin West Las Vegas home',
    localPath: '/images/h3-buyer-keys.jpg',
    width: 1280,
    height: 720,
  },
  'h3-kitchen': {
    id: 'h3-kitchen',
    heading: 'Luxury kitchens in Summerlin West homes for sale',
    alt: 'Luxury Summerlin West kitchen with desert patio and mountain views',
    localPath: '/images/h3-kitchen.jpg',
    width: 1280,
    height: 720,
  },
  'h3-village-street': {
    id: 'h3-village-street',
    heading: 'Summerlin West village streets and homes',
    alt: 'Quiet Summerlin West village street with desert-modern homes and mountain backdrop',
    localPath: '/images/h3-village-street.jpg',
    width: 1280,
    height: 720,
  },
  'h3-closing-table': {
    id: 'h3-closing-table',
    heading: 'Buyer strategy and valuation review',
    alt: 'Real estate consultation table in a Las Vegas office with desert mountain window light',
    localPath: '/images/h3-closing-table.jpg',
    width: 1280,
    height: 720,
  },
  'h3-village-park': {
    id: 'h3-village-park',
    heading: 'Parks and paths in Summerlin West villages',
    alt: 'Desert neighborhood walking path in Summerlin West with Red Rock Canyon in the distance',
    localPath: '/images/h3-village-park.jpg',
    width: 1280,
    height: 720,
  },
  'h3-showing': {
    id: 'h3-showing',
    heading: 'Tour a Summerlin West home before you write an offer',
    alt: 'Adult buyers touring a luxury Summerlin West living room with Red Rock Canyon views',
    localPath: '/images/h3-showing.jpg',
    width: 1280,
    height: 720,
  },
  'h3-staging': {
    id: 'h3-staging',
    heading: 'Stage a Summerlin West home before listing',
    alt: 'Professionally staged Summerlin West living room opening to a pool and desert mountains',
    localPath: '/images/h3-staging.jpg',
    width: 1280,
    height: 720,
  },
  'h3-sold-home': {
    id: 'h3-sold-home',
    heading: 'Closed Summerlin West homes and village inventory',
    alt: 'Luxury Summerlin West home exterior at dusk with desert landscaping and mountain backdrop',
    localPath: '/images/h3-sold-home.jpg',
    width: 1280,
    height: 720,
  },
  'h3-cma-review': {
    id: 'h3-cma-review',
    heading: 'Comparative market analysis for Summerlin West',
    alt: 'Realtor reviewing listing photos with adult buyers in a Las Vegas office overlooking desert mountains',
    localPath: '/images/h3-cma-review.jpg',
    width: 1280,
    height: 720,
  },
  'h3-bedroom': {
    id: 'h3-bedroom',
    heading: 'Primary suites in Summerlin West homes for sale',
    alt: 'Luxury Summerlin West primary bedroom with glass walls opening to a pool and Red Rock Canyon',
    localPath: '/images/h3-bedroom.jpg',
    width: 1280,
    height: 720,
  },
  'h3-consultation': {
    id: 'h3-consultation',
    heading: 'Schedule a Summerlin West consultation',
    alt: 'Realtor meeting adult buyers in a Las Vegas office with desert mountain window light',
    localPath: '/images/h3-consultation.jpg',
    width: 1280,
    height: 720,
  },
  'h3-twain-office': {
    id: 'h3-twain-office',
    heading: 'Google Business Profile office on West Twain Avenue',
    alt: 'Downtown Summerlin mixed-use office plaza at 10777 West Twain Avenue #333 at evening',
    localPath: '/images/h3-twain-office.jpg',
    width: 1280,
    height: 720,
  },
  'h3-elementary': {
    id: 'h3-elementary',
    heading: 'Elementary campuses serving Summerlin West',
    alt: 'West Las Vegas elementary campus with desert landscaping and mountain backdrop',
    localPath: '/images/h3-elementary.jpg',
    width: 1280,
    height: 720,
  },
  'og-default': {
    id: 'og-default',
    heading: 'Summerlin Real Estate | Homes by Dr. Jan Duffy',
    alt: 'Luxury Summerlin West homes against Red Rock Canyon at sunset — Summerlin Real Estate | Homes by Dr. Jan Duffy',
    localPath: '/images/luxury-hero-estate.jpg',
    width: 1408,
    height: 768,
  },
};

export function cloudflareImagesHash(): string {
  return (
    process.env.NEXT_PUBLIC_CLOUDFLARE_IMAGES_HASH?.trim() ||
    CLOUDFLARE_IMAGES_ACCOUNT_HASH
  );
}

export function cloudflareImageUrl(
  imageId: string,
  variant: 'public' | `w=${number}` = 'public',
): string {
  const encodedId = imageId
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `https://imagedelivery.net/${cloudflareImagesHash()}/${encodedId}/${variant}`;
}

export function imageSrc(
  id: SiteImageId,
  variant: 'public' | `w=${number}` = 'public',
): string {
  const cfId = CLOUDFLARE_IMAGE_IDS[id];
  if (cfId) {
    return cloudflareImageUrl(cfId, variant);
  }
  return SITE_IMAGES[id].localPath;
}

export function imageMeta(id: SiteImageId): SiteImageMeta {
  return SITE_IMAGES[id];
}
