import Link from 'next/link';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

export default function SummerlinWestMarketSnapshotPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="market-luxury-sunset"
        eyebrow={`Subdivision Intelligence · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Luxury Market Snapshot"
        subtitle="A village-level guide to reading live Las Vegas REALTORS® MLS inventory, absorption velocity, and new-build vs. resale pricing across ZIPs 89135 and 89138."
      />

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-14">
        <SectionImage
          imageId="service-investment-advisory"
          caption="Anchor every Summerlin West offer or listing price in live closed MLS comps—never portal averages."
        />

        <HeadingPhotoGrid
          columns={2}
          items={[
            {
              imageId: 'hero-listings',
              heading: 'Village-by-Village Inventory Velocity',
              text: 'Guard-gated enclaves like The Ridges and Red Rock CC operate on distinct supply curves compared with newer phases in Stonebridge and Grand Park.',
            },
            {
              imageId: 'h3-buyer-keys',
              heading: 'Showing Activity & Negotiation Leverage',
              text: 'Freshly staged homes priced accurately against 90-day closed comps attract strong offers, while overpriced listings accumulate days on market.',
            },
            {
              imageId: 'h3-kitchen',
              heading: 'Upgrade & Lot-Orientation Premiums',
              text: 'Turnkey kitchens, pocketing glass walls, pools, and unobstructed Red Rock views create wide per-square-foot spreads within the same street.',
            },
            {
              imageId: 'h3-village-street',
              heading: 'Seasonal Timing & Launch Strategy',
              text: 'Relocation demand and winter/spring buyer traffic in Las Vegas shift absorption cadence—align launch timing with current village inventory.',
            },
          ]}
        />

        <div className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-3xl text-[#0b1226]">
            Reading Live Summerlin West Pricing Signals
          </h2>
          <SectionImage
            imageId="h3-cma-review"
            caption="Dr. Jan Duffy prepares street-level MLS comp packets prior to every tour or listing."
            className="mb-5"
          />
          <p className="text-sm leading-relaxed text-[#334155] md:text-base">
            Track three live indicators before writing an offer or setting a
            list price: active competing supply in your exact village, 90-day
            closed list-to-sale ratios, and seller concession trends. Together
            they show where buyers hold leverage and where speed wins.
          </p>
        </div>

        <div className="rounded-2xl border border-[#c6a769]/35 bg-[#f2efe9] p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-3xl text-[#0b1226]">
            New Construction vs. Resale Luxury Homes in Summerlin West
          </h2>
          <SectionImage
            imageId="service-new-construction"
            caption="Compare base prices, lot premiums, design-center upgrades, and SID/LID balances side by side."
            className="mb-5"
          />
          <p className="text-sm leading-relaxed text-[#334155] md:text-base">
            New homes in Stonebridge, Grand Park, and Red Point offer modern
            elevations, warranties, and builder financing incentives—while
            resale homes in The Ridges, Red Rock CC, and The Paseos often
            deliver completed backyard pools, mature landscaping, and immediate
            occupancy. Always compare total carrying cost including master HOA,
            sub-HOA, and any SID/LID assessment.
          </p>
        </div>

        <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-2xl text-[#0b1226]">
            Validate With Live MLS &amp; Verified GBP Advisory
          </h2>
          <p className="mb-6 text-sm text-[#475569] md:text-base">
            Pair this snapshot with real-time listings or call{' '}
            {BUSINESS.agentName} ({BUSINESS.license}) at{' '}
            {BUSINESS.phoneDisplay} for current village comps.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/market-data"
              className="rounded-lg bg-[#0b1226] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#131e3a]"
            >
              Open Live Market Data
            </Link>
            <Link
              href="/properties/search"
              className="rounded-lg border border-[#c6a769]/60 px-5 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
            >
              Search Live Listings
            </Link>
            <a
              href={gbpProfileHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#0b1226]/30 px-5 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#0b1226] hover:text-white"
            >
              Google Business Profile
            </a>
          </div>
        </div>
      </section>

      <ImageCta
        imageId="hero-market"
        title="Request a Current Summerlin West Comp Packet"
        subtitle={`Call ${BUSINESS.phoneDisplay} for live closed comps in your target village.`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{ href: '/home-valuation', label: 'Estimate Home Value' }}
      />
    </main>
  );
}
