'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Bus,
  Car,
  Globe,
  Info,
  MapPin,
  Navigation,
  Phone,
  Plane,
  Train,
} from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import HeadingCardPhoto from '@/components/media/heading-card-photo';
import {
  BUSINESS,
  directionsHref,
  gbpProfileHref,
  telHref,
} from '@/lib/business';
import type { SiteImageId } from '@/lib/images';

type TransitOption = {
  name: string;
  category: string;
  type: string;
  imageId: SiteImageId;
  description: string;
  travelTime?: Record<string, string>;
  features?: string[];
  tips?: string;
  phone?: string;
  website?: string;
};

const OPTIONS: TransitOption[] = [
  {
    name: '215 Beltway (Bruce Woodbury Beltway)',
    category: 'highway',
    type: 'Primary Orbital Freeway',
    imageId: 'h3-beltway',
    description:
      'High-capacity beltway forming the eastern spine of Summerlin West with fast links south to the Strip, Harry Reid International Airport, and Henderson.',
    travelTime: {
      'Downtown Summerlin': '3–6 minutes',
      'Las Vegas Strip': '15–22 minutes',
      'Harry Reid International Airport (LAS)': '20–28 minutes',
      'Red Rock Canyon Scenic Loop': '8–12 minutes',
    },
    features: [
      'Direct access via Charleston, Sahara, Far Hills & Town Center',
      'Non-stop orbital route avoiding Strip surface congestion',
      'Rapid connection to I-15 South and Henderson executive corridors',
    ],
    tips: 'Allow an extra 10 minutes during weekday 7:30–9:00 AM and 4:30–6:00 PM peak windows.',
  },
  {
    name: 'West Charleston Boulevard (SR 159)',
    category: 'arterial',
    type: 'Scenic & Commercial Arterial',
    imageId: 'h3-charleston',
    description:
      'Direct east-west boulevard connecting Downtown Summerlin, Red Rock Casino Resort, and the Red Rock Canyon National Conservation Area.',
    travelTime: {
      'Red Rock Canyon Entrance': '6–10 minutes',
      'Downtown Summerlin': '3–5 minutes',
      'Summerlin Hospital': '6–9 minutes',
      'Downtown Las Vegas Arts District': '20–26 minutes',
    },
    features: [
      'Direct corridor into Red Rock Canyon Scenic Drive',
      'Dedicated bike lanes & landscaped medians',
      'Immediate access to Downtown Summerlin and the Summerlin office',
    ],
    tips: 'Westbound morning light into Red Rock Canyon makes early-morning drives especially smooth.',
  },
  {
    name: 'Summerlin Parkway & Hualapai Way',
    category: 'arterial',
    type: 'West-Valley Commuter Corridors',
    imageId: 'village-the-crossing',
    description:
      'Key connectors linking northern and central Summerlin villages—including The Crossing, The Paseos, and Sun City—to US-95/I-11.',
    travelTime: {
      'The Crossing to US-95': '7–10 minutes',
      'The Paseos to Downtown Summerlin': '4–6 minutes',
      'Downtown Las Vegas via US-95': '16–22 minutes',
    },
    features: [
      'Fast diagonal link to Downtown Las Vegas & Medical District',
      'Direct village access across north-south Summerlin corridors',
      'Integrated multi-use trail overpasses',
    ],
    tips: 'Test both the 215 Beltway and Summerlin Parkway during your target commute window before selecting a village.',
  },
  {
    name: 'Harry Reid International Airport (LAS)',
    category: 'airport',
    type: 'Commercial & Private Aviation',
    imageId: 'h3-airport',
    description:
      'Las Vegas’s primary international airport offering nonstop flights to 150+ domestic and international destinations plus private FBO terminals.',
    travelTime: {
      'From Summerlin West via 215 Beltway': '20–28 minutes (off-peak)',
      'Private FBO Terminals (Atlantic / Signature)': '20–25 minutes',
    },
    features: [
      'Direct beltway route from Charleston / Sahara / Flamingo ramps',
      'Terminals 1 & 3 plus private aviation FBO ramps',
      'Executive car service and rideshare staging',
    ],
    phone: '(702) 261-5211',
    website: 'https://www.harryreidairport.com',
  },
  {
    name: 'Downtown Summerlin & RTC Transit Access',
    category: 'public',
    type: 'Regional Public Transit',
    imageId: 'h3-transit',
    description:
      'Regional Transportation Commission bus connections and park-and-ride facilities serving Downtown Summerlin and east-west corridors.',
    features: [
      'RTC Route 206 & west-side express connections',
      'Air-conditioned coaches with bike racks & mobile ticketing',
      'Adjacent to 1980 Festival Plaza Dr and the Summerlin office',
    ],
    phone: '(702) 228-7433',
    website: 'https://www.rtcsnv.com',
  },
  {
    name: 'Summerlin 200+ Mile Trail Network & Red Rock Loop',
    category: 'scenic',
    type: 'Cycling, Walking & Scenic Drive',
    imageId: 'red-rock-panoramic-2',
    description:
      'Interconnected paved multi-use trails linking Summerlin West villages to parks, Downtown Summerlin, and Red Rock Canyon cycling corridors.',
    features: [
      '200+ miles of landscaped paved village trails',
      'Direct cycling access toward the 13-mile Red Rock Scenic Loop',
      'Grade-separated underpasses along major boulevards',
    ],
    tips: 'Check Red Rock Canyon timed-entry reservation windows seasonally at recreation.gov.',
  },
];

