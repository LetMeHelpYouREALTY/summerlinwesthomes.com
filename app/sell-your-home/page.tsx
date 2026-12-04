'use client';

import { ShieldCheck } from 'lucide-react';
import CalendlyInlineSection from '@/components/calendly-inline-section';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

export default function SellYourHomePage() {
  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-sell"
        eyebrow={`Luxury Listing Representation · ${BUSINESS.gbpTitle}`}
        title="Sell Your Summerlin West Home for Maximum Value"
        subtitle="Pricing from recent sales, architectural photography, sharing the home on luxury listing sites, and a secure lockbox."
      />

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14">
        {/* Instant Home Value + Seller Equity Check */}
        <section className="grid items-start gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Step 1 · Baseline Valuation
            </p>
            <h2 className="mt-1 mb-3 font-serif text-3xl text-[#0b1226]">
              Estimate Your Summerlin West Home Value
            </h2>
            <p className="mb-6 text-sm text-[#475569]">
              Start with an instant RealScout equity estimate, then pair it with
              Dr. Jan Duffy’s street-level comparative market analysis covering
              upgrades, lot view, and closed village sales.
            </p>
            <SectionImage
              imageId="service-luxury-selling"
              caption="Architectural presentation paired with closed-comp pricing across Summerlin West."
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
              title="Book Your Private Listing Consultation"
              description={`Include your Summerlin address so ${BUSINESS.agentName} pulls homes that sold in that village and an estimate of what you would take home, before your 30-minute call.`}
            />
          </div>
        </section>

        {/* Listing Advantage Pillars */}
        <section className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-10">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Berkshire Hathaway HomeServices Nevada Properties
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
              Why Summerlin West Sellers Choose Dr. Jan Duffy
            </h2>
          </div>

          <HeadingPhotoGrid
            columns={2}
            items={[
              {
                imageId: 'h3-cma-review',
                heading: 'Street-Level Comp & Net-Sheet Modeling',
                text: 'Every price recommendation is anchored to 90-day closed sales, active competition, upgrades, and lot orientation in your exact subdivision.',
              },
              {
                imageId: 'h3-staging',
                heading: 'Editorial Staging & Twilight Photography',
                text: 'Pre-market punch lists, luxury staging coordination, drone Red Rock view framing, and architectural twilight imagery before the first day on the market.',
              },
              {
                imageId: 'h3-office',
                heading: 'Discreet Divorce, Probate & Executive Sales',
                text: 'Verified on our Google listing: calm, court-compliant representation for divorce, estate, probate, and confidential executive listings.',
              },
              {
                imageId: 'h3-closing-table',
                heading: 'Contract Negotiation & Showing Security',
                text: 'Every showing uses a secure lockbox, and the buyer is checked before they get private access.',
              },
            ]}
          />
        </section>

        {/* 6-Step Seller Playbook */}
        <section>
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Structured Launch Sequence
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
              The 6-Step Summerlin Luxury Selling Process
            </h2>
          </div>

          <HeadingPhotoGrid
            items={[
              {
                imageId: 'h3-consultation',
                heading: '1. On-Site Walkthrough & Timeline',
                text: 'Walk the residence together, align on your move timeline, and verify HOA fees, special tax bills, and required disclosures.',
              },
              {
                imageId: 'market-luxury-sunset',
                heading: '2. Village Pricing & Positioning',
                text: 'Analyze homes that sold in The Ridges, Red Rock CC, Paseos, or Sun City so your launch price captures qualified buyers in week one.',
              },
              {
                imageId: 'h3-kitchen',
                heading: '3. Prep, Staging & Luxury Media',
                text: 'Complete targeted high-ROI prep, architectural photography, 3D tours, and property brochures before the home is listed.',
              },
              {
                imageId: 'h3-showing',
                heading: '4. Syndication & Private Showings',
                text: 'The home goes on Las Vegas listing sites, Berkshire Hathaway luxury sites, and buyer alerts, with lockbox showings.',
              },
              {
                imageId: 'h3-sold-home',
                heading: '5. Negotiation Through Clean Closing',
                text: 'Evaluate buyer financing strength, appraisal buffers, inspection credits, and escrow milestones through recording day.',
              },
              {
                imageId: 'village-the-ridges',
                heading: '6. Coordinated Next-Home Transition',
                text: 'Moving within Summerlin or downsizing to Sun City / Del Webb? Align sale proceeds and purchase contingencies seamlessly.',
              },
            ]}
          />
        </section>

        {/* GBP SentriGuard & Verification Banner */}
        <section className="rounded-2xl border border-[#c6a769]/40 bg-[#0b1226] p-8 text-white shadow-lg">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c58e]">
                <ShieldCheck className="h-4 w-4" aria-hidden />
                How a listing is handled
              </div>
              <h3 className="mt-2 font-serif text-2xl text-white md:text-3xl">
                Private showings, recent sales, and one agent
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e2e8f0]">
                From secure lockbox records to direct communication
                with {BUSINESS.agentName} seven days a week, every detail of
                your sale is managed personally from the Summerlin office.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={telHref()}
                className="rounded-lg bg-[#d8c58e] px-5 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
              >
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={gbpProfileHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1226]"
              >
                See us on Google
              </a>
            </div>
          </div>
        </section>
      </div>

      <ImageCta
        imageId="hero-sell"
        title="Thinking About Selling in Summerlin West?"
        subtitle={`Call ${BUSINESS.phoneDisplay} for a private pricing conversation and an estimate of what you would take home.`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{ href: '/home-valuation', label: 'Instant Home Valuation' }}
      />
    </div>
  );
}
