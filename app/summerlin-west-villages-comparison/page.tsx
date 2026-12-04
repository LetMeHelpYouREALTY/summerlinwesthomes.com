import Link from 'next/link';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

const VILLAGE_ROWS = [
  {
    name: 'The Ridges',
    zip: '89135',
    architecture: 'Guard-gated custom desert-modern estates & Bear’s Best golf',
    fit: 'Ultra-luxury custom architecture, privacy, and panoramic Red Rock views',
  },
  {
    name: 'Red Rock Country Club',
    zip: '89135',
    architecture: 'Guard-gated golf estates around two Arnold Palmer courses',
    fit: 'Private golf, tennis, dining, and renovated luxury residences',
  },
  {
    name: 'The Paseos',
    zip: '89138',
    architecture: 'Contemporary Mediterranean & modern western-rim homes',
    fit: 'Direct access to Paseos Park, Fox Hill Park, and 200+ mile trails',
  },
  {
    name: 'The Crossing',
    zip: '89144',
    architecture: 'Mature tree-lined single-family homes near parkways',
    fit: 'Fast Summerlin Parkway / 215 access and proximity to Summerlin Hospital',
  },
  {
    name: 'Stonebridge & Grand Park',
    zip: '89138',
    architecture: 'Modern new-construction collections & rooftop decks',
    fit: 'Buyers seeking brand-new floor plans, warranties, and builder incentives',
  },
  {
    name: 'Sun City Summerlin & Del Webb',
    zip: '89134 / 89135',
    architecture: '55+ active adult single-story golf & resort residences',
    fit: 'Dedicated clubhouses, social clubs, golf courses, and low-maintenance yards',
  },
];

export default function SummerlinWestVillagesComparisonPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-villages-comparison"
        eyebrow={`Side-by-Side Matrix · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Villages Comparison Guide"
        subtitle="Compare The Ridges, Red Rock Country Club, The Paseos, The Crossing, Stonebridge, and Sun City / Del Webb by architecture, HOA structure, and commute."
      />

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-14">
        <SectionImage
          imageId="village-the-ridges"
          caption="Each Summerlin village delivers a distinct architectural era, HOA structure, and lot profile."
        />

        {/* Comparison Table */}
        <div className="overflow-hidden rounded-2xl border border-[#c6a769]/40 bg-white shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#0b1226] text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold text-[#d8c58e]">
                    Village / Community
                  </th>
                  <th className="px-5 py-4 font-semibold text-[#d8c58e]">
                    ZIP Code
                  </th>
                  <th className="px-5 py-4 font-semibold text-[#d8c58e]">
                    Architecture &amp; Setting
                  </th>
                  <th className="px-5 py-4 font-semibold text-[#d8c58e]">
                    Primary Lifestyle Fit
                  </th>
                </tr>
              </thead>
              <tbody>
                {VILLAGE_ROWS.map((row) => (
                  <tr
                    key={row.name}
                    className="border-t border-[#c6a769]/20 even:bg-[#faf8f4]"
                  >
                    <td className="px-5 py-4 font-serif text-base font-semibold text-[#0b1226]">
                      {row.name}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#8f6c2e]">
                      {row.zip}
                    </td>
                    <td className="px-5 py-4 text-[#334155]">
                      {row.architecture}
                    </td>
                    <td className="px-5 py-4 text-[#475569]">{row.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <HeadingPhotoGrid
          items={[
            {
              imageId: 'village-red-rock-cc',
              heading: 'Guard-Gated Golf Enclaves',
              text: 'The Ridges and Red Rock Country Club pair private championship courses with 24/7 guard gates and custom estates.',
            },
            {
              imageId: 'service-new-construction',
              heading: 'Modern New-Build Villages',
              text: 'Stonebridge, Grand Park, and Red Point bring contemporary elevations, multi-slide glass, and builder closing credits.',
            },
            {
              imageId: 'village-sun-city-del-webb',
              heading: '55+ Active Adult Communities',
              text: 'Sun City Summerlin and Del Webb offer single-story floor plans, recreation pavilions, golf, and social clubs.',
            },
          ]}
        />

        <div className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-3xl text-[#0b1226]">
            Summerlin West vs. Northwest Las Vegas: Key Ownership Differences
          </h2>
          <SectionImage
            imageId="village-the-paseos"
            caption="Master-planned architectural standards, 200+ mile trails, and Downtown Summerlin access anchor long-term demand."
            className="mb-5"
          />
          <p className="text-sm leading-relaxed text-[#334155] md:text-base">
            Buyers comparing Summerlin West against adjacent Northwest Las Vegas
            neighborhoods evaluate master-planned trail connectivity, community
            parks, architectural review standards, HOA dues, SID/LID payoff
            schedules, and historical resale liquidity. Touring both side by
            side makes the trade-offs immediately clear.
          </p>
        </div>

        <div className="rounded-2xl border border-[#c6a769]/35 bg-[#f2efe9] p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-3xl text-[#0b1226]">
            Master Association, Sub-HOA &amp; CC&amp;R Review Checklist
          </h2>
          <SectionImage
            imageId="h3-cma-review"
            caption="Every Nevada HOA transaction includes a statutory 5-day resale package review window."
            className="mb-5"
          />
          <p className="text-sm leading-relaxed text-[#334155] md:text-base">
            Before committing to a contract, confirm master Summerlin dues,
            sub-association budgets and reserves, architectural guidelines,
            lease restrictions, and remaining SID/LID balances.{' '}
            {BUSINESS.agentName} walks through every disclosure page with you
            during due diligence.
          </p>
        </div>

        <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-2xl text-[#0b1226]">
            Next Step: Match Your Shortlist to Live MLS Listings
          </h2>
          <p className="mb-6 text-sm text-[#475569] md:text-base">
            Compare live listings across these villages or connect with{' '}
            {BUSINESS.gbpName} directly via phone or Google Business Profile.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/properties/search"
              className="rounded-lg bg-[#0b1226] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#131e3a]"
            >
              Search Live Listings
            </Link>
            <Link
              href="/villages"
              className="rounded-lg border border-[#c6a769]/60 px-5 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
            >
              Full Villages Showcase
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
        imageId="hero-villages-comparison"
        title="Compare Two or Three Villages on a Private Tour"
        subtitle={`Call ${BUSINESS.phoneDisplay} to schedule a tailored Summerlin West showing route with ${BUSINESS.agentName}.`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{ href: '/properties/search', label: 'Search Live Homes' }}
      />
    </main>
  );
}