const CATEGORIES = [
  { id: 'all', name: 'All Corridors', icon: Navigation },
  { id: 'highway', name: '215 Beltway', icon: Car },
  { id: 'arterial', name: 'Boulevards', icon: MapPin },
  { id: 'airport', name: 'Harry Reid Airport', icon: Plane },
  { id: 'public', name: 'RTC Transit', icon: Bus },
  { id: 'scenic', name: 'Trails & Scenic', icon: Train },
] as const;

export default function TransportationPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredOptions = OPTIONS.filter((option) =>
    selectedCategory === 'all' ? true : option.category === selectedCategory,
  );

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-transportation"
        eyebrow={`Commute & Access Guide · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Transportation, Commutes & Airport Access"
        subtitle="Beltway drive times, Harry Reid International Airport (LAS) routes, Summerlin Parkway corridors, and Red Rock trail connections."
      />

      {/* Quick Commute Benchmarks */}
      <section className="border-b border-[#c6a769]/25 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-3 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Typical Off-Peak Drive Times From Summerlin West
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-[#475569] md:text-base">
            Venue addresses for golf, Downtown Summerlin, and Red Rock Canyon are
            in the{' '}
            <Link
              href="/amenities"
              prefetch={false}
              className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
            >
              Summerlin West amenities and golf guide
            </Link>
            .
          </p>
          <HeadingPhotoGrid
            columns={4}
            items={[
              {
                imageId: 'h3-downtown-skyline',
                heading: '18–25 Min · Downtown & Strip',
                text: 'Direct access via the 215 Beltway or Summerlin Parkway to Strip resorts, Arts District, and courthouse corridors.',
              },
              {
                imageId: 'h3-airport',
                heading: '20–28 Min · Harry Reid Airport',
                text: 'Uninterrupted freeway travel along the 215 Beltway to Terminals 1 & 3 and private aviation FBOs.',
              },
              {
                imageId: 'h3-trail',
                heading: '5–12 Min · Red Rock Canyon',
                text: 'West Charleston Boulevard leads straight from Summerlin West villages into Red Rock Canyon National Conservation Area.',
              },
              {
                imageId: 'section-downtown-summerlin',
                heading: '3–8 Min · Downtown Summerlin',
                text: 'Dining, retail, Las Vegas Ballpark, and the Summerlin office sit minutes from every Summerlin West village.',
              },
            ]}
          />
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-[#c6a769]/25 bg-[#f2efe9] py-8">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-5 text-center font-serif text-2xl text-[#0b1226]">
            Filter by Commute Corridor
          </h2>
          <div className="flex flex-wrap justify-center gap-2.5">
            {CATEGORIES.map((category) => {
              const IconComponent = category.icon;
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-[#0b1226] text-[#d8c58e]'
                      : 'border border-[#c6a769]/35 bg-white text-[#0b1226] hover:border-[#0b1226]'
                  }`}
                >
                  <IconComponent className="h-4 w-4" aria-hidden />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Corridors Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
            {filteredOptions.length} Primary Summerlin West Transit &amp; Highway
            Corridors
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredOptions.map((option) => (
            <article
              key={option.name}
              className="overflow-hidden rounded-2xl border border-[#c6a769]/35 bg-white shadow-sm transition hover:shadow-xl"
            >
              <HeadingCardPhoto
                imageId={option.imageId}
                title={option.name}
                subtitle={option.type}
              />

              <div className="p-6">
                <p className="mb-4 text-sm leading-relaxed text-[#334155]">
                  {option.description}
                </p>

                {option.travelTime && (
                  <div className="mb-4 rounded-xl bg-[#faf8f4] p-4">
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]">
                      Estimated Drive Windows
                    </h4>
                    <div className="space-y-1.5 text-sm">
                      {Object.entries(option.travelTime).map(
                        ([destination, time]) => (
                          <div
                            key={destination}
                            className="flex justify-between gap-2"
                          >
                            <span className="text-[#475569]">{destination}</span>
                            <span className="font-semibold text-[#0b1226]">
                              {time}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}

                {option.features && (
                  <ul className="mb-4 space-y-1.5 text-sm text-[#475569]">
                    {option.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8f6c2e]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {option.tips && (
                  <div className="mb-4 rounded-xl border border-[#c6a769]/35 bg-[#faf8f4] p-3.5 text-xs text-[#334155]">
                    <div className="flex items-center gap-1.5 font-semibold text-[#0b1226]">
                      <Info className="h-3.5 w-3.5 text-[#8f6c2e]" aria-hidden />
                      Local Advisory Note
                    </div>
                    <p className="mt-1">{option.tips}</p>
                  </div>
                )}

                {option.phone && (
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`tel:${option.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b1226] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#131e3a]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#d8c58e]" aria-hidden />
                      Call
                    </a>
                    {option.website && (
                      <a
                        href={option.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#c6a769]/50 px-4 py-2 text-xs font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
                      >
                        <Globe className="h-3.5 w-3.5 text-[#8f6c2e]" aria-hidden />
                        Official Website
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <ImageCta
        imageId="service-relocation-valley"
        title="Plan Your Showing Route Around Real Commute Times"
        subtitle={`Call ${BUSINESS.phoneDisplay} or open directions to the Summerlin office.`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{
          href: directionsHref(),
          label: 'Directions to Office',
          external: true,
        }}
      />
      <div className="bg-[#faf8f4] py-4 text-center text-xs text-[#475569]">
        Find the office on{' '}
        <a
          href={gbpProfileHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#8f6c2e] underline"
        >
          Google
        </a>
        .
      </div>
    </div>
  );
}
