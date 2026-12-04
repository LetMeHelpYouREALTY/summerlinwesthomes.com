import Link from 'next/link';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

export default function SummerlinWestSchoolsCommuteAmenitiesPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-schools-commute"
        eyebrow={`Relocation & Orientation Guide · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Schools, Commutes & Daily Amenities"
        subtitle="Plan school zoning verification, 215 Beltway and Harry Reid Airport drive times, and Downtown Summerlin proximity before scheduling home tours."
      />

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-14">
        <SectionImage
          imageId="red-rock-panoramic-1"
          caption="Summerlin West pairs immediate Red Rock Canyon access with 215 Beltway connectivity across Las Vegas."
        />

        <HeadingPhotoGrid
          items={[
            {
              imageId: 'school-private-campus',
              heading: 'Public & Independent Campus Access',
              text: 'Review CCSD parcel zoning for Palo Verde HS, Sig Rogich MS, and Givens ES alongside independent academies such as Faith Lutheran, The Meadows, and Alexander Dawson.',
            },
            {
              imageId: 'h3-beltway',
              heading: '215 Beltway & Airport Corridors',
              text: 'Benchmark real weekday drive windows from Summerlin West to Downtown Las Vegas, the Strip, and Harry Reid International Airport (LAS).',
            },
            {
              imageId: 'section-downtown-summerlin',
              heading: 'Dining, Retail, Medical & Trails',
              text: 'Downtown Summerlin, Summerlin Hospital, TPC Las Vegas, and 200+ miles of paved trails sit minutes from core ZIP 89135 and 89138 villages.',
            },
          ]}
        />

        <div className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-3xl text-[#0b1226]">
            Route-First Village Selection Across West Las Vegas
          </h2>
          <SectionImage
            imageId="service-relocation-valley"
            caption="Test morning and evening corridors along West Charleston, West Sahara, and the 215 Beltway."
            className="mb-5"
          />
          <p className="text-sm leading-relaxed text-[#334155] md:text-base">
            Relocating buyers save weeks by mapping commutes first. Northern
            villages like The Crossing and Sun City connect effortlessly via
            Summerlin Parkway and US-95, while western and southern enclaves
            including The Ridges, Red Rock Country Club, and The Paseos drop
            straight onto the 215 Beltway and West Charleston Boulevard.
          </p>
        </div>

        <div className="rounded-2xl border border-[#c6a769]/35 bg-[#f2efe9] p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-3xl text-[#0b1226]">
            Everyday Lifestyle: Golf, Trails, Healthcare &amp; Dining
          </h2>
          <SectionImage
            imageId="amenity-summit-club"
            caption="Club amenities, fine dining, medical centers, and Red Rock trailheads anchor Summerlin West."
            className="mb-5"
          />
          <p className="text-sm leading-relaxed text-[#334155] md:text-base">
            Beyond floor plans, verify high-speed fiber internet availability,
            HOA trail access, proximity to Summerlin Hospital Medical Center,
            and membership structures at nearby golf and social clubs.
          </p>
        </div>

        <div className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 font-serif text-2xl text-[#0b1226]">
            Explore Detailed Summerlin West Local Guides
          </h2>
          <p className="mb-6 text-sm text-[#475569] md:text-base">
            Dive deeper into each category below, or call {BUSINESS.agentName}{' '}
            at {BUSINESS.phoneDisplay} to plan a custom relocation orientation
            tour from our {BUSINESS.streetAddress} office.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/schools"
              className="rounded-lg bg-[#0b1226] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#131e3a]"
            >
              Schools Directory
            </Link>
            <Link
              href="/transportation"
              className="rounded-lg border border-[#c6a769]/60 px-5 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
            >
              Commutes &amp; Airport Access
            </Link>
            <Link
              href="/amenities"
              className="rounded-lg border border-[#c6a769]/60 px-5 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
            >
              Golf, Dining &amp; Trails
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
        imageId="hero-schools-commute"
        title="Map Schools, Commutes & Villages in One Call"
        subtitle={`Call ${BUSINESS.phoneDisplay} for a tailored Summerlin West relocation tour with ${BUSINESS.agentName}.`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{ href: '/villages', label: 'Explore Villages' }}
      />
    </main>
  );
}
