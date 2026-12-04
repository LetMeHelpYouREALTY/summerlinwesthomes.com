'use client';

import React, { useEffect, useState } from 'react';
import {
  ExternalLink,
  MapPin,
  Search,
  Sliders,
} from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

const VILLAGES = [
  'The Ridges',
  'Red Rock Country Club',
  'The Paseos',
  'The Crossing',
  'Stonebridge',
  'Grand Park',
  'Red Point',
  'The Vistas',
  'Sun City Summerlin (55+)',
  'Del Webb at Lake Las Vegas / Summerlin (55+)',
];

const PROPERTY_TYPES = [
  'Single-Family Estate',
  'Guard-Gated Luxury Home',
  'Golf Course Residence',
  'New Construction',
  '55+ Active Adult Single-Story',
  'Luxury Townhome / Condo',
];

type SearchCriteria = {
  village: string;
  minPrice: string;
  minBeds: string;
  propertyType: string;
};

const DEFAULT_CRITERIA: SearchCriteria = {
  village: '',
  minPrice: '500000',
  minBeds: '',
  propertyType: '',
};

function realScoutPropertyTypes(propertyType: string): string {
  if (propertyType === 'Luxury Townhome / Condo') return 'TC,MF';
  if (propertyType) return 'SFR';
  return 'SFR,MF,TC';
}

function matchOption(options: string[], query: string): string {
  const needle = query.trim().toLowerCase();
  if (!needle) return '';
  return (
    options.find((option) => option.toLowerCase().includes(needle)) ?? ''
  );
}

