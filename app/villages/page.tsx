'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';
import { imageMeta, imageSrc, type SiteImageId } from '@/lib/images';

const VILLAGES: Array<{
  name: string;
  zip: string;
  architecture: string;
  summary: string;
  highlights: string[];
  imageId: SiteImageId;
}> = [
  {
    name: 'The Ridges',
    zip: 'ZIP 89135 · Guard-Gated',
    architecture: 'Custom Desert-Modern & Estate Lots',
    summary:
      'Summerlin’s flagship guard-gated enclave perched along Bear’s Best golf course with elevated Red Rock Canyon views and Club Ridges fitness and tennis.',
    highlights: [
      '24-hour guard-gated custom subdivisions',
      'Bear’s Best Jack Nicklaus golf frontage',
      'Club Ridges private resident club & resort pool',
    ],
    imageId: 'village-the-ridges',
  },
  {
    name: 'Red Rock Country Club',
    zip: 'ZIP 89135 · Guard-Gated Golf',
    architecture: 'Private Golf Estates & Renovated Luxury Homes',
    summary:
      'Anchored by two Arnold Palmer championship golf courses—the private Mountain Course and public Arroyo Course—framed directly by Red Rock sandstone cliffs.',
    highlights: [
      'Dual Arnold Palmer championship golf courses',
      'Sports club, tennis, aquatics & fine dining',
      'Minutes to Downtown Summerlin and West Charleston',
    ],
    imageId: 'village-red-rock-cc',
  },
  {
    name: 'The Paseos',
    zip: 'ZIP 89138 · Trail-Connected',
    architecture: 'Contemporary Mediterranean & Desert Modern',
    summary:
      'Set along the western rim of Summerlin West with Paseos Park, Fox Hill Park, and direct links into Summerlin’s 200+ mile paved trail network.',
    highlights: [
      'Paseos Park and 18-acre Fox Hill Park',
      'Elevated western streetscapes near Red Rock',
      'Approximately one mile north of Downtown Summerlin',
    ],
    imageId: 'village-the-paseos',
  },
  {
    name: 'The Crossing',
    zip: 'ZIP 89144 · Parkway Access',
    architecture: 'Mature Tree-Lined Residences & Parkways',
    summary:
      'Convenient access to Summerlin Parkway, the 215 Beltway, The Crossing Park athletic fields, and Summerlin Hospital Medical Center.',
    highlights: [
      'Quick on-ramps to Summerlin Parkway and 215',
      'Adjacent to Summerlin Hospital & medical plazas',
      'Lush parkways and mature neighborhood landscaping',
    ],
    imageId: 'village-the-crossing',
  },
  {
    name: 'Stonebridge, Grand Park & Red Point',
    zip: 'ZIP 89138 · New Construction',
    architecture: 'Modern New-Build Collections & Rooftop Decks',
    summary:
      'Summerlin West’s newest residential villages offering contemporary architectural lines, multi-slide glass doors, energy-efficient envelopes, and builder incentives.',
    highlights: [
      'Independent buyer representation on builder tours',
      'Modern desert-contemporary floor plans & casitas',
      'Direct trail and park expansion along the western edge',
    ],
    imageId: 'service-new-construction',
  },
  {
    name: 'Sun City Summerlin & Del Webb',
    zip: 'ZIPs 89134 / 89135 · 55+ Active Adult',
    architecture: 'Single-Story Resort & Golf Residences',
    summary:
      'Premier 55+ active adult living featuring single-story floor plans, multiple recreation centers, golf courses, social clubs, and low-maintenance desert yards.',
    highlights: [
      'Single-story layouts with mountain and golf views',
      'Dedicated recreation centers, pools & clubs',
      'Full 55+ representation verified on our Google Profile',
    ],
    imageId: 'village-sun-city-del-webb',
  },
];

