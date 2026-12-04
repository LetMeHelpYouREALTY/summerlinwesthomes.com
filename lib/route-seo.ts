import { BUSINESS } from '@/lib/business';
import type { SiteImageId } from '@/lib/images';

export type RouteFaqItem = {
  question: string;
  answer: string;
};

export type RouteHowToStep = {
  name: string;
  text: string;
};

export type RouteSchemaType =
  | 'WebPage'
  | 'AboutPage'
  | 'ContactPage'
  | 'CollectionPage'
  | 'SearchResultsPage'
  | 'WebApplication';

export type RouteSeoConfig = {
  path: string;
  breadcrumbLabel: string;
  schemaType: RouteSchemaType;
  title: string;
  description: string;
  keywords: string[];
  heroImageId: SiteImageId;
  faqImageId: SiteImageId;
  geoFocus: string[];
  aeoEyebrow: string;
  aeoQuestion: string;
  aeoAnswer: string;
  serviceName?: string;
  serviceDescription?: string;
  howToName?: string;
  howToSteps?: RouteHowToStep[];
  itemListName?: string;
  itemListEntries?: string[];
  /** Contact page for the verified office pin: Place + map links in JSON-LD. */
  emphasizeOffice?: boolean;
  faqs: RouteFaqItem[];
};