export default function PropertySearchClient() {
  const [searchParams, setSearchParams] =
    useState<SearchCriteria>(DEFAULT_CRITERIA);
  const [appliedCriteria, setAppliedCriteria] =
    useState<SearchCriteria>(DEFAULT_CRITERIA);

  const [filters, setFilters] = useState({
    showFilters: false,
    golfCourse: false,
    guardGated: false,
    redRockViews: false,
    newConstruction: false,
    pool: false,
    singleStory: false,
  });

  const [searchSubmitted, setSearchSubmitted] = useState(false);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q');
    if (!query) return;
    const village = matchOption(VILLAGES, query);
    const propertyType = matchOption(PROPERTY_TYPES, query);
    if (!village && !propertyType) return;
    const next = { ...DEFAULT_CRITERIA, village, propertyType };
    setSearchParams(next);
    setAppliedCriteria(next);
    setSearchSubmitted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedCriteria(searchParams);
    setSearchSubmitted(true);
    window.requestAnimationFrame(() => {
      const el =
        document.getElementById('active-criteria-banner') ??
        document.getElementById('live-mls-results');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const updateSearchParam = (key: string, value: string) => {
    setSearchParams((prev) => ({ ...prev, [key]: value }));
  };

  const activeFeatureTags = [
    filters.golfCourse && 'Golf Course',
    filters.guardGated && 'Guard-Gated',
    filters.redRockViews && 'Red Rock Views',
    filters.newConstruction && 'New Construction',
    filters.pool && 'Resort Pool',
    filters.singleStory && 'Single-Story',
  ].filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-search"
        eyebrow={`Live MLS Property Search · ${BUSINESS.gbpTitle}`}
        title="Search Summerlin West & Luxury Las Vegas Homes"
        subtitle="Filter live Las Vegas REALTORS® MLS inventory across The Ridges, Red Rock Country Club, The Paseos, Stonebridge, Sun City, and Del Webb."
      >
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href={BUSINESS.realScoutMapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#d8c58e] px-6 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
          >
            <Search className="h-4 w-4" aria-hidden />
            Launch Full RealScout Map
          </a>
          <a
            href={BUSINESS.realScoutOnboardingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1226]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Create Instant Alert Feed
          </a>
        </div>
      </PageHero>

      {/* Interactive Luxury Criteria Builder */}
      <section className="relative z-20 -mt-8 px-4">
        <div className="mx-auto max-w-6xl">
          <form
            onSubmit={handleSearch}
            className="rounded-2xl border border-[#c6a769]/45 bg-white p-6 shadow-xl md:p-8"
          >
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="search-village"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]"
                >
                  Summerlin Village
                </label>
                <select
                  id="search-village"
                  value={searchParams.village}
                  onChange={(e) => updateSearchParam('village', e.target.value)}
                  className="w-full rounded-lg border border-[#c6a769]/45 bg-white px-3 py-2.5 text-sm font-medium text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                >
                  <option value="">All Summerlin Villages</option>
                  {VILLAGES.map((village) => (
                    <option key={village} value={village}>
                      {village}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="search-min-price"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]"
                >
                  Minimum Price
                </label>
                <select
                  id="search-min-price"
                  value={searchParams.minPrice}
                  onChange={(e) => updateSearchParam('minPrice', e.target.value)}
                  className="w-full rounded-lg border border-[#c6a769]/45 bg-white px-3 py-2.5 text-sm font-medium text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                >
                  <option value="500000">$500,000+</option>
                  <option value="750000">$750,000+</option>
                  <option value="1000000">$1,000,000+</option>
                  <option value="1500000">$1,500,000+</option>
                  <option value="2500000">$2,500,000+</option>
                  <option value="5000000">$5,000,000+</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="search-beds"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]"
                >
                  Minimum Bedrooms
                </label>
                <select
                  id="search-beds"
                  value={searchParams.minBeds}
                  onChange={(e) => updateSearchParam('minBeds', e.target.value)}
                  className="w-full rounded-lg border border-[#c6a769]/45 bg-white px-3 py-2.5 text-sm font-medium text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                >
                  <option value="">Any Bedrooms</option>
                  <option value="2">2+ Bedrooms</option>
                  <option value="3">3+ Bedrooms</option>
                  <option value="4">4+ Bedrooms</option>
                  <option value="5">5+ Bedrooms</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="search-type"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]"
                >
                  Property Style
                </label>
                <select
                  id="search-type"
                  value={searchParams.propertyType}
                  onChange={(e) =>
                    updateSearchParam('propertyType', e.target.value)
                  }
                  className="w-full rounded-lg border border-[#c6a769]/45 bg-white px-3 py-2.5 text-sm font-medium text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                >
                  <option value="">All Property Styles</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    showFilters: !prev.showFilters,
                  }))
                }
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#8f6c2e] hover:text-[#0b1226]"
              >
                <Sliders className="h-4 w-4" aria-hidden />
                <span>
                  {filters.showFilters
                    ? 'Hide Lifestyle Filters'
                    : 'Show Lifestyle Filters (Golf, Guard-Gated, Pool, 1-Story)'}
                </span>
              </button>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0b1226] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#131e3a]"
                >
                  <Search className="h-4 w-4 text-[#d8c58e]" aria-hidden />
                  Apply &amp; View Live MLS
                </button>
                <a
                  href={BUSINESS.realScoutMapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#c6a769]/60 px-5 py-2.5 text-sm font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
                >
                  Open Interactive Map
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>

            {filters.showFilters && (
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#faf8f4] p-4 sm:grid-cols-3 lg:grid-cols-6">
                {(
                  [
                    ['golfCourse', 'Golf Course'],
                    ['guardGated', 'Guard-Gated'],
                    ['redRockViews', 'Red Rock Views'],
                    ['newConstruction', 'New Construction'],
                    ['pool', 'Resort Pool'],
                    ['singleStory', 'Single-Story'],
                  ] as const
                ).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex items-center gap-2 text-xs font-medium text-[#0b1226]"
                  >
                    <input
                      type="checkbox"
                      checked={filters[key]}
                      onChange={(e) =>
                        setFilters((prev) => ({
                          ...prev,
                          [key]: e.target.checked,
                        }))
                      }
                      className="rounded border-[#c6a769] text-[#0b1226] focus:ring-[#c6a769]"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            )}

            {searchSubmitted && (
              <div
                id="active-criteria-banner"
                className="mt-5 flex scroll-mt-36 flex-col justify-between gap-4 rounded-xl border border-[#c6a769]/45 bg-[#0b1226] p-4 text-sm text-white sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold text-[#d8c58e]">
                    Active Search Criteria Applied
                  </p>
                  <p className="mt-0.5 text-xs text-[#e2e8f0]">
                    {appliedCriteria.village || 'All Summerlin Villages'} · Min $
                    {Number(appliedCriteria.minPrice).toLocaleString()}
                    {appliedCriteria.minBeds
                      ? ` · ${appliedCriteria.minBeds}+ Beds`
                      : ''}
                    {appliedCriteria.propertyType
                      ? ` · ${appliedCriteria.propertyType}`
                      : ''}
                    {activeFeatureTags.length > 0
                      ? ` · ${activeFeatureTags.join(', ')}`
                      : ''}
                  </p>
                  <p className="mt-1 text-xs text-[#cbd5e1]">
                    The live feed below applies your price range and property
                    type. Village, bedroom, and lifestyle preferences are refined
                    in the RealScout map or with Dr. Jan.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={BUSINESS.realScoutMapSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-[#d8c58e] px-4 py-2 text-xs font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
                  >
                    Open in RealScout Map
                  </a>
                  <a
                    href={telHref()}
                    className="rounded-lg border border-white/35 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-[#0b1226]"
                  >
                    Send Criteria to Dr. Jan
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Live MLS Results */}
      <section
        id="live-mls-results"
        className="mx-auto max-w-6xl scroll-mt-36 px-4 py-14"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              RealScout Live MLS Feed
            </p>
            <h2 className="mt-1 font-serif text-3xl text-[#0b1226] md:text-4xl">
              Active Summerlin West Residences
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#475569]">
            <MapPin className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
            ZIPs {BUSINESS.serviceZipCodes.join(', ')}
          </div>
        </div>

        <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md md:p-8">
          <div
            dangerouslySetInnerHTML={{
              __html: `<realscout-office-listings agent-encoded-id="${BUSINESS.realScoutAgentId}" sort-order="NEWEST" listing-status="For Sale" property-types="${realScoutPropertyTypes(appliedCriteria.propertyType)}" price-min="${appliedCriteria.minPrice || '500000'}" show-filters="true" show-sort="true" show-pagination="true"></realscout-office-listings>`,
            }}
          />
        </div>
      </section>

      {/* Dual Advanced Search + Equity Check */}
      <section className="border-t border-[#c6a769]/25 bg-[#f2efe9] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
              <h2 className="mb-3 font-serif text-2xl text-[#0b1226]">
                RealScout Interactive MLS Search
              </h2>
              <SectionImage
                imageId="service-luxury-buying"
                caption="Refine Summerlin West results by school zone, square footage, and lot size."
                className="mb-6"
              />
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-advanced-search agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-advanced-search>`,
                }}
              />
            </div>

            <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
              <h2 className="mb-3 font-serif text-2xl text-[#0b1226]">
                Check Your Current Home’s Equity
              </h2>
              <SectionImage
                imageId="h3-cma-review"
                caption="Coordinate selling and purchasing seamlessly with Dr. Jan Duffy."
                className="mb-6"
              />
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-home-value agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-home-value>`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search by Specialty */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Popular Summerlin Search Categories
          </h2>
          <HeadingPhotoGrid
            items={[
              {
                imageId: 'village-the-ridges',
                heading: 'Guard-Gated & Custom Estates',
                text: 'The Ridges, The Summit Club, and Red Rock Country Club estates with unobstructed Red Rock Canyon views.',
              },
              {
                imageId: 'service-new-construction',
                heading: 'New Construction Collections',
                text: 'Stonebridge, Grand Park, and Red Point modern floor plans with independent buyer representation.',
              },
              {
                imageId: 'village-sun-city-del-webb',
                heading: '55+ Active Adult Single-Story',
                text: 'Sun City Summerlin and Del Webb residences with resort recreation centers, golf, and desert landscaping.',
              },
            ]}
          />
        </div>
      </section>

      <ImageCta
        imageId="hero-listings"
        title="Shortlist Your Favorites — Then Tour in Person"
        subtitle={`Call ${BUSINESS.phoneDisplay} daily 8:00 AM–8:00 PM or connect via ${BUSINESS.gbpName} on Google.`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{
          href: gbpProfileHref(),
          label: 'Google Business Profile',
          external: true,
        }}
      />
    </div>
  );
}