export default function VillagesPage() {
  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-villages"
        eyebrow={`Village Advisory · ${BUSINESS.gbpTitle}`}
        title="Luxury Villages of Summerlin & Summerlin West"
        subtitle="Compare guard-gated custom estates, championship golf clubs, new construction collections, and 55+ active adult communities between the 215 Beltway and Red Rock Canyon."
      >
        <div className="flex flex-wrap justify-center gap-3 text-xs font-semibold uppercase tracking-[0.14em]">
          <span className="rounded-full border border-[#d8c58e]/50 bg-[#0b1226]/70 px-4 py-2 text-[#d8c58e]">
            The Ridges &amp; Red Rock CC
          </span>
          <span className="rounded-full border border-white/25 bg-[#0b1226]/70 px-4 py-2 text-white">
            Stonebridge &amp; Grand Park
          </span>
          <span className="rounded-full border border-white/25 bg-[#0b1226]/70 px-4 py-2 text-white">
            ZIPs 89134 · 89135 · 89138 · 89144
          </span>
        </div>
      </PageHero>

      {/* Signature Villages Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
              Communities we serve
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
              Explore Six Flagship Summerlin Communities
            </h2>
          </div>
          <Link
            href="/summerlin-west-villages-comparison"
            prefetch={false}
            className="inline-flex items-center gap-2 rounded-lg border border-[#0b1226]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1226] transition hover:bg-[#0b1226] hover:text-white"
          >
            Side-by-Side Comparison Matrix
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {VILLAGES.map((village) => {
            const meta = imageMeta(village.imageId);
            return (
              <article
                key={village.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#c6a769]/40 bg-white shadow-md transition hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] w-full bg-[#0b1226]">
                  <Image
                    src={imageSrc(village.imageId)}
                    alt={meta.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8f6c2e]">
                      {village.zip}
                    </span>
                    <span className="text-xs font-medium text-[#475569]">
                      {village.architecture}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl text-[#0b1226]">
                    {village.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {village.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-[#334155]">
                    {village.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6c2e]"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-5">
                    <a
                      href={BUSINESS.realScoutMapSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b1226] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#131e3a]"
                    >
                      View homes for sale
                      <ExternalLink className="h-3.5 w-3.5 text-[#d8c58e]" aria-hidden />
                    </a>
                    <a
                      href={BUSINESS.gbpAppointmentUrl}
                      data-calendly-popup="page"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border border-[#c6a769]/60 px-4 py-2 text-xs font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
                    >
                      Schedule Village Tour
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Geographic Overview */}
      <section className="border-t border-[#c6a769]/25 bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
            Geographic Orientation · West Las Vegas
          </p>
          <h2 className="mt-2 mb-3 font-serif text-3xl text-[#0b1226] md:text-4xl">
            Summerlin West Boundaries &amp; Master Plan Coverage
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-sm text-[#475569] md:text-base">
            Golf, dining, and Red Rock trails beside these villages are listed in
            the{' '}
            <Link
              href="/amenities"
              prefetch={false}
              className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
            >
              Summerlin West amenities guide
            </Link>
            .
          </p>
          <SectionImage
            imageId="section-red-rock"
            caption="Summerlin West rises between the 215 Beltway and Red Rock Canyon National Conservation Area."
            className="mb-8"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#c6a769]/35 bg-[#faf8f4] p-6 text-left">
              <h3 className="mb-3 font-serif text-xl text-[#0b1226]">
                Primary Geographic Boundaries
              </h3>
              <ul className="space-y-2 text-sm text-[#334155]">
                <li>
                  <strong className="text-[#0b1226]">North Corridor:</strong>{' '}
                  Far Hills Avenue &amp; Summerlin Parkway
                </li>
                <li>
                  <strong className="text-[#0b1226]">South Corridor:</strong>{' '}
                  West Charleston Boulevard (SR 159) &amp; Flamingo
                </li>
                <li>
                  <strong className="text-[#0b1226]">East Border:</strong> Bruce
                  Woodbury 215 Beltway
                </li>
                <li>
                  <strong className="text-[#0b1226]">West Rim:</strong> Red Rock
                  Canyon National Conservation Area
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-[#c6a769]/35 bg-[#faf8f4] p-6 text-left">
              <h3 className="mb-3 font-serif text-xl text-[#0b1226]">
                Areas and ZIP codes we serve
              </h3>
              <ul className="space-y-2 text-sm text-[#334155]">
                <li>
                  <strong className="text-[#0b1226]">Core ZIP Codes:</strong>{' '}
                  {BUSINESS.serviceZipCodes.join(', ')}
                </li>
                <li>
                  <strong className="text-[#0b1226]">Master Plan Scale:</strong>{' '}
                  22,500-acre Summerlin master-planned community
                </li>
                <li>
                  <strong className="text-[#0b1226]">Service Area:</strong>{' '}
                  Summerlin West, Las Vegas, Henderson, and Clark County
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Valuation & Village Search */}
      <section className="border-t border-[#c6a769]/25 bg-[#f2efe9] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
              Compare Village Values &amp; Filter homes for sale
            </h2>
            <p className="mt-3 text-sm text-[#475569] md:text-base">
              Run an instant address valuation or filter Summerlin West listings
              by village, square footage, and price tier.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
              <h3 className="mb-4 font-serif text-2xl text-[#0b1226]">
                Village Home Value Estimator
              </h3>
              <SectionImage
                imageId="h3-cma-review"
                caption="Start with the homes for sale, then ask Dr. Jan for recent sales on that street."
                className="mb-6"
              />
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-home-value agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-home-value>`,
                }}
              />
            </div>

            <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
              <h3 className="mb-4 font-serif text-2xl text-[#0b1226]">
                Search Summerlin homes for sale
              </h3>
              <SectionImage
                imageId="h3-village-park"
                caption="Search active listings across The Ridges, Red Rock CC, Paseos, and Stonebridge."
                className="mb-6"
              />
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-advanced-search agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-advanced-search>`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Fit Grid */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Match Your Village to Daily Priorities
          </h2>
          <HeadingPhotoGrid
            items={[
              {
                imageId: 'section-golf',
                heading: 'Championship Golf & Guard Gates',
                text: 'The Ridges and Red Rock Country Club pair custom architecture with private clubs, golf frontage, and 24/7 guard gates.',
              },
              {
                imageId: 'section-new-construction',
                heading: 'New Construction & Modern Glass',
                text: 'Stonebridge, Grand Park, and Red Point deliver newly built contemporary floor plans with energy-efficient systems.',
              },
              {
                imageId: 'red-rock-panoramic-2',
                heading: 'Direct Trail & Park Connectivity',
                text: 'The Paseos and The Crossing link residential blocks directly to Summerlin’s 200+ mile paved trail system.',
              },
            ]}
          />
        </div>
      </section>

      <ImageCta
        imageId="village-the-ridges"
        title="Tour Two or Three Summerlin Villages Side by Side"
        subtitle={`Call ${BUSINESS.phoneDisplay} to compare active listings, HOA/SID schedules, and lot orientations across Summerlin West with ${BUSINESS.agentName}.`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{
          href: gbpProfileHref(),
          label: 'See us on Google',
          external: true,
        }}
      />
    </div>
  );
}
