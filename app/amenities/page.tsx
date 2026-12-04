'use client';

import { useState } from 'react';
import {
  Clock,
  Flag,
  Globe,
  Heart,
  Mountain,
  Phone,
  ShoppingBag,
  Star,
  Trees,
  Users,
} from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import HeadingCardPhoto from '@/components/media/heading-card-photo';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';
import type { SiteImageId } from '@/lib/images';

type Amenity = {
  name: string;
  category: string;
  type: string;
  address: string;
  distance: string;
  description: string;
  features: string[];
  hours: string;
  phone: string;
  website: string;
  imageId: SiteImageId;
};

const AMENITIES: Amenity[] = [
  {
    name: 'TPC Las Vegas Golf Course',
    category: 'golf',
    type: 'Championship Golf Course',
    address: '9851 Canyon Run Dr, Las Vegas, NV 89144',
    distance: '0.8 miles',
    description:
      'PGA Tour-pedigree desert championship course with dramatic arroyo carries and Red Rock Canyon views.',
    features: [
      '18-hole championship desert layout',
      'Full practice facility & instruction',
      'Clubhouse grille & private event patio',
    ],
    hours: '6:00 AM – 6:00 PM',
    phone: '(702) 256-2000',
    website: 'https://tpc.com/lasvegas',
    imageId: 'section-golf',
  },
  {
    name: 'Red Rock Country Club & Bear’s Best',
    category: 'golf',
    type: 'Private Golf & Social Clubs',
    address: '2250 Red Springs Dr, Las Vegas, NV 89135',
    distance: '1.5 miles',
    description:
      'Dual Arnold Palmer courses at Red Rock Country Club alongside Jack Nicklaus’s Bear’s Best bordering The Ridges.',
    features: [
      'Private championship golf & clubhouses',
      'Tennis, pickleball & resort aquatics',
      'Panoramic Red Rock sandstone views',
    ],
    hours: 'Members & Invited Guests',
    phone: '(702) 304-5600',
    website: 'https://www.redrockcountryclub.com',
    imageId: 'village-red-rock-cc',
  },
  {
    name: 'Red Rock Canyon National Conservation Area',
    category: 'outdoor',
    type: 'National Conservation Area',
    address: '1000 Scenic Loop Dr, Las Vegas, NV 89161',
    distance: '2.3 miles',
    description:
      '195,819 acres of Mojave sandstone formations, scenic loop driving, rock climbing, and trailheads immediately west of Summerlin.',
    features: [
      '13-mile one-way Scenic Drive',
      '26+ marked desert and canyon hiking trails',
      'Visitor center & desert botanical exhibits',
    ],
    hours: '6:00 AM – Dusk (Seasonal)',
    phone: '(702) 515-5350',
    website: 'https://www.nps.gov/redr',
    imageId: 'red-rock-panoramic-1',
  },
  {
    name: 'Downtown Summerlin & Las Vegas Ballpark',
    category: 'shopping',
    type: 'Open-Air Dining, Retail & Sports',
    address: '1980 Festival Plaza Dr, Las Vegas, NV 89135',
    distance: '1.2 miles',
    description:
      'Walkable open-air hub featuring 125+ boutiques, chef-driven dining, Las Vegas Ballpark, and City National Arena.',
    features: [
      '125+ luxury and lifestyle retailers & dining',
      'Las Vegas Ballpark & City National Arena',
      'Weekly farmers markets & seasonal events',
    ],
    hours: '10:00 AM – 9:00 PM',
    phone: '(702) 832-1055',
    website: 'https://summerlin.com/downtown-summerlin/',
    imageId: 'section-downtown-summerlin',
  },
  {
    name: 'The Summit Club Dining & Private Lifestyle',
    category: 'dining',
    type: 'Ultra-Luxury Private Club',
    address: '10925 Summit Club Dr, Las Vegas, NV 89135',
    distance: '2.4 miles',
    description:
      'Discovery Land Company’s private golf and residential club in southern Summerlin featuring Tom Fazio golf and fine dining.',
    features: [
      'Private culinary program & wine cellar',
      'Tom Fazio championship golf course',
      'Spa, wellness & private event spaces',
    ],
    hours: 'Members Only',
    phone: '(702) 728-4400',
    website: 'https://thesummitclub.com',
    imageId: 'amenity-summit-club',
  },
  {
    name: 'Summerlin Hospital Medical Center',
    category: 'healthcare',
    type: 'Full-Service Medical Campus',
    address: '657 N Town Center Dr, Las Vegas, NV 89144',
    distance: '2.1 miles',
    description:
      'Comprehensive acute-care medical center serving west Las Vegas with emergency, surgical, cardiac, and specialty care.',
    features: [
      '24/7 Emergency & surgical services',
      'Cardiovascular & orthopedic specialties',
      'Adjacent medical office plazas in 89144',
    ],
    hours: '24/7 Emergency',
    phone: '(702) 233-7000',
    website: 'https://www.summerlinhospital.com',
    imageId: 'h3-hospital',
  },
  {
    name: 'Red Rock Casino Resort & Spa',
    category: 'entertainment',
    type: 'Luxury Resort, Dining & Spa',
    address: '11011 W Charleston Blvd, Las Vegas, NV 89135',
    distance: '1.8 miles',
    description:
      'Five-star west-side resort featuring acclaimed steakhouses, full-service spa, resort pool cabanas, cinema, and bowling.',
    features: [
      'T-Bones Chophouse, Osteria Fiorella & Blue Ribbon',
      'Full-service Well & Being Spa & resort pools',
      'Regal IMAX cinema & entertainment venues',
    ],
    hours: 'Open 24 Hours',
    phone: '(702) 797-7777',
    website: 'https://www.redrockresort.com',
    imageId: 'h3-casino',
  },
  {
    name: 'Summerlin Library & Performing Arts Center',
    category: 'community',
    type: 'Civic & Cultural Venue',
    address: '1771 Inner Circle Dr, Las Vegas, NV 89134',
    distance: '2.5 miles',
    description:
      'Modern architectural library and 286-seat performing arts theater hosting concerts, lectures, and civic programming.',
    features: [
      '286-seat performing arts auditorium',
      'Quiet study spaces & digital archives',
      'Year-round lectures, exhibitions & events',
    ],
    hours: '10:00 AM – 8:00 PM',
    phone: '(702) 507-3860',
    website: 'https://thelibrarydistrict.org',
    imageId: 'h3-library',
  },
];

