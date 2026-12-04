'use client';

import { MapPin } from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

export default function MarketDataPage() {
  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-market"
        eyebrow={`Homes for sale · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Real Estate Market Data & Pricing Advisory"
        subtitle="Skip stale national averages. See homes for sale in Las Vegas, and ask Dr. Jan Duffy for recent sales in your village."
      />

      <div className="border-b border-[#c6a769]/25 bg-[#0b1226] px-4 py-3 text-center text-xs text-[#e2e8f0]">
        Data Integrity Standard: This page connects directly to current homes for sale
        and never publishes fabricated averages, stale ratios, or invented sales
        records.
      </div>

      {/* Live Valuation & Competition Analysis */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
            <h2 className="mb-3 font-serif text-2xl text-[#0b1226]">
              Instant Address Equity Check
            </h2>
            <SectionImage
              imageId="h3-cma-review"
              caption="Pair automated estimates with homes that sold in the last 90 days before pricing an offer or listing."
              className="mb-6"
            />
            <div
              dangerouslySetInnerHTML={{
                __html: `<realscout-home-value agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-home-value>`,
              }}
            />
          </div>

          <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
            <h2 className="mb-3 font-serif text-2xl text-[#0b1226]">
              Filter homes for sale
            </h2>
            <SectionImage
              imageId="service-investment-advisory"
              caption="Inspect real-time asking prices, days on market, and price reductions by village."
              className="mb-6"
            />
            <div
              dangerouslySetInnerHTML={{
                __html: `<realscout-advanced-search agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-advanced-search>`,
              }}
            />
          </div>
        </div>
      </section>

      {/* Four Metrics That Matter */}
      <section className="border-t border-[#c6a769]/25 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Subdivision-Level Analysis
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
              How We Analyze Summerlin West Market Conditions
            </h2>
          </div>

          <HeadingPhotoGrid
            columns={2}
            items={[
              {
                imageId: 'market-luxury-sunset',
                heading: 'How fast homes sell, by village',
                text: 'Homes in The Ridges sell on a different pace than new builds in Stonebridge or single-story homes in Sun City. We look at that street by street.',
              },
              {
                imageId: 'h3-sold-home',
                heading: 'Sales from the last 90 days',
                text: 'Sale price versus asking price, credits at closing, and price per square foot come from recent sales, on request.',
              },
              {
                imageId: 'service-new-construction',
                heading: 'New-Build Incentive Tracking',
                text: 'Watch for builders paying part of the interest rate, credits at closing, and finished homes they are ready to sell now.',
              },
              {
                imageId: 'h3-showing',
                heading: 'Investment & Rental Yield Consulting',
                text: 'Dr. Jan Duffy helps investors look at areas where values have held up, HOA rental rules, and how easy a home may be to sell later.',
              },
            ]}
          />
        </div>
      </section>

      {/* Geographic Coverage */}
      <section className="border-t border-[#c6a769]/25 bg-[#f2efe9] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Verified Geographic Coverage &amp; Corridors
          </h2>
          <HeadingPhotoGrid
            items={[
              {
                imageId: 'h3-beltway',
                heading: 'East Spine: 215 Beltway',
                text: 'Connects Summerlin West directly to Harry Reid Airport, the Strip, and Henderson.',
              },
              {
                imageId: 'h3-charleston',
                heading: 'Central Axis: W Charleston & Twain',
                text: 'Anchors Downtown Summerlin and the Summerlin office.',
              },
              {
                imageId: 'red-rock-panoramic-1',
                heading: 'Western Rim: Red Rock Canyon',
                text: 'Protected federal conservation boundary capping western supply and supporting long-term scarcity.',
              },
            ]}
          />

          <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-[#c6a769]/40 bg-white p-8 shadow-sm">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-3 font-serif text-xl text-[#0b1226]">
                  Primary Boundaries
                </h3>
                <ul className="space-y-2 text-sm text-[#334155]">
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                    <span>
                      <strong>North:</strong> Summerlin Parkway / Far Hills
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                    <span>
                      <strong>South:</strong> Charleston Blvd &amp; Flamingo
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                    <span>
                      <strong>East:</strong> Bruce Woodbury 215 Beltway
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                    <span>
                      <strong>West:</strong> Red Rock Canyon NCA
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-serif text-xl text-[#0b1226]">
                  ZIP codes and communities
                </h3>
                <ul className="space-y-2 text-sm text-[#334155]">
                  <li>
                    <strong>Core ZIPs:</strong>{' '}
                    {BUSINESS.serviceZipCodes.join(', ')}
                  </li>
                  <li>
                    <strong>Luxury Enclaves:</strong> The Ridges, Red Rock
                    Country Club, The Paseos, The Crossing, Stonebridge
                  </li>
                  <li>
                    <strong>55+ Active Adult:</strong> Sun City Summerlin &amp;
                    Del Webb
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ImageCta
        imageId="hero-market"
        title="Ask for recent sales in your village"
        subtitle={`Call ${BUSINESS.phoneDisplay} for current closed sales and active pricing in your exact Summerlin neighborhood.`}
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
