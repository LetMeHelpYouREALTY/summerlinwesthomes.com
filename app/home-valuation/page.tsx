'use client';

import CalendlyInlineSection from '@/components/calendly-inline-section';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

export default function HomeValuationPage() {
  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-valuation"
        eyebrow={`What your home may be worth · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Home Valuation"
        subtitle="Pair an instant RealScout baseline estimate with a street-level comparison of recent sales from Dr. Jan Duffy—accounting for views, upgrades, and homes that sold in that village."
      />

      {/* Valuation Widget + Strategy Split */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Instant RealScout Estimate
            </p>
            <h2 className="mt-1 mb-3 font-serif text-3xl text-[#0b1226]">
              Check Your Current Home Value
            </h2>
            <p className="mb-6 text-sm text-[#475569]">
              Enter your Summerlin or Las Vegas address to see automated value
              range, then ask Dr. Jan to compare it with homes that actually sold.
            </p>
            <SectionImage
              imageId="h3-cma-review"
              caption="Automated estimates miss custom upgrades, lot premiums, and Red Rock view corridors."
              className="mb-6"
            />
            <div
              dangerouslySetInnerHTML={{
                __html: `<realscout-home-value agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-home-value>`,
              }}
            />
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#c6a769]/40 bg-white shadow-md">
            <CalendlyInlineSection
              intent="seller"
              title="Ask for a price based on recent sales"
              description={`Include your property address when booking so ${BUSINESS.agentName} prepares recent sales in that village, price per square foot, and an estimate of what you would take home before your call.`}
            />
          </div>
        </div>
      </section>

      {/* What Drives Valuation in Summerlin West */}
      <section className="border-t border-[#c6a769]/25 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Beyond Automated Algorithms
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
              What Actually Moves Value in Summerlin West
            </h2>
          </div>

          <HeadingPhotoGrid
            items={[
              {
                imageId: 'market-luxury-sunset',
                heading: 'View Corridor & Lot Orientation',
                text: 'Unobstructed Red Rock Canyon sightlines, golf frontage, and shaded afternoon backyards command distinct premiums that online algorithms miss.',
              },
              {
                imageId: 'service-luxury-selling',
                heading: 'Architectural Upgrades & Condition',
                text: 'Pocketing glass sliders, renovated culinary kitchens, resort pools, and single-story layouts shift buyer demand dramatically by village.',
              },
              {
                imageId: 'service-private-client-office',
                heading: 'Probate, Divorce & Estate Valuations',
                text: `Verified on our Google listing: confidential, defensible market valuations prepared for attorneys, estates, and relocating owners.`,
              },
            ]}
          />
        </div>
      </section>

      {/* Compare Active Competition */}
      <section className="border-t border-[#c6a769]/25 bg-[#f2efe9] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
            Compare Active Listings Competing With Your Home
          </h2>
          <p className="mt-2 mb-8 text-sm text-[#475569] md:text-base">
            Buyers evaluate your home against every active listing in your
            village. See other homes for sale below.
          </p>
          <SectionImage
            imageId="h3-pool-patio"
            caption="Review active luxury competition before finalizing your pricing and prep timeline."
            className="mb-8"
          />
          <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
            <div
              dangerouslySetInnerHTML={{
                __html: `<realscout-advanced-search agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-advanced-search>`,
              }}
            />
          </div>
        </div>
      </section>

      <ImageCta
        imageId="hero-valuation"
        title="Ready for an Exact Number on Your Summerlin Property?"
        subtitle={`Call ${BUSINESS.phoneDisplay} daily 8:00 AM–8:00 PM or visit our Google listing.`}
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
