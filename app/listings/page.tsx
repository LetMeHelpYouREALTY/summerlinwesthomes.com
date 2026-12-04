'use client';

import { ExternalLink, Filter, Home, Search } from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

export default function ListingsPage() {
  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-listings"
        eyebrow={`Las Vegas REALTORS® MLS · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Luxury Homes & Live MLS Listings"
        subtitle="Browse real-time residences across The Ridges, Red Rock Country Club, The Paseos, Stonebridge, Sun City, and Del Webb across ZIPs 89134–89144."
      >
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href={BUSINESS.realScoutMapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#d8c58e] px-6 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
          >
            <Search className="h-4 w-4" aria-hidden />
            Open Full Interactive Map
          </a>
          <a
            href={BUSINESS.realScoutOnboardingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1226]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Set Up Instant Listing Alerts
          </a>
        </div>
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14">
        {/* Live Luxury Office Inventory */}
        <section className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md md:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Live MLS Feed · Updated Continuously
            </p>
            <h2 className="mt-1 flex items-center gap-2 font-serif text-3xl text-[#0b1226]">
              <Home className="h-6 w-6 text-[#8f6c2e]" aria-hidden />
              Active Summerlin West &amp; Luxury Residences
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Filter active single-family estates, townhomes, and luxury homes
              from $500,000 to $5,000,000+.
            </p>
          </div>
          <SectionImage
            imageId="service-luxury-buying"
            caption="Shortlist residences online, then schedule private showings directly with Dr. Jan Duffy."
            className="mb-8"
          />
          <div
            dangerouslySetInnerHTML={{
              __html: `<realscout-office-listings agent-encoded-id="${BUSINESS.realScoutAgentId}" sort-order="NEWEST" listing-status="For Sale" property-types="SFR,MF,TC" price-min="500000" price-max="5000000" show-filters="true" show-sort="true" show-pagination="true"></realscout-office-listings>`,
            }}
          />
        </section>

        {/* Search & Valuation Dual Panel */}
        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
            <h2 className="mb-3 flex items-center gap-2 font-serif text-2xl text-[#0b1226]">
              <Filter className="h-5 w-5 text-[#8f6c2e]" aria-hidden />
              Custom MLS Property Filters
            </h2>
            <SectionImage
              imageId="hero-search"
              caption="Narrow active homes by village, square footage, garage bays, and price."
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
              Check Your Current Home’s Equity Before You Buy
            </h2>
            <SectionImage
              imageId="h3-bedroom"
              caption="Coordinate selling your current residence with purchasing in Summerlin West."
              className="mb-6"
            />
            <div
              dangerouslySetInnerHTML={{
                __html: `<realscout-home-value agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-home-value>`,
              }}
            />
          </div>
        </section>

        {/* Buyer Insights */}
        <section className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-3xl text-[#0b1226]">
            How to Evaluate Summerlin Luxury Listings With Discipline
          </h2>
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-[#475569] md:text-base">
            Asking prices only tell part of the story in Summerlin West. Before
            touring or writing an offer, {BUSINESS.agentName} compares every
            listing against closed 90-day village comps, lot orientation, and
            full HOA / SID-LID schedules.
          </p>
          <HeadingPhotoGrid
            items={[
              {
                imageId: 'market-luxury-sunset',
                heading: 'Closed-Sale Price Positioning',
                text: 'Benchmark asking prices against actual closed square-footage comps in the same subdivision to identify genuine value.',
              },
              {
                imageId: 'village-the-ridges',
                heading: 'Lot Orientation & View Protection',
                text: 'Inspect western sun exposure, backing privacy, and unobstructed Red Rock Canyon sightlines on site.',
              },
              {
                imageId: 'h3-entry',
                heading: 'HOA, Guard Gate & SID/LID Clarity',
                text: 'Confirm master association dues, sub-HOA reserves, and remaining SID/LID balances prior to offer submission.',
              },
            ]}
          />
        </section>
      </div>

      <ImageCta
        imageId="h3-sold-home"
        title="Ready to Tour Shortlisted Summerlin West Homes?"
        subtitle={`Call ${BUSINESS.phoneDisplay} daily 8:00 AM–8:00 PM or connect via our verified Google Business Profile.`}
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