const GBP_OFFICE_SUMMARY = `${BUSINESS.gbpTitle} (${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}; ${BUSINESS.phoneDisplay}; ${BUSINESS.hoursLabel})`;

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': {
    path: '/',
    breadcrumbLabel: 'Summerlin West Homes',
    schemaType: 'WebPage',
    title:
      'Summerlin Real Estate | Luxury Homes for Sale in Summerlin West, Las Vegas',
    description:
      'Summerlin Real Estate | Homes by Dr. Jan Duffy (10777 W Twain Ave #333, Las Vegas, NV 89135). Search luxury homes for sale in Summerlin West, The Ridges, Red Rock Country Club, Sun City, and Del Webb.',
    keywords: [
      'Summerlin Real Estate',
      'Summerlin West homes for sale',
      'Dr. Jan Duffy REALTOR',
      'The Ridges Las Vegas luxury homes',
      'Red Rock Country Club real estate',
      '89135 luxury homes',
      'Las Vegas luxury realtor',
    ],
    heroImageId: 'luxury-hero-estate',
    faqImageId: 'village-the-ridges',
    geoFocus: [
      'Summerlin West',
      'The Ridges',
      'Red Rock Country Club',
      'The Paseos',
      'The Crossing',
      'Sun City Summerlin',
      'Del Webb',
      'Las Vegas NV 89135',
    ],
    aeoEyebrow: 'Direct Answer · Verified Google Business Profile',
    aeoQuestion:
      'Who is the luxury real estate specialist for Summerlin West, Las Vegas?',
    aeoAnswer: `${GBP_OFFICE_SUMMARY} is led by Dr. Jan Duffy, REALTOR® (NV License ${BUSINESS.license}) with Berkshire Hathaway HomeServices Nevada Properties. Services span luxury residential sales, buyer representation, new construction, 55+ active adult communities, investment consulting, divorce and probate real estate, and relocation across ZIP codes 89134, 89135, 89138, 89144, and 89166.`,
    serviceName: 'Summerlin West Luxury Real Estate Representation',
    serviceDescription: BUSINESS.description,
    faqs: [
      {
        question:
          'Where is the office for Summerlin Real Estate | Homes by Dr. Jan Duffy?',
        answer: `The verified Google Business Profile office is at ${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}. Hours are ${BUSINESS.hoursLabel}, and the direct line is ${BUSINESS.phoneDisplay}.`,
      },
      {
        question:
          'Which Summerlin and Las Vegas communities does Dr. Jan Duffy specialize in?',
        answer:
          'Dr. Jan Duffy represents buyers, sellers, and investors in The Ridges, Summerlin West (including The Paseos, The Crossing, Stonebridge, Grand Park, Red Point, and Kestrel Commons), Red Rock Country Club, Sun City Summerlin, Del Webb, Las Vegas, Henderson, and Clark County.',
      },
      {
        question:
          'What real estate services are offered on the Google Business Profile?',
        answer:
          'Verified services include luxury residential home sales, buyer representation, new construction sales, 55+ active adult community sales, investment property consulting, divorce and probate real estate, and relocation services.',
      },
      {
        question:
          'How can I search live Summerlin West MLS listings or schedule a private tour?',
        answer: `Browse live MLS listings directly on this website or through the RealScout map search across ZIP codes 89134–89144, then call ${BUSINESS.phoneDisplay} or book a 30-minute consultation online.`,
      },
    ],
  },
  '/about': {
    path: '/about',
    breadcrumbLabel: 'About Dr. Jan Duffy',
    schemaType: 'AboutPage',
    title: 'About Dr. Jan Duffy | Summerlin Real Estate in Las Vegas NV 89135',
    description:
      'Meet Dr. Jan Duffy, REALTOR® (S.0197614.LLC) at Berkshire Hathaway HomeServices Nevada Properties. Office at 10777 W Twain Ave #333, Las Vegas, NV 89135. Open daily 8 AM–8 PM.',
    keywords: [
      'Dr. Jan Duffy Summerlin',
      'Summerlin Real Estate agent',
      'Berkshire Hathaway HomeServices Nevada Properties',
      '10777 W Twain Ave #333 Las Vegas',
      'S.0197614.LLC',
    ],
    heroImageId: 'hero-about',
    faqImageId: 'service-private-client-office',
    geoFocus: ['Downtown Summerlin', '10777 W Twain Ave #333', 'Las Vegas NV 89135'],
    aeoEyebrow: 'Verified Agent Profile · License S.0197614.LLC',
    aeoQuestion:
      'What are Dr. Jan Duffy’s credentials, office address, and brokerage?',
    aeoAnswer: `Dr. Jan Duffy is a licensed Nevada REALTOR® (${BUSINESS.license}) with ${BUSINESS.brokerage} since September 2008, operating ${GBP_OFFICE_SUMMARY}. She has over 35 years of Las Vegas market experience, $127M+ in career sales volume, and 500+ clients served across Summerlin, Las Vegas, and Henderson.`,
    serviceName: 'Private Client Real Estate Advisory',
    serviceDescription:
      'Direct one-to-one representation by Dr. Jan Duffy across luxury resale, new construction, 55+ active adult, investment, relocation, divorce, and probate real estate in Clark County, Nevada.',
    faqs: [
      {
        question:
          'Who is the lead agent for Summerlin Real Estate | Homes by Dr. Jan Duffy?',
        answer: `Dr. Jan Duffy, REALTOR® (NV License ${BUSINESS.license}) with ${BUSINESS.brokerage}, has served Las Vegas and Summerlin buyers and sellers since 2008 with 35 years in the Las Vegas valley.`,
      },
      {
        question:
          'How do I verify Dr. Jan Duffy’s Google Business Profile and office location?',
        answer: `Visit the verified Google Business Profile at ${BUSINESS.gbpShareUrl}. The office is located at ${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}, open ${BUSINESS.hoursLabel}.`,
      },
      {
        question: 'Does Dr. Jan Duffy handle divorce, probate, and relocation sales?',
        answer:
          'Yes. Divorce and probate real estate, investment property consulting, 55+ active adult sales, new construction, luxury residential sales, buyer representation, and relocation services are all core services listed on the Google Business Profile.',
      },
      {
        question: 'How do I book a 30-minute buyer or seller consultation?',
        answer: `Call ${BUSINESS.phoneDisplay} daily between 8:00 AM and 8:00 PM Pacific Time or schedule directly through the Calendly appointment link connected to our Google Business Profile.`,
      },
    ],
  },
  '/listings': {
    path: '/listings',
    breadcrumbLabel: 'Luxury Listings',
    schemaType: 'CollectionPage',
    title: 'Summerlin West Homes for Sale | Live Las Vegas Luxury MLS Listings',
    description:
      'View live Summerlin West, The Ridges, and Red Rock Country Club MLS listings updated throughout the day. Represented by Summerlin Real Estate | Homes by Dr. Jan Duffy.',
    keywords: [
      'Summerlin West MLS listings',
      'luxury homes for sale Summerlin',
      '89135 homes for sale',
      '89138 homes for sale',
      'The Ridges listings',
    ],
    heroImageId: 'hero-listings',
    faqImageId: 'service-luxury-buying',
    geoFocus: ['Summerlin West', 'The Ridges', 'Red Rock Country Club', 'ZIP 89135', 'ZIP 89138'],
    aeoEyebrow: 'Live MLS Feed · Updated Continuously',
    aeoQuestion:
      'How do I view active luxury homes for sale in Summerlin West right now?',
    aeoAnswer: `This page connects directly to the Las Vegas REALTORS MLS through RealScout for ${GBP_OFFICE_SUMMARY}. Listings span custom estates in The Ridges, guard-gated golf homes in Red Rock Country Club, new builds in Summerlin West, and single-story residences in Sun City and Del Webb across ZIPs 89134, 89135, 89138, and 89144.`,
    serviceName: 'Live Summerlin West MLS Listing Alerts & Private Tours',
    serviceDescription:
      'Real-time Las Vegas MLS search and private showing coordination for luxury homes, townhomes, and new construction in Summerlin West.',
    faqs: [
      {
        question: 'Are the Summerlin West MLS listings on this page updated in real time?',
        answer:
          'Yes. Listings refresh directly from the Las Vegas REALTORS MLS feed throughout the day so you can track active homes, price adjustments, and new arrivals before weekend showings.',
      },
      {
        question: 'What price tiers are included in Summerlin West listings?',
        answer:
          'Active inventory ranges from lock-and-leave townhomes and single-story 55+ residences starting in the mid-$400Ks to semi-custom desert-modern homes ($800K–$2M) and custom guard-gated estates in The Ridges and Red Rock Country Club ($2M–$15M+).',
      },
      {
        question: 'How quickly can I tour a listed home in Summerlin West?',
        answer: `Call ${BUSINESS.phoneDisplay} daily from 8:00 AM to 8:00 PM or schedule online to coordinate same-day or next-day private showings with Dr. Jan Duffy.`,
      },
    ],
  },
  '/properties/search': {
    path: '/properties/search',
    breadcrumbLabel: 'Property Search',
    schemaType: 'SearchResultsPage',
    title: 'Search Summerlin West Homes for Sale | Live MLS Map & Filters',
    description:
      'Search Summerlin West, The Ridges, Red Rock Country Club, Sun City, and Del Webb homes for sale by village, price, bedrooms, and architectural style.',
    keywords: [
      'search Summerlin West homes',
      'Las Vegas MLS map search',
      '89135 real estate search',
      '89138 homes for sale',
      'Sun City Summerlin search',
    ],
    heroImageId: 'hero-search',
    faqImageId: 'h3-kitchen',
    geoFocus: ['Summerlin West', 'ZIP 89134', 'ZIP 89135', 'ZIP 89138', 'ZIP 89144'],
    aeoEyebrow: 'Interactive MLS Search · 89134–89144',
    aeoQuestion:
      'How can I filter Summerlin West homes by village, price, and bedrooms?',
    aeoAnswer: `Use the interactive RealScout search bar and filter controls on this page to narrow active MLS homes by price range, bedrooms, property type, and Summerlin submarket. Save custom searches for instant listing alerts backed by ${GBP_OFFICE_SUMMARY}.`,
    serviceName: 'Custom MLS Property Search & Listing Alerts',
    serviceDescription:
      'Interactive MLS property filtering and automated new-listing alerts across Summerlin West, The Ridges, Red Rock Country Club, Sun City, and Del Webb.',
    faqs: [
      {
        question: 'Can I search single-story, townhome, and custom estate listings here?',
        answer:
          'Yes. Filter by single-family residences, townhomes, condominiums, new construction, and custom estate properties across all Summerlin West ZIP codes.',
      },
      {
        question: 'How do I receive instant alerts when a home lists in my preferred village?',
        answer: `Register through the RealScout onboarding link or call ${BUSINESS.phoneDisplay} to have Dr. Jan Duffy configure village-specific MLS alerts for The Ridges, The Paseos, Red Rock Country Club, Stonebridge, or Sun City.`,
      },
      {
        question: 'Does search coverage include 55+ communities like Sun City and Del Webb?',
        answer:
          'Yes. Active single-story residences in Sun City Summerlin and Del Webb communities are included in the MLS search and custom alert service.',
      },
    ],
  },
  '/villages': {
    path: '/villages',
    breadcrumbLabel: 'Summerlin Villages',
    schemaType: 'CollectionPage',
    title: 'Summerlin West Villages Guide | The Ridges, Red Rock CC, Paseos & More',
    description:
      'Explore Summerlin West and premier Summerlin villages: The Ridges, Red Rock Country Club, The Paseos, The Crossing, Stonebridge, Grand Park, and Sun City / Del Webb.',
    keywords: [
      'Summerlin West villages',
      'The Ridges Summerlin',
      'Red Rock Country Club homes',
      'The Paseos Summerlin West',
      'The Crossing Summerlin',
      'Sun City Summerlin',
    ],
    heroImageId: 'hero-villages',
    faqImageId: 'village-the-paseos',
    geoFocus: [
      'The Ridges',
      'Red Rock Country Club',
      'The Paseos',
      'The Crossing',
      'Stonebridge',
      'Grand Park',
      'Sun City Summerlin',
      'Del Webb',
    ],
    aeoEyebrow: 'Master-Planned Village Architecture · 22,500 Acres',
    aeoQuestion:
      'Which villages define luxury living in Summerlin West and Summerlin?',
    aeoAnswer: `Summerlin spans 22,500 acres along the western rim of Las Vegas beside Red Rock Canyon. Signature villages represented by ${GBP_OFFICE_SUMMARY} include guard-gated custom estates in The Ridges and Red Rock Country Club, trail-connected residences in The Paseos and The Crossing, newer contemporary construction in Stonebridge and Grand Park, and 55+ resort homes in Sun City and Del Webb.`,
    itemListName: 'Premier Summerlin & Summerlin West Villages',
    itemListEntries: [
      'The Ridges',
      'Red Rock Country Club',
      'The Paseos',
      'The Crossing',
      'Stonebridge & Grand Park',
      'Sun City Summerlin & Del Webb',
    ],
    faqs: [
      {
        question: 'What distinguishes The Ridges from Red Rock Country Club?',
        answer:
          'The Ridges sits at a higher western elevation with custom desert-modern architecture, Bear’s Best golf frontage, and Club Ridges. Red Rock Country Club features two Arnold Palmer golf courses, guard-gated entrances, and classic-to-renovated luxury estates.',
      },
      {
        question: 'Which Summerlin West villages offer the newest construction?',
        answer:
          'Stonebridge, Grand Park Village, Red Point Square, and Kestrel Commons lead Summerlin West’s newest residential phases with contemporary desert architecture, rooftop decks, and multi-slide glass walls.',
      },
      {
        question: 'Are HOA fees identical across Summerlin West villages?',
        answer:
          'No. Properties typically carry the Summerlin master association fee plus a village or sub-association fee (and SID/LID assessments in newer sections). Dr. Jan Duffy verifies exact HOA and SID/LID schedules for every property before you submit an offer.',
      },
    ],
  },
  '/summerlin-west-villages-comparison': {
    path: '/summerlin-west-villages-comparison',
    breadcrumbLabel: 'Villages Comparison',
    schemaType: 'WebPage',
    title: 'Summerlin West Villages Comparison | Price, HOA, Architecture & Access',
    description:
      'Side-by-side comparison of Summerlin West villages—The Ridges, Red Rock Country Club, The Paseos, The Crossing, Stonebridge, and Sun City—by pricing band, architecture, HOA, and access.',
    keywords: [
      'compare Summerlin West villages',
      'The Ridges vs Red Rock Country Club',
      'Summerlin West HOA comparison',
      'best Summerlin West village for luxury homes',
    ],
    heroImageId: 'hero-villages-comparison',
    faqImageId: 'village-red-rock-cc',
    geoFocus: ['The Ridges', 'Red Rock Country Club', 'The Paseos', 'The Crossing', 'Stonebridge'],
    aeoEyebrow: 'Side-by-Side Village Matrix · Buyer Decision Guide',
    aeoQuestion:
      'How do Summerlin West villages compare on pricing, architecture, HOA layers, and commute access?',
    aeoAnswer: `Comparing villages by architecture, guard-gate security, master + sub-HOA fees, SID/LID payoff balances, and proximity to the 215 Beltway or Red Rock Canyon prevents costly mismatches. ${GBP_OFFICE_SUMMARY} provides village-by-village comps and full HOA breakdowns before you tour.`,
    itemListName: 'Summerlin West Village Comparison Factors',
    itemListEntries: [
      'The Ridges — Guard-Gated Custom Estates',
      'Red Rock Country Club — Guard-Gated Golf Estates',
      'The Paseos — Trails, Parks & Contemporary Resale',
      'The Crossing — Parkway Access & Proximity to Summerlin Hospital',
      'Stonebridge & Grand Park — New Construction Luxury',
      'Sun City & Del Webb — 55+ Single-Story Resort Living',
    ],
    faqs: [
      {
        question:
          'Which Summerlin West village fits buyers who want guard-gated custom estates?',
        answer:
          'The Ridges and Red Rock Country Club are the flagship guard-gated luxury enclaves in Summerlin, offering custom estates, golf access, and elevated Red Rock Canyon views.',
      },
      {
        question:
          'Should I compare newer Summerlin West construction against established villages?',
        answer:
          'Yes. Newer villages like Stonebridge and Grand Park offer modern floor plans and builder incentives, while established villages like The Paseos and The Crossing often feature mature landscaping, larger lots, and paid-off or lower SID balances.',
      },
      {
        question:
          'How do I tour two or three Summerlin West villages in one afternoon?',
        answer: `Call ${BUSINESS.phoneDisplay} or book a private consultation so Dr. Jan Duffy can map a 2-to-3-village showing itinerary comparing active listings, street orientation, and HOA packages side by side.`,
      },
    ],
  },
  '/market-data': {
    path: '/market-data',
    breadcrumbLabel: 'Market Data',
    schemaType: 'WebPage',
    title: 'Summerlin West Real Estate Market Data | Pricing, Inventory & Trends',
    description:
      'Track Summerlin West real estate pricing tiers, inventory trends, days on market, and neighborhood demand across ZIPs 89134, 89135, 89138, and 89144 with Dr. Jan Duffy.',
    keywords: [
      'Summerlin West real estate market data',
      '89135 home prices',
      '89138 market trends',
      'Las Vegas luxury real estate market',
    ],
    heroImageId: 'hero-market',
    faqImageId: 'market-luxury-sunset',
    geoFocus: ['Summerlin West', 'ZIP 89134', 'ZIP 89135', 'ZIP 89138', 'ZIP 89144', 'Clark County'],
    aeoEyebrow: 'Hyperlocal Market Intelligence · 89134–89144',
    aeoQuestion:
      'What drives home prices and days on market in Summerlin West?',
    aeoAnswer: `Pricing in Summerlin West varies sharply by village elevation, Red Rock view orientation, lot size, interior renovation level, and whether a property sits behind a guard gate. ${GBP_OFFICE_SUMMARY} prepares street-level MLS comparative analyses rather than relying on broad Clark County averages.`,
    serviceName: 'Summerlin West Comparative Market & Investment Analysis',
    serviceDescription:
      'Village-level MLS pricing, absorption rate tracking, and investment property consulting across Summerlin, Las Vegas, and Henderson.',
    faqs: [
      {
        question: 'Why do broad Las Vegas averages differ from Summerlin West pricing?',
        answer:
          'Summerlin West combines higher elevation, master-planned amenities, trail connectivity, newer construction, and guard-gated custom estates, resulting in distinct price-per-square-foot dynamics compared with central Las Vegas ZIP codes.',
      },
      {
        question: 'How often should buyers and sellers review Summerlin West market data?',
        answer:
          'Active inventory shifts daily while closed comparable sales provide the clearest pricing signal over 30-, 60-, and 90-day rolling windows inside your exact village.',
      },
      {
        question: 'Can Dr. Jan Duffy analyze investment property returns in Summerlin and Henderson?',
        answer: `Yes. Investment property consulting is a verified service on our Google Business Profile (${BUSINESS.gbpShareUrl}). Call ${BUSINESS.phoneDisplay} to review HOA rental rules, cap-rate projections, and long-term resale liquidity.`,
      },
    ],
  },
  '/summerlin-west-market-snapshot': {
    path: '/summerlin-west-market-snapshot',
    breadcrumbLabel: 'Market Snapshot',
    schemaType: 'WebPage',
    title: 'Summerlin West Market Snapshot | Monthly Luxury Housing Brief',
    description:
      'Current Summerlin West market snapshot: buyer leverage, inventory cadence, luxury pricing considerations, and street-level MLS strategy from Dr. Jan Duffy.',
    keywords: [
      'Summerlin West market snapshot',
      'Summerlin housing report',
      '89135 luxury market report',
      'Las Vegas homes for sale trends',
    ],
    heroImageId: 'market-luxury-sunset',
    faqImageId: 'h3-cma-review',
    geoFocus: ['Summerlin West', 'The Ridges', 'Red Rock Country Club', 'Las Vegas NV 89135'],
    aeoEyebrow: 'Monthly Market Brief · Closed-Sale Grounded',
    aeoQuestion:
      'How should buyers and sellers read the current Summerlin West market snapshot?',
    aeoAnswer: `In Summerlin West, turnkey homes with unobstructed mountain views or modern renovations command faster offers, while dated properties require disciplined pricing against active competition. ${GBP_OFFICE_SUMMARY} reviews closed 90-day village comps before any client prices a listing or drafts an offer.`,
    faqs: [
      {
        question:
          'How should buyers evaluate active competition in Summerlin West right now?',
        answer:
          'Compare days on market, recent price reductions, and builder incentives in your target village alongside closed sales from the past 90 days to calibrate offer terms and contingencies.',
      },
      {
        question:
          'What factors move the needle fastest for Summerlin West sellers?',
        answer:
          'Accurate launch pricing anchored to closed village comps, architectural twilight photography, professional staging, and pre-listing walkthrough preparation consistently shorten time on market.',
      },
      {
        question: 'How do I get a custom market snapshot for my exact Summerlin street?',
        answer: `Call ${BUSINESS.phoneDisplay} or visit our verified Google Business Profile (${BUSINESS.gbpShareUrl}) to request a complimentary street-level MLS market brief from Dr. Jan Duffy.`,
      },
    ],
  },
  '/home-valuation': {
    path: '/home-valuation',
    breadcrumbLabel: 'Home Valuation',
    schemaType: 'WebPage',
    title: 'Summerlin West Home Valuation | What Is My Summerlin Home Worth?',
    description:
      'Get an instant Summerlin West home value estimate paired with a street-level comparative market analysis from Dr. Jan Duffy (10777 W Twain Ave #333, Las Vegas, NV 89135).',
    keywords: [
      'Summerlin West home valuation',
      'what is my Summerlin home worth',
      '89135 home value estimate',
      'Las Vegas luxury CMA',
      'divorce probate home valuation Las Vegas',
    ],
    heroImageId: 'hero-valuation',
    faqImageId: 'h3-cma-review',
    geoFocus: ['Summerlin West', 'The Ridges', 'Red Rock Country Club', 'ZIP 89135', 'ZIP 89138'],
    aeoEyebrow: 'Equity & Valuation Advisory · Instant + Human CMA',
    aeoQuestion:
      'How do I get an accurate valuation for a luxury home in Summerlin West?',
    aeoAnswer: `Automated models miss view premiums, pool upgrades, lot orientation, and guard-gate positioning. Start with the RealScout valuation tool on this page, then pair it with a room-by-room comparative market analysis from ${GBP_OFFICE_SUMMARY}—including discreet valuations for estate, divorce, and probate sales.`,
    serviceName: 'Summerlin West Luxury Home Valuation & CMA',
    serviceDescription:
      'Automated equity estimate paired with an in-person comparative market analysis covering lot premiums, upgrades, and recent closed village comps.',
    faqs: [
      {
        question:
          'Why can automated home value sites misprice Summerlin West luxury homes?',
        answer:
          'Automated estimates cannot inspect Red Rock Canyon sightlines, indoor-outdoor pocketing doors, pool and spa renovations, lot privacy, or sub-association distinctions inside The Ridges or Red Rock Country Club.',
      },
      {
        question:
          'Does Dr. Jan Duffy provide valuations for divorce or probate real estate?',
        answer: `Yes. Divorce and probate real estate is a verified specialty on our Google Business Profile (${BUSINESS.gbpShareUrl}). Call ${BUSINESS.phoneDisplay} for a discreet, documented valuation.`,
      },
      {
        question: 'How long does an in-person Summerlin West CMA take?',
        answer:
          'After a 30-minute walkthrough of your residence, Dr. Jan Duffy delivers a written comparative market analysis within 24 hours.',
      },
    ],
  },
  '/sell-your-home': {
    path: '/sell-your-home',
    breadcrumbLabel: 'Sell Your Home',
    schemaType: 'WebPage',
    title: 'Sell Your Summerlin West Luxury Home | Dr. Jan Duffy, REALTOR®',
    description:
      'List your Summerlin West, The Ridges, or Red Rock Country Club home with Dr. Jan Duffy at Berkshire Hathaway HomeServices Nevada Properties. Strategic pricing, luxury media, and SentriGuard security.',
    keywords: [
      'sell my Summerlin West home',
      'Summerlin luxury listing agent',
      'Berkshire Hathaway HomeServices Summerlin',
      'The Ridges listing agent',
    ],
    heroImageId: 'hero-sell',
    faqImageId: 'service-luxury-selling',
    geoFocus: ['Summerlin West', 'The Ridges', 'Red Rock Country Club', 'Sun City', 'Las Vegas NV 89135'],
    aeoEyebrow: 'Luxury Seller Representation · BHHS Nevada Properties',
    aeoQuestion:
      'What is the listing process for selling a luxury home in Summerlin West?',
    aeoAnswer: `${GBP_OFFICE_SUMMARY} leads every listing personally through six structured steps: on-site walkthrough and timeline, village pricing and positioning, prep and architectural media, MLS/BHHS syndication with SentriGuard-verified showings, negotiation through closing, and coordinated next-home transition.`,
    serviceName: 'Luxury Residential Home Sales & Listing Representation',
    serviceDescription:
      'Full-service luxury listing representation across Summerlin West, The Ridges, Red Rock Country Club, Sun City, and Del Webb.',
    howToName: 'How to Sell a Luxury Home in Summerlin West',
    howToSteps: [
      {
        name: 'On-Site Walkthrough & Timeline',
        text: 'Walk the residence together, align on move timing, and verify HOA, SID/LID, and disclosure requirements.',
      },
      {
        name: 'Village Pricing & Positioning',
        text: 'Evaluate closed village sales, active competition, view premiums, and lot positioning before setting launch price.',
      },
      {
        name: 'Prep, Staging & Luxury Media',
        text: 'Complete targeted high-ROI prep, luxury staging, architectural daylight/twilight photography, and 3D tours before MLS activation.',
      },
      {
        name: 'Syndication & Private Showings',
        text: 'Syndicate across Las Vegas REALTORS MLS, RealScout buyer alerts, Berkshire Hathaway luxury channels, and SentriGuard-secured private tours.',
      },
      {
        name: 'Negotiation Through Clean Closing',
        text: 'Verify buyer financing strength, manage inspection and appraisal milestones, and coordinate escrow through recording.',
      },
      {
        name: 'Coordinated Next-Home Transition',
        text: 'Align sale proceeds, leaseback options, or contingent move-up and downsizing purchases seamlessly across Summerlin.',
      },
    ],
    faqs: [
      {
        question: 'What marketing tools are included when listing with Dr. Jan Duffy?',
        answer:
          'Listings leverage Las Vegas REALTORS MLS distribution, Berkshire Hathaway HomeServices Nevada Properties luxury networks, RealScout buyer matching, architectural photography, and SentriGuard lockbox showing security.',
      },
      {
        question: 'Do I work directly with Dr. Jan Duffy or get handed off to a junior team?',
        answer:
          'You work directly with Dr. Jan Duffy from initial pricing walkthrough and marketing launch through offer negotiation and closing.',
      },
      {
        question: 'When should I schedule a pre-listing walkthrough before going live?',
        answer: `Ideally 3 to 6 weeks before your target launch date so minor repairs, staging, and twilight photography are completed without rushing. Call ${BUSINESS.phoneDisplay} to book your walkthrough.`,
      },
    ],
  },
  '/buying-guide': {
    path: '/buying-guide',
    breadcrumbLabel: 'Buying Guide',
    schemaType: 'WebPage',
    title: 'Summerlin West Home Buying Guide | Resale, New Construction & 55+',
    description:
      'Step-by-step guide to buying a home in Summerlin West, The Ridges, Red Rock Country Club, or new construction villages. Independent buyer representation by Dr. Jan Duffy.',
    keywords: [
      'Summerlin West home buying guide',
      'buying new construction Summerlin West',
      'Summerlin HOA SID LID guide',
      'Las Vegas luxury buyer agent',
    ],
    heroImageId: 'hero-buying',
    faqImageId: 'h3-buyer-keys',
    geoFocus: ['Summerlin West', 'Stonebridge', 'Grand Park', 'The Ridges', 'Sun City Summerlin'],
    aeoEyebrow: 'Step-by-Step Buyer Playbook · Resale & New Build',
    aeoQuestion:
      'What steps and ownership costs should buyers know before purchasing in Summerlin West?',
    aeoAnswer: `Buying in Summerlin West involves six clear steps: financial pre-approval, village and HOA/SID-LID comparison, live MLS & new-construction touring, street-level comp analysis before offering, comprehensive inspection and HOA document review, and escrow closing. ${GBP_OFFICE_SUMMARY} represents buyers across resale, new construction, and 55+ active adult communities.`,
    serviceName: 'Summerlin West Buyer & New Construction Representation',
    serviceDescription:
      'Independent buyer representation covering resale homes, new-construction builder negotiations, HOA/SID-LID review, and private showings.',
    howToName: '6 Steps to Buying a Home in Summerlin West',
    howToSteps: [
      {
        name: 'Financing & Proof of Funds Strategy',
        text: 'Align jumbo, conventional, or cash verification before touring competitive Summerlin West inventory.',
      },
      {
        name: 'Village, HOA & SID/LID Selection',
        text: 'Compare master association dues, sub-HOA fees, guard-gate amenities, and SID/LID payoff balances across villages.',
      },
      {
        name: 'Live MLS & New-Build Tours',
        text: 'Tour shortlisted resale homes and builder model collections with independent representation from your first visit.',
      },
      {
        name: 'Street-Level Comp & Offer Architecture',
        text: 'Anchor offer price, closing credits, and contingencies to closed 90-day village comparables.',
      },
      {
        name: 'Inspections, Appraisal & Resale Package Review',
        text: 'Audit roof, pool, HVAC, structural systems, and Nevada statutory HOA resale disclosures.',
      },
      {
        name: 'Final Walkthrough & Recording',
        text: 'Verify agreed repairs and property condition prior to Clark County deed recording and key handoff.',
      },
    ],
    faqs: [
      {
        question:
          'Should I bring Dr. Jan Duffy on my very first visit to a Summerlin West builder?',
        answer:
          'Yes. Most Las Vegas builders require your independent buyer’s agent to register with you on your first visit so you keep dedicated representation during lot selection, design-center upgrades, and contract negotiation.',
      },
      {
        question: 'What are Summerlin SID and LID assessments?',
        answer:
          'Special Improvement District (SID) and Local Improvement District (LID) bonds finance infrastructure in newer Summerlin West phases. Buyers can assume the semi-annual schedule or negotiate payoff at closing.',
      },
      {
        question:
          'Can Dr. Jan Duffy represent out-of-state relocation buyers via virtual tours?',
        answer: `Yes. Relocation services are a verified specialty on our Google Business Profile (${BUSINESS.gbpShareUrl}). We conduct live high-definition video walkthroughs, neighborhood drive-throughs, and remote closing coordination.`,
      },
    ],
  },
  '/mortgage-calculator': {
    path: '/mortgage-calculator',
    breadcrumbLabel: 'Mortgage Calculator',
    schemaType: 'WebApplication',
    title: 'Summerlin West Mortgage Calculator | Estimate PITI, HOA & Jumbo Payments',
    description:
      'Calculate monthly mortgage payments for Summerlin West luxury homes including principal, interest, Clark County property taxes, homeowners insurance, and Summerlin HOA dues.',
    keywords: [
      'Summerlin West mortgage calculator',
      'Las Vegas jumbo mortgage calculator',
      'Nevada property tax calculator',
      'Summerlin HOA monthly payment',
    ],
    heroImageId: 'hero-mortgage',
    faqImageId: 'h3-closing-table',
    geoFocus: ['Summerlin West', 'Clark County NV', 'ZIP 89135', 'ZIP 89138'],
    aeoEyebrow: 'Interactive Payment Estimator · Clark County Tax & HOA Ready',
    aeoQuestion:
      'What costs belong in a realistic Summerlin West monthly housing payment?',
    aeoAnswer: `A realistic Summerlin West monthly payment includes principal and interest, Clark County property taxes (Nevada has no state income tax and caps residential tax increases under AB 489), homeowners insurance, master and sub-association HOA dues, and any applicable SID/LID assessment. ${GBP_OFFICE_SUMMARY} connects buyers with trusted local jumbo and conventional lenders.`,
    faqs: [
      {
        question: 'Should I include both master HOA and village sub-HOA dues in my estimate?',
        answer:
          'Yes. Most Summerlin West homes pay the Summerlin master association fee plus a neighborhood or guard-gated sub-association fee. Including both gives an accurate monthly total.',
      },
      {
        question: 'How do Nevada property taxes compare for relocating luxury buyers?',
        answer:
          'Nevada levies no state personal income tax, and Clark County residential property tax increases are statutorily capped for owner-occupied primary residences.',
      },
      {
        question: 'Can Dr. Jan Duffy introduce me to Las Vegas jumbo mortgage lenders?',
        answer: `Yes. Call ${BUSINESS.phoneDisplay} or book a consultation to receive introductions to experienced Las Vegas jumbo, portfolio, and conventional lenders familiar with Summerlin HOA and SID documentation.`,
      },
    ],
  },
  '/schools': {
    path: '/schools',
    breadcrumbLabel: 'Schools',
    schemaType: 'WebPage',
    title: 'Schools Serving Summerlin West Las Vegas | Public, Charter & Private Options',
    description:
      'Directory of Clark County School District public campuses, charter options, and private academies near Summerlin West—including Palo Verde High School, Faith Lutheran, and The Meadows School.',
    keywords: [
      'schools serving Summerlin West',
      'Palo Verde High School Summerlin',
      'The Meadows School Las Vegas',
      'Bishop Gorman High School',
      'Faith Lutheran Las Vegas',
    ],
    heroImageId: 'hero-schools',
    faqImageId: 'school-private-campus',
    geoFocus: ['Summerlin West', 'Clark County School District', 'West Las Vegas'],
    aeoEyebrow: 'Campus & Zoning Reference · Verify With CCSD',
    aeoQuestion:
      'Which public and private school campuses are located near Summerlin West?',
    aeoAnswer: `Summerlin West addresses are zoned within the Clark County School District (CCSD) with nearby campuses including Palo Verde High School, Sig Rogich Middle School, and multiple Summerlin elementary schools, alongside private institutions such as The Meadows School, Faith Lutheran Middle School & High School, Alexander Dawson School, and Bishop Gorman High School. ${GBP_OFFICE_SUMMARY} provides official CCSD zoning lookup links for every listing you tour.`,
    itemListName: 'Notable Public & Private Schools Near Summerlin West',
    itemListEntries: [
      'Palo Verde High School (CCSD)',
      'Sig Rogich Middle School (CCSD)',
      'Linda Rankin Givens Elementary School (CCSD)',
      'The Meadows School (Private)',
      'Faith Lutheran Middle School & High School (Private)',
      'Alexander Dawson School at Rainbow Mountain (Private)',
      'Bishop Gorman High School (Private)',
    ],
    faqs: [
      {
        question: 'How do I verify exact CCSD school zoning for a specific Summerlin West address?',
        answer:
          'Always verify the exact parcel address through the official Clark County School District Zoning Search tool during due diligence, as attendance boundaries can adjust when new Summerlin West campuses open.',
      },
      {
        question: 'Which private schools are within a 10-to-15-minute drive of Summerlin West?',
        answer:
          'Private campuses nearby include The Meadows School, Faith Lutheran Middle School & High School, Alexander Dawson School at Rainbow Mountain, and Bishop Gorman High School.',
      },
      {
        question: 'Can Dr. Jan Duffy align my home search with specific commute times to school campuses?',
        answer: `Yes. Call ${BUSINESS.phoneDisplay} to filter active Summerlin West villages by drive time to specific public, charter, or private school campuses.`,
      },
    ],
  },
  '/amenities': {
    path: '/amenities',
    breadcrumbLabel: 'Amenities',
    schemaType: 'WebPage',
    title: 'Summerlin West Amenities | Golf, Red Rock Canyon, Trails & Downtown Summerlin',
    description:
      'Explore Summerlin West lifestyle amenities: 200+ miles of trails, Red Rock Canyon, Bear’s Best and Red Rock Country Club golf, Downtown Summerlin dining, and Las Vegas Ballpark.',
    keywords: [
      'Summerlin West amenities',
      'Downtown Summerlin dining shopping',
      'Red Rock Canyon trails Summerlin',
      'Summerlin golf courses',
      'Las Vegas Ballpark City National Arena',
    ],
    heroImageId: 'hero-amenities',
    faqImageId: 'amenity-summit-club',
    geoFocus: [
      'Downtown Summerlin',
      'Red Rock Canyon',
      'Bear’s Best Las Vegas',
      'Red Rock Country Club',
      'Las Vegas Ballpark',
    ],
    aeoEyebrow: 'Master-Planned Lifestyle · Parks, Golf, Dining & Trails',
    aeoQuestion:
      'What recreation, golf, dining, and outdoor amenities surround Summerlin West?',
    aeoAnswer: `Summerlin West residents live minutes from Red Rock Canyon National Conservation Area, 200+ miles of interconnected trails, championship golf at Bear’s Best, TPC Summerlin, and Red Rock Country Club, plus 125+ shops and restaurants at Downtown Summerlin, Las Vegas Ballpark, and City National Arena. ${GBP_OFFICE_SUMMARY} is located right off West Twain Avenue near Downtown Summerlin.`,
    itemListName: 'Signature Summerlin West & Summerlin Amenities',
    itemListEntries: [
      'Red Rock Canyon National Conservation Area',
      'Downtown Summerlin Shopping & Dining',
      '200+ Miles of Summerlin Trails & Village Parks',
      'Bear’s Best Las Vegas & Red Rock Country Club Golf',
      'Las Vegas Ballpark & City National Arena',
      'Red Rock Casino Resort & Spa',
    ],
    faqs: [
      {
        question: 'How close is Summerlin West to Red Rock Canyon National Conservation Area?',
        answer:
          'Western Summerlin villages such as The Ridges, Stonebridge, Red Point, and The Paseos sit 5 to 12 minutes from the Red Rock Canyon Scenic Loop entrance via West Charleston Boulevard.',
      },
      {
        question: 'What dining, retail, and sports venues are at Downtown Summerlin?',
        answer:
          'Downtown Summerlin features 125+ open-air shops and restaurants, weekly farmers markets, Las Vegas Ballpark (Triple-A baseball), and City National Arena (Vegas Golden Knights practice facility).',
      },
      {
        question: 'Which golf clubs are located inside or adjacent to Summerlin West?',
        answer:
          'Golf options include Bear’s Best Las Vegas, Red Rock Country Club (Mountain and Arroyo courses), TPC Summerlin, TPC Las Vegas, Siena Golf Club, and Arroyo/Highland Falls courses in Sun City Summerlin.',
      },
    ],
  },
  '/transportation': {
    path: '/transportation',
    breadcrumbLabel: 'Transportation',
    schemaType: 'WebPage',
    title: 'Summerlin West Transportation & Commutes | 215 Beltway & Harry Reid Airport',
    description:
      'Drive times and commute corridors from Summerlin West to the 215 Beltway, Summerlin Parkway, West Charleston, Las Vegas Strip, Downtown Las Vegas, and Harry Reid International Airport (LAS).',
    keywords: [
      'Summerlin West commute times',
      '215 Beltway Summerlin',
      'Summerlin to Harry Reid International Airport',
      'Summerlin Parkway access',
    ],
    heroImageId: 'hero-transportation',
    faqImageId: 'h3-beltway',
    geoFocus: ['215 Beltway', 'Summerlin Parkway', 'Charleston Blvd', 'Harry Reid International Airport (LAS)'],
    aeoEyebrow: 'Commute Corridors & Airport Access · West Las Vegas',
    aeoQuestion:
      'What are typical drive times from Summerlin West to the 215 Beltway, Strip, and Harry Reid Airport?',
    aeoAnswer: `Most Summerlin West villages connect to the Bruce Woodbury 215 Beltway or Summerlin Parkway within 5 to 10 minutes. Typical off-peak drives take 15–20 minutes to the Las Vegas Strip, 18–25 minutes to Downtown Las Vegas, and 20–28 minutes to Harry Reid International Airport (LAS). ${GBP_OFFICE_SUMMARY} helps relocating buyers test peak-hour commute routes by village.`,
    faqs: [
      {
        question:
          'How long is the drive from Summerlin West to Harry Reid International Airport (LAS)?',
        answer:
          'Via the 215 Beltway south and east, the drive from Summerlin West to Harry Reid International Airport typically takes 20 to 28 minutes outside peak commuter rush hours.',
      },
      {
        question: 'Which arterial roads connect Summerlin West to the rest of Las Vegas?',
        answer:
          'Primary corridors include the 215 Beltway, Summerlin Parkway (leading to US-95/I-11), West Charleston Boulevard, West Sahara Avenue, and Flamingo Road.',
      },
      {
        question: 'Are Summerlin West villages connected by bike lanes and walking paths?',
        answer:
          'Yes. Summerlin maintains more than 200 miles of paved multi-use trails, paseos, and dedicated cycling lanes connecting residential villages to parks, Downtown Summerlin, and west-edge trailheads.',
      },
    ],
  },
  '/summerlin-west-schools-commute-amenities': {
    path: '/summerlin-west-schools-commute-amenities',
    breadcrumbLabel: 'Relocation & Lifestyle Guide',
    schemaType: 'WebPage',
    title: 'Summerlin West Relocation Guide | Schools, Commutes & Amenities',
    description:
      'Comprehensive Summerlin West relocation and lifestyle briefing covering campus proximity, 215 Beltway commutes, Harry Reid Airport access, Red Rock Canyon, and Downtown Summerlin.',
    keywords: [
      'relocating to Summerlin West',
      'Summerlin West schools commute amenities',
      'moving to Summerlin Las Vegas',
      'Summerlin relocation realtor',
    ],
    heroImageId: 'hero-schools-commute',
    faqImageId: 'service-relocation-valley',
    geoFocus: ['Summerlin West', 'Downtown Summerlin', 'Red Rock Canyon', '215 Beltway', 'Las Vegas NV 89135'],
    aeoEyebrow: 'Relocation Planning Brief · Verified GBP Service',
    aeoQuestion:
      'How do relocating buyers balance commute times, school access, and amenities in Summerlin West?',
    aeoAnswer: `Relocating buyers typically evaluate three variables simultaneously: drive time to Harry Reid International Airport and major employers via the 215 Beltway, verified CCSD or private school proximity, and daily access to Downtown Summerlin, trails, and Red Rock Canyon. ${GBP_OFFICE_SUMMARY} offers dedicated relocation consulting and curated village tours.`,
    serviceName: 'Summerlin & West Las Vegas Relocation Services',
    serviceDescription:
      'End-to-end relocation planning covering village comparisons, school zoning tools, commute testing, and virtual or in-person home tours.',
    faqs: [
      {
        question: 'How does Dr. Jan Duffy support out-of-state buyers relocating to Summerlin West?',
        answer:
          'We begin with a 30-minute consultation to map budget, commute corridors, single-story vs. two-story preferences, and HOA tolerances, followed by curated RealScout alerts and either live video tours or a condensed multi-village showing itinerary.',
      },
      {
        question:
          'Which Summerlin West location minimizes commute time to both Downtown Summerlin and the 215 Beltway?',
        answer:
          'Villages near West Charleston Boulevard, Sahara Avenue, and Twain Avenue—such as The Paseos, Red Rock Country Club, The Crossing, and southern Stonebridge—offer some of the shortest drives to Downtown Summerlin and the 215 Beltway.',
      },
      {
        question: 'Can I coordinate buying in Summerlin West while selling out of state?',
        answer: `Yes. Call ${BUSINESS.phoneDisplay} or book through our Google Business Profile (${BUSINESS.gbpShareUrl}) to align bridge timelines, rent-backs, or contingent closing schedules.`,
      },
    ],
  },
  '/find-our-office': {
    path: '/find-our-office',
    breadcrumbLabel: 'Find Our Office',
    schemaType: 'ContactPage',
    title: 'Summerlin Real Estate Office | 10777 W Twain Ave #333, Las Vegas',
    description:
      'Summerlin Real Estate | Homes by Dr. Jan Duffy is at 10777 W Twain Ave #333, Las Vegas, NV 89135 (36.1234609, -115.3267013). Open daily 8:00 AM–8:00 PM. Call (702) 842-0410.',
    keywords: [
      'Summerlin Real Estate office',
      'Dr. Jan Duffy office Las Vegas',
      '10777 W Twain Ave #333',
      'directions to Summerlin realtor',
      'Las Vegas NV 89135 real estate office',
      'Google Maps Summerlin Real Estate',
    ],
    heroImageId: 'h3-twain-office',
    faqImageId: 'h3-office',
    geoFocus: [
      '10777 W Twain Ave #333, Las Vegas, NV 89135',
      'Summerlin West',
      'Downtown Summerlin',
      '215 Beltway',
    ],
    aeoEyebrow: 'Direct Answer · Verified Office Pin',
    aeoQuestion: 'Where is the Summerlin Real Estate office, and when is it open?',
    aeoAnswer: `${BUSINESS.gbpTitle} is at ${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}. The verified map pin is ${BUSINESS.latitude}, ${BUSINESS.longitude}. The office is open ${BUSINESS.hoursLabel}. Call ${BUSINESS.phoneDisplay}.`,
    emphasizeOffice: true,
    howToName: 'How to get driving directions to the Summerlin Real Estate office',
    howToSteps: [
      {
        name: 'Open the office map',
        text: 'Use the map on this page. The only pin is 10777 W Twain Ave #333, Las Vegas, NV 89135.',
      },
      {
        name: 'Enter a starting point',
        text: 'Type an address or ZIP, or choose Use my location.',
      },
      {
        name: 'Follow the route or call',
        text: `Show the route on the map, open Google Maps, or call ${BUSINESS.phoneDisplay}. The office is open ${BUSINESS.hoursLabel}.`,
      },
    ],
    faqs: [
      {
        question: 'Where is the Summerlin Real Estate office located?',
        answer: `${BUSINESS.gbpTitle} is at ${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}. The Google Maps coordinates are ${BUSINESS.latitude}, ${BUSINESS.longitude}. This is the same pin as the Google Business Profile at ${BUSINESS.gbpShareUrl}.`,
      },
      {
        question: 'What are the office hours?',
        answer: `The office is open ${BUSINESS.hoursLabel}, Sunday through Saturday, 8:00 AM to 8:00 PM Pacific Time. Call ${BUSINESS.phoneDisplay} before you arrive.`,
      },
      {
        question: 'How do I get driving directions to 10777 W Twain Ave #333?',
        answer:
          'Enter a starting address on this page and choose Show route, or open Google Maps directions. The office is on West Twain Avenue near Downtown Summerlin and the 215 Beltway.',
      },
      {
        question: 'Who do I ask for at the Summerlin office?',
        answer: `Ask for ${BUSINESS.agentName}, ${BUSINESS.agentCredentials}, Nevada license ${BUSINESS.license}, with ${BUSINESS.brokerage}. Call ${BUSINESS.phoneDisplay}.`,
      },
    ],
  },
  '/summerlin-in-3d': {
    path: '/summerlin-in-3d',
    breadcrumbLabel: 'Summerlin in 3D',
    schemaType: 'WebPage',
    title: 'Summerlin West in 3D | Office, Downtown Summerlin, Red Rock Canyon',
    description:
      'Photorealistic 3D tour from Summerlin Real Estate | Homes by Dr. Jan Duffy at 10777 W Twain Ave #333, Las Vegas, NV 89135 (36.1234609, -115.3267013) to Downtown Summerlin and the Red Rock Canyon Visitor Center. Call (702) 842-0410.',
    keywords: [
      'Summerlin West 3D map',
      'Downtown Summerlin map',
      'Red Rock Canyon Visitor Center',
      '10777 W Twain Ave #333',
      'Summerlin Real Estate office',
      'photorealistic map Las Vegas',
    ],
    heroImageId: 'red-rock-panoramic-1',
    faqImageId: 'section-downtown-summerlin',
    geoFocus: [
      '10777 W Twain Ave #333, Las Vegas, NV 89135',
      'Downtown Summerlin',
      '1980 Festival Plaza Dr',
      'Red Rock Canyon Visitor Center',
      '1000 Scenic Loop Drive',
    ],
    aeoEyebrow: 'Direct Answer · 3D Map Tour',
    aeoQuestion: 'Where does the Summerlin West 3D tour start and stop?',
    aeoAnswer: `The tour starts at ${BUSINESS.gbpTitle}, ${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}, pin ${BUSINESS.latitude}, ${BUSINESS.longitude}. The next stops are Downtown Summerlin at 1980 Festival Plaza Dr and the Red Rock Canyon Visitor Center at 1000 Scenic Loop Drive. Call ${BUSINESS.phoneDisplay}. The office is open ${BUSINESS.hoursLabel}.`,
    howToName: 'How to take the Summerlin West 3D tour',
    howToSteps: [
      {
        name: 'Start at the office pin',
        text: 'Open the tour. The first camera is 10777 W Twain Ave #333, Las Vegas, NV 89135.',
      },
      {
        name: 'Choose Downtown Summerlin or Red Rock Canyon',
        text: 'Use the stop buttons or Play tour. Downtown Summerlin is 1980 Festival Plaza Dr. The Red Rock Canyon Visitor Center is 1000 Scenic Loop Drive.',
      },
      {
        name: 'Call or get directions',
        text: `Call ${BUSINESS.phoneDisplay} or open driving directions to the office. Hours are ${BUSINESS.hoursLabel}.`,
      },
    ],
    itemListName: 'Summerlin West 3D tour stops',
    itemListEntries: [
      'West Twain Avenue Office, 10777 W Twain Ave #333, Las Vegas, NV 89135',
      'Downtown Summerlin, 1980 Festival Plaza Dr, Las Vegas, NV 89135',
      'Red Rock Canyon Visitor Center, 1000 Scenic Loop Drive, Las Vegas, NV 89161',
    ],
    faqs: [
      {
        question: 'Where does the Summerlin West 3D map start?',
        answer: `It starts at ${BUSINESS.gbpTitle}, ${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}. The verified coordinates are ${BUSINESS.latitude}, ${BUSINESS.longitude}. Call ${BUSINESS.phoneDisplay}.`,
      },
      {
        question: 'Which places are on the 3D tour?',
        answer:
          'Three stops: the office at 10777 W Twain Ave #333, Downtown Summerlin at 1980 Festival Plaza Dr, and the Red Rock Canyon Visitor Center at 1000 Scenic Loop Drive.',
      },
      {
        question: 'What if the 3D buildings do not appear?',
        answer:
          'The same stop stays on a Google Map. The written stops, addresses, and coordinates on this page do not depend on the 3D tiles.',
      },
    ],
  },
};

export function getRouteSeo(path: string): RouteSeoConfig {
  return ROUTE_SEO[path] ?? ROUTE_SEO['/'];
}