const CATEGORIES = [
  { id: 'all', name: 'All Amenities', icon: Star },
  { id: 'golf', name: 'Golf Clubs', icon: Flag },
  { id: 'outdoor', name: 'Red Rock & Trails', icon: Mountain },
  { id: 'shopping', name: 'Shopping & Dining', icon: ShoppingBag },
  { id: 'dining', name: 'Private Clubs', icon: Star },
  { id: 'healthcare', name: 'Healthcare', icon: Heart },
  { id: 'entertainment', name: 'Resorts', icon: Users },
  { id: 'community', name: 'Civic & Culture', icon: Trees },
] as const;

export default function AmenitiesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredAmenities = AMENITIES.filter((amenity) =>
    selectedCategory === 'all' ? true : amenity.category === selectedCategory,
  );

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-amenities"
        eyebrow={`Summerlin Lifestyle · ${BUSINESS.gbpTitle}`}
        title="Golf, Dining, Trails & Amenities Near Summerlin West"
        subtitle="Championship golf courses, Red Rock Canyon trailheads, Downtown Summerlin dining, and medical centers minutes from your front door."
      />

      {/* Category Filter */}
      <section className="border-b border-[#c6a769]/25 bg-white py-8">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-5 text-center font-serif text-2xl text-[#0b1226] md:text-3xl">
            Filter Summerlin West Amenities by Category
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
                      ? 'bg-[#0b1226] text-[#d8c58e] shadow-sm'
                      : 'border border-[#c6a769]/35 bg-[#faf8f4] text-[#0b1226] hover:border-[#0b1226]'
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

      {/* Amenities Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
            Minutes From 10777 W Twain Ave #333 · ZIP 89135
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
            {filteredAmenities.length} Curated Summerlin Destinations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredAmenities.map((amenity) => (
            <article
              key={amenity.name}
              className="overflow-hidden rounded-2xl border border-[#c6a769]/35 bg-white shadow-sm transition hover:shadow-xl"
            >
              <HeadingCardPhoto
                imageId={amenity.imageId}
                title={amenity.name}
                subtitle={`${amenity.type} · ${amenity.distance}`}
              />

              <div className="p-6">
                <p className="mb-4 text-sm leading-relaxed text-[#334155]">
                  {amenity.description}
                </p>

                <ul className="mb-5 space-y-1.5 text-sm text-[#475569]">
                  {amenity.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8f6c2e]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-5 grid grid-cols-2 gap-3 border-t border-[#c6a769]/20 pt-4 text-xs text-[#475569]">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                    <span>{amenity.hours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                    <span>{amenity.phone}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={`tel:${amenity.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b1226] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#131e3a]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#d8c58e]" aria-hidden />
                    Call Venue
                  </a>
                  <a
                    href={amenity.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#c6a769]/50 px-4 py-2 text-xs font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#8f6c2e]" aria-hidden />
                    Official Website
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lifestyle Pillars */}
      <section className="border-t border-[#c6a769]/25 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Everyday Architecture of Summerlin West Living
          </h2>
          <HeadingPhotoGrid
            items={[
              {
                imageId: 'h3-pool-patio',
                heading: 'Indoor-Outdoor Desert Resort Living',
                text: 'Pocketing glass walls, shaded travertine loggias, and twilight pools are hallmarks of Summerlin West luxury estates.',
              },
              {
                imageId: 'red-rock-panoramic-2',
                heading: '200+ Miles of Interconnected Trails',
                text: 'Walk, run, or cycle between village parks, Downtown Summerlin, and Red Rock Canyon foothill trailheads.',
              },
              {
                imageId: 'village-sun-city-del-webb',
                heading: 'Active Adult Clubhouses & Golf',
                text: 'Sun City Summerlin and Del Webb residents enjoy dedicated golf courses, fitness pavilions, and year-round social clubs.',
              },
            ]}
          />
        </div>
      </section>

      <ImageCta
        imageId="amenity-summit-club"
        title="Tour Homes Near Your Preferred Summerlin Amenities"
        subtitle={`Call ${BUSINESS.phoneDisplay} to arrange private showings near championship golf, trails, or Downtown Summerlin.`}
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
