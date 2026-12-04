'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Calculator,
  CheckCircle,
  FileText,
  Home,
  Search,
} from 'lucide-react';
import CalendlyInlineSection from '@/components/calendly-inline-section';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';
import { imageMeta, imageSrc, type SiteImageId } from '@/lib/images';

const TABS = [
  { id: 'overview', label: 'Overview & 6 Steps', icon: Home },
  { id: 'search', label: 'Home and builder tours', icon: Search },
  { id: 'financing', label: 'Financing & Jumbo', icon: Calculator },
  { id: 'closing', label: 'Escrow & Closing', icon: FileText },
] as const;

const BUYING_STEPS = [
  {
    step: 1,
    title: 'Financing Strategy & Pre-Approval',
    description:
      'Clarify conventional, jumbo, VA, or cash proof-of-funds terms before touring guard-gated properties.',
    details: [
      'Assemble W-2s, tax returns, asset statements, or proof of funds',
      'Compare jumbo vs. conventional rates and reserve requirements',
      'Include the Summerlin master HOA, the village HOA, and any special tax bill in the monthly payment',
    ],
  },
  {
    step: 2,
    title: 'Village & Architecture Match',
    description:
      'Narrow down by guard gates, lot views, commute corridors, new construction, or 55+ single-story design.',
    details: [
      'Compare The Ridges, Red Rock CC, The Paseos, The Crossing, Stonebridge & Sun City',
      'Check lot orientation (west vs. north/east backyard sun exposure)',
      'Verify CCSD school zoning and peak-hour 215 Beltway drive times',
    ],
  },
  {
    step: 3,
    title: 'Private Showings & New-Build Registration',
    description:
      'Tour curated resales and have Dr. Jan Duffy accompany you on your first visit to every builder model gallery.',
    details: [
      'Get an alert when a matching home is listed, including homes not on the big search sites',
      'Register independent buyer representation prior to builder model sign-in',
      'Compare builder incentives, lot premiums, and design-center upgrades',
    ],
  },
  {
    step: 4,
    title: 'Data-Driven Offer & Negotiation',
    description:
      'Anchor every offer in homes that sold in that village in the last 90 days, condition adjustments, and clean contract terms.',
    details: [
      'Review comparable closed sales in the exact subdivision',
      'Structure earnest money, inspection windows, and appraisal protections',
      'Ask for credits from the seller, help with the interest rate, or repair credits',
    ],
  },
  {
    step: 5,
    title: 'Inspection, Disclosures & HOA Review',
    description:
      'Protect your investment with thorough physical inspection and statutory Nevada HOA resale package review.',
    details: [
      'Complete general, roof, pool, HVAC, and sewer scope inspections',
      'Review Nevada 5-day HOA resale package, CC&Rs, budgets, and reserve studies',
      'Verify any any special tax still owed, and how it transfers',
    ],
  },
  {
    step: 6,
    title: 'Final Walkthrough & Key Handover',
    description:
      'Confirm agreed repairs, complete Nevada title signing, and receive keys upon Clark County recording.',
    details: [
      'Verify closing disclosure figures with lender and escrow officer',
      'Inspect property condition at final walkthrough',
      'Record deed in Clark County and transition utilities & gate transponders',
    ],
  },
];

const FINANCING_OPTIONS: Array<{
  type: string;
  description: string;
  pros: string[];
  considerations: string[];
  bestFor: string;
  imageId: SiteImageId;
}> = [
  {
    type: 'Jumbo Luxury Mortgage',
    imageId: 'village-the-ridges',
    description:
      'Tailored for custom estates and luxury homes exceeding conforming Clark County loan limits.',
    pros: [
      'Supports $1M–$5M+ acquisitions',
      'Fixed and portfolio ARM structures',
      'Asset-depletion options for high-net-worth buyers',
    ],
    considerations: [
      'Higher liquidity/reserve verification',
      'Stricter appraisal review on custom estates',
    ],
    bestFor: 'Buyers purchasing in The Ridges, Red Rock CC, or custom enclaves',
  },
  {
    type: 'Conventional Mortgage',
    imageId: 'h3-sold-home',
    description:
      'Standard financing with competitive rates and flexible down payment structures.',
    pros: [
      'No private mortgage insurance at 20% down',
      'Fast underwriting for strong offers',
      'Broad property eligibility across Summerlin',
    ],
    considerations: [
      'Conforming loan limits apply',
      'Stronger credit scores unlock optimal pricing',
    ],
    bestFor: 'Primary residence and move-up Summerlin West buyers',
  },
  {
    type: 'VA Home Loan',
    imageId: 'village-the-paseos',
    description:
      'Zero-down financing backed by the U.S. Department of Veterans Affairs for eligible service members.',
    pros: [
      '0% down payment up to lender entitlement limits',
      'No monthly PMI',
      'Competitive interest rates',
    ],
    considerations: [
      'VA funding fee unless exempt',
      'Property must satisfy VA minimum property standards',
    ],
    bestFor: 'Veterans, active-duty military, and eligible surviving spouses',
  },
  {
    type: 'Cash & Bridge / 1031 Exchange',
    imageId: 'service-investment-advisory',
    description:
      'Streamlined acquisition for relocating equity buyers, 55+ downsizers, and investment portfolios.',
    pros: [
      'Fastest closing timelines (7–14 days)',
      'Zero financing contingency',
      'Strong leverage on luxury negotiations',
    ],
    considerations: [
      'Coordinate 1031 qualified intermediary timelines early',
      'Confirm proof-of-funds letter before offer submission',
    ],
    bestFor: 'Relocation cash buyers, 55+ movers, and investment acquisitions',
  },
];

