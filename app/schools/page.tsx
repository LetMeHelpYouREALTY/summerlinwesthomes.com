'use client';

import { useState } from 'react';
import { Award, Globe, MapPin, Phone, Users } from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import HeadingCardPhoto from '@/components/media/heading-card-photo';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';
import type { SiteImageId } from '@/lib/images';

type SchoolItem = {
  name: string;
  type: string;
  grade: string;
  imageId: SiteImageId;
  address: string;
  distance: string;
  enrollment: string;
  features: string[];
  dueDiligence: string[];
  phone: string;
  website: string;
  description: string;
};

const SCHOOLS: SchoolItem[] = [
  {
    name: 'Palo Verde High School',
    type: 'Public High School (CCSD)',
    grade: '9–12',
    imageId: 'h3-school',
    address: '333 S Pavilion Center Dr, Las Vegas, NV 89144',
    distance: '2.1 miles',
    enrollment: 'Verify current enrollment via CCSD',
    features: [
      'Advanced Placement (AP) coursework',
      'STEM & arts elective pathways',
      'Varsity athletics & student clubs',
    ],
    dueDiligence: [
      'Confirm parcel-level zoning via ccsd.net/schools/zoning',
      'Time peak morning drop-off routes from your target village',
    ],
    phone: '(702) 799-1450',
    website: 'https://www.paloverde.ccsd.net',
    description:
      'Clark County School District public high school located along Pavilion Center Drive in Summerlin. Confirm exact address zoning during due diligence.',
  },
  {
    name: 'Sig Rogich Middle School',
    type: 'Public Middle School (CCSD)',
    grade: '6–8',
    imageId: 'h3-library',
    address: '235 Pavilion Center Dr, Las Vegas, NV 89144',
    distance: '1.8 miles',
    enrollment: 'Verify current enrollment via CCSD',
    features: [
      'Honors & STEM curriculum tracks',
      'Band, orchestra & visual arts',
      'Intramural sports & leadership programs',
    ],
    dueDiligence: [
      'Verify CCSD boundary map for specific street addresses',
      'Check campus bell schedules and bus transportation zones',
    ],
    phone: '(702) 799-6040',
    website: 'https://www.sigrogich.ccsd.net',
    description:
      'CCSD public middle school in Summerlin adjacent to Pavilion Center Drive. Confirm current attendance boundaries with CCSD prior to closing.',
  },
  {
    name: 'Linda Rankin Givens Elementary School',
    type: 'Public Elementary (CCSD)',
    grade: 'K–5',
    imageId: 'h3-elementary',
    address: '655 Park Vista Dr, Las Vegas, NV 89138',
    distance: '1.4 miles',
    enrollment: 'Verify current enrollment via CCSD',
    features: [
      'Located inside The Vistas in Summerlin West',
      'Literacy, math & science foundations',
      'Adjacent neighborhood park & trail connections',
    ],
    dueDiligence: [
      'Verify exact Summerlin West elementary zoning on ccsd.net',
      'Ask about new-campus boundary adjustments in expanding phases',
    ],
    phone: '(702) 799-1430',
    website: 'https://www.ccsd.net',
    description:
      'CCSD elementary campus situated in Summerlin West (89138). Confirm current elementary assignment directly with the Clark County School District.',
  },
  {
    name: 'Faith Lutheran Middle School & High School',
    type: 'Private Academy',
    grade: '6–12',
    imageId: 'school-private-campus',
    address: '2015 S Hualapai Way, Las Vegas, NV 89117',
    distance: '3.2 miles',
    enrollment: 'Private admissions — confirm directly',
    features: [
      'College-preparatory & Honors academies',
      'Conservatory of Fine Arts & STEM labs',
      'Multi-sport campus south of Summerlin Parkway',
    ],
    dueDiligence: [
      'Review admissions timelines and tuition directly on campus site',
      'Test commute times along Hualapai Way from Summerlin West',
    ],
    phone: '(702) 804-4400',
    website: 'https://www.faithlutheranlv.org',
    description:
      'Independent private 6–12 campus along Hualapai Way minutes south of Downtown Summerlin. Confirm admissions, programs, and tuition directly.',
  },
  {
    name: 'The Meadows School',
    type: 'Private College Prep',
    grade: 'PK–12',
    imageId: 'village-the-crossing',
    address: '8601 Scholar Ln, Las Vegas, NV 89128',
    distance: '4.1 miles',
    enrollment: 'Private admissions — confirm directly',
    features: [
      'Non-profit independent PK–12 college prep',
      'Advanced Placement & debate programs',
      '40-acre west Las Vegas campus',
    ],
    dueDiligence: [
      'Confirm admissions calendar and campus tours directly',
      'Map morning travel via Summerlin Parkway',
    ],
    phone: '(702) 254-1610',
    website: 'https://www.themeadowsschool.org',
    description:
      'Independent PK–12 college preparatory school located near Summerlin Parkway. Confirm admissions criteria and programs directly with the school.',
  },
  {
    name: 'Alexander Dawson School at Rainbow Mountain',
    type: 'Private Early Childhood – Grade 8',
    grade: 'EC–8',
    imageId: 'h3-village-park',
    address: '10845 W Desert Inn Rd, Las Vegas, NV 89135',
    distance: '1.1 miles',
    enrollment: 'Private admissions — confirm directly',
    features: [
      '33-acre campus in ZIP 89135',
      'Innovation, robotics & outdoor learning spaces',
      'Minutes from Red Rock Country Club & The Ridges',
    ],
    dueDiligence: [
      'Verify admissions, grade levels, and tuition directly',
      'Tour proximity to 89135 and 89138 villages',
    ],
    phone: '(702) 949-3600',
    website: 'https://www.adsrm.org',
    description:
      'Independent EC–8 campus located in ZIP 89135 near our West Twain Avenue office. Confirm admissions and current curriculum directly.',
  },
];

export default function SchoolsPage() {
  const [selectedSchoolType, setSelectedSchoolType] = useState('all');

  const filteredSchools = SCHOOLS.filter((school) => {
    if (selectedSchoolType === 'all') return true;
    if (selectedSchoolType === 'public') return school.type.includes('Public');
    if (selectedSchoolType === 'private') return school.type.includes('Private');
    if (selectedSchoolType === 'elementary')
      return school.grade.includes('K–5') || school.grade.includes('EC');
    if (selectedSchoolType === 'middle') return school.grade.includes('6–8');
    if (selectedSchoolType === 'high') return school.grade.includes('12');
    return true;
  });

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-schools"
        eyebrow={`Campus & Zoning Directory · ${BUSINESS.gbpTitle}`}
        title="Public & Private Schools Near Summerlin West"
        subtitle="Factual campus locations, grade spans, and official CCSD zoning resources—always confirm parcel-level boundaries during due diligence."
      />

      {/* Zoning Due Diligence Pillars */}
      <section className="border-b border-[#c6a769]/25 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            How to Verify School Zoning &amp; Commutes in Summerlin West
          </h2>
          <HeadingPhotoGrid
            items={[
              {
                imageId: 'h3-school',
                heading: 'Parcel-Level CCSD Zoning Lookup',
                text: 'Attendance zones in growing Summerlin West villages can shift. Confirm every street address directly on ccsd.net before removing contingencies.',
              },
              {
                imageId: 'school-private-campus',
                heading: 'Independent & Private Campuses',
                text: 'Review admissions timelines, grade spans, and drive windows to nearby independent academies in ZIPs 89135, 89117, and 89128.',
              },
              {
                imageId: 'service-relocation-valley',
                heading: 'Relocation Drive-Time Mapping',
                text: `During relocation tours, ${BUSINESS.agentName} maps real morning and afternoon drive times from shortlisted villages to campuses and workplaces.`,
              },
            ]}
          />
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#c6a769]/25 bg-[#f2efe9] py-8">
        <div className="mx-auto max-w-xl px-4">
          <label
            htmlFor="school-type-filter"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#8f6c2e]"
          >
            Filter Campuses by Type or Grade Level
          </label>
          <select
            id="school-type-filter"
            value={selectedSchoolType}
            onChange={(e) => setSelectedSchoolType(e.target.value)}
            className="w-full rounded-lg border border-[#c6a769]/50 bg-white px-4 py-3 text-sm font-medium text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
          >
            <option value="all">All Public &amp; Private Campuses</option>
            <option value="public">Public CCSD Campuses</option>
            <option value="private">Private / Independent Academies</option>
            <option value="elementary">Elementary / Early Childhood</option>
            <option value="middle">Middle School Grades</option>
            <option value="high">High School Grades</option>
          </select>
        </div>
      </section>

      {/* Schools Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
            {filteredSchools.length} Area Campuses Near Summerlin West
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#475569] md:text-base">
            Provided for factual geographic and commute reference only. Verify
            attendance boundaries, enrollment capacity, and academic programs
            directly with CCSD or each independent institution.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredSchools.map((school) => (
            <article
              key={school.name}
              className="overflow-hidden rounded-2xl border border-[#c6a769]/35 bg-white shadow-sm transition hover:shadow-xl"
            >
              <HeadingCardPhoto
                imageId={school.imageId}
                title={school.name}
                subtitle={`${school.type} · Grades ${school.grade}`}
              />

              <div className="p-6">
                <div className="mb-2 flex items-center gap-2 text-xs text-[#475569]">
                  <MapPin className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                  <span>
                    {school.address} ({school.distance})
                  </span>
                </div>
                <div className="mb-4 flex items-center gap-2 text-xs text-[#475569]">
                  <Users className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                  <span>{school.enrollment}</span>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-[#334155]">
                  {school.description}
                </p>

                <div className="mb-4">
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]">
                    Campus Overview
                  </h4>
                  <ul className="space-y-1 text-sm text-[#475569]">
                    {school.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0b1226]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-5 rounded-xl bg-[#faf8f4] p-3.5">
                  <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1226]">
                    Buyer Due Diligence
                  </h4>
                  <ul className="space-y-1 text-xs text-[#475569]">
                    {school.dueDiligence.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <Award
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8f6c2e]"
                          aria-hidden
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={`tel:${school.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b1226] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#131e3a]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#d8c58e]" aria-hidden />
                    Call Campus
                  </a>
                  <a
                    href={school.website}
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

      <ImageCta
        imageId="school-private-campus"
        title="Map Commutes & Zoning Before You Tour"
        subtitle={`Call ${BUSINESS.phoneDisplay} for village-by-village relocation orientation with ${BUSINESS.agentName}.`}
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