const CLOSING_COSTS = [
  {
    item: 'Loan Origination & Underwriting',
    typical: '$1,000 – $3,000',
    description: 'Lender processing and underwriting (financed deals)',
  },
  {
    item: 'Appraisal & Luxury Valuation',
    typical: '$550 – $1,200',
    description: 'Independent lender valuation (higher on custom estates)',
  },
  {
    item: 'Title Insurance & Nevada Escrow',
    typical: '$1,500 – $3,500',
    description: 'Title protection and third-party Nevada escrow settlement',
  },
  {
    item: 'Clark County Transfer & Recording',
    typical: 'Statutorily scaled',
    description: 'Clark County Real Property Transfer Tax (RPTT) & deed recording',
  },
  {
    item: 'Inspections (Home, Pool, Roof, Sewer)',
    typical: '$500 – $1,200',
    description: 'Comprehensive physical due diligence during inspection window',
  },
  {
    item: 'HOA Capital Contribution & Prorations',
    typical: 'Varies by village',
    description: 'Summerlin master & sub-HOA transfer/reserve fees',
  },
];

export default function BuyingGuidePage() {
  const [activeTab, setActiveTab] = useState<string>('overview');

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-buying"
        eyebrow={`Buyer Representation · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Luxury Home Buying Guide"
        subtitle="From pre-approval and new-construction builder representation to Nevada HOA review, a check of special tax bills, and disciplined offer negotiation."
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14">
        {/* Live MLS Search Panel */}
        <section className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md md:p-8">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Homes for sale right now
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
              Search Active Summerlin West Homes as You Plan
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Filter current resale and new-build listings before booking your
              private buyer strategy call.
            </p>
          </div>
          <SectionImage
            imageId="service-luxury-buying"
            caption="Shortlist live listings, then tour neighborhoods side by side with Dr. Jan Duffy."
            className="mx-auto mb-8 max-w-4xl"
          />
          <div className="flex justify-center">
            <div
              dangerouslySetInnerHTML={{
                __html: `<realscout-advanced-search agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-advanced-search>`,
              }}
            />
          </div>
        </section>

        {/* Tab Navigation */}
        <div>
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? 'bg-[#0b1226] text-[#d8c58e] shadow-sm'
                      : 'border border-[#c6a769]/40 bg-white text-[#0b1226] hover:border-[#0b1226]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-12">
              <section className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
                <h2 className="mb-6 font-serif text-3xl text-[#0b1226]">
                  The 6-Step Summerlin West Acquisition Roadmap
                </h2>
                <HeadingPhotoGrid
                  columns={2}
                  items={[
                    {
                      imageId: 'h3-cma-review',
                      heading: '1. Pre-Approval & Cash Readiness',
                      text: 'Clarify jumbo, conventional, VA, or cash terms before entering guard-gated communities.',
                    },
                    {
                      imageId: 'village-red-rock-cc',
                      heading: '2. Village & Lot Alignment',
                      text: 'Compare The Ridges, Red Rock CC, The Paseos, Stonebridge, and Sun City / Del Webb.',
                    },
                    {
                      imageId: 'service-new-construction',
                      heading: '3. Resale & New-Build Tours',
                      text: 'Tour curated homes for sale and register independent buyer representation at every builder gallery.',
                    },
                    {
                      imageId: 'h3-showing',
                      heading: '4. Offer Strategy & Negotiation',
                      text: 'Base every offer on homes that sold in that village in the last 90 days, credits from the seller, and a clear timeline.',
                    },
                    {
                      imageId: 'h3-entry',
                      heading: '5. Inspection, HOA fees and special taxes',
                      text: 'Complete full physical inspections and Nevada’s statutory 5-day HOA resale package review.',
                    },
                    {
                      imageId: 'h3-buyer-keys',
                      heading: '6. Walkthrough, Recording & Keys',
                      text: 'Finalize title, complete your walkthrough, and receive keys upon Clark County recording.',
                    },
                  ]}
                />
              </section>
            </div>
          )}

          {activeTab === 'search' && (
            <section className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
              <h2 className="mb-4 font-serif text-3xl text-[#0b1226]">
                How to Tour Resales &amp; New Construction Effectively
              </h2>
              <SectionImage
                imageId="service-new-construction"
                caption="Bring independent buyer representation on your very first visit to Summerlin West new-home builders."
                className="mb-8"
              />
              <div className="space-y-6">
                {BUYING_STEPS.slice(1, 4).map((step) => (
                  <div
                    key={step.step}
                    className="border-l-4 border-[#c6a769] pl-5"
                  >
                    <h3 className="font-serif text-xl text-[#0b1226]">
                      Step {step.step}: {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#475569]">
                      {step.description}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-[#334155]">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <CheckCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6c2e]"
                            aria-hidden
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'financing' && (
            <section className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
              <h2 className="mb-4 font-serif text-3xl text-[#0b1226]">
                Financing Structures for Summerlin Luxury &amp; Move-Up Homes
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {FINANCING_OPTIONS.map((option) => (
                  <div
                    key={option.type}
                    className="overflow-hidden rounded-xl border border-[#c6a769]/35 bg-[#faf8f4]"
                  >
                    <div className="relative aspect-[16/9]">
                      <Image
                        src={imageSrc(option.imageId)}
                        alt={imageMeta(option.imageId).alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-xl text-[#0b1226]">
                        {option.type}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">
                        {option.description}
                      </p>
                      <ul className="mt-3 space-y-1 text-xs text-[#334155]">
                        {option.pros.map((pro) => (
                          <li key={pro} className="flex items-center gap-2">
                            <CheckCircle
                              className="h-3.5 w-3.5 shrink-0 text-[#8f6c2e]"
                              aria-hidden
                            />
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 rounded-lg bg-white px-3 py-2 text-xs font-medium text-[#0b1226]">
                        Ideal fit: {option.bestFor}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <h3 className="mb-4 font-serif text-2xl text-[#0b1226]">
                  Typical Clark County Buyer Closing Costs
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#c6a769]/40 text-left">
                        <th className="py-2.5 font-semibold text-[#0b1226]">
                          Cost Item
                        </th>
                        <th className="py-2.5 text-right font-semibold text-[#0b1226]">
                          Typical Range
                        </th>
                        <th className="py-2.5 pl-4 font-semibold text-[#0b1226]">
                          Notes
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {CLOSING_COSTS.map((cost) => (
                        <tr
                          key={cost.item}
                          className="border-b border-[#c6a769]/20"
                        >
                          <td className="py-2.5 font-medium text-[#0b1226]">
                            {cost.item}
                          </td>
                          <td className="py-2.5 text-right text-[#334155]">
                            {cost.typical}
                          </td>
                          <td className="py-2.5 pl-4 text-[#475569]">
                            {cost.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'closing' && (
            <section className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
              <h2 className="mb-4 font-serif text-3xl text-[#0b1226]">
                Nevada Escrow, HOA Review &amp; 30-Day Closing Timeline
              </h2>
              <SectionImage
                imageId="h3-closing-table"
                caption="Nevada transactions close through independent title and escrow companies."
                className="mb-8"
              />
              <div className="space-y-6">
                {BUYING_STEPS.slice(4, 6).map((step) => (
                  <div
                    key={step.step}
                    className="border-l-4 border-[#c6a769] pl-5"
                  >
                    <h3 className="font-serif text-xl text-[#0b1226]">
                      Step {step.step}: {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#475569]">
                      {step.description}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-[#334155]">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <CheckCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6c2e]"
                            aria-hidden
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <ImageCta
          imageId="village-sun-city-del-webb"
          title="Buying a Luxury Estate, New Build, or 55+ Home?"
          subtitle={`Call ${BUSINESS.phoneDisplay} or verify our 7 buyer & seller specialties on our Google listing.`}
          primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
          secondary={{
            href: gbpProfileHref(),
            label: 'See us on Google',
            external: true,
          }}
        />
      </div>

      <CalendlyInlineSection
        intent="buyer"
        title="Schedule Your 30-Minute Buyer Consultation"
        description={`Review Summerlin villages, builder incentives, financing options, and private touring dates directly with ${BUSINESS.agentName}.`}
      />
    </div>
  );
}
