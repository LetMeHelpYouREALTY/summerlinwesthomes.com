'use client';

import { useState, type FormEvent } from 'react';
import { track } from '@vercel/analytics';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CalendarDays,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Search,
  Star,
} from 'lucide-react';
import {
  BUSINESS,
  GBP_SERVICES,
  GBP_UPDATES,
  directionsHref,
  formattedAddress,
  gbpProfileHref,
  telHref,
} from '@/lib/business';
import { calendlyUrlFor } from '@/lib/calendly';
import { imageMeta, imageSrc, type SiteImageId } from '@/lib/images';
import {
  LEAD_FORM_ERROR_MESSAGE,
  submitContactForm,
} from '@/lib/submit-contact-form';
import OfficeListingsCarousel from '@/components/listings/office-listings-carousel';

const btnGold =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#d8c58e] px-6 font-semibold text-[#0b1226] shadow-md transition hover:-translate-y-0.5 hover:bg-[#ebdcb2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8c58e]';
const btnNavy =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#0b1226] px-6 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#131e3a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1226]';
const btnOutlineDark =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-[#0b1226]/30 bg-white px-6 font-semibold text-[#0b1226] transition hover:border-[#0b1226] hover:bg-[#0b1226] hover:text-white';
const btnOutlineLight =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-[#d8c58e]/70 bg-white/5 px-6 font-semibold text-white transition hover:bg-white hover:text-[#0b1226]';

export default function SummerlinWestHomes() {
  return (
    <div className="min-h-screen bg-[#faf8f4] pb-24 text-[#0b1226] md:pb-0">
      <HeroSection />
      <OfficeListingsCarousel />
      <TrackRecord />
      <TwoPaths />
      <Villages />
      <GbpServicesSection />
      <GbpUpdatesSection />
      <RedRockStrip />
      <MarketLink />
      <AboutSection />
      <ContactSection />
      <MobileActionBar />
    </div>
  );
}

function HeroSection() {
  const heroMeta = imageMeta('luxury-hero-estate');
  return (
    <section className="relative isolate overflow-hidden bg-[#0b1226] text-white">
      <Image
        src={imageSrc('luxury-hero-estate')}
        alt={heroMeta.alt}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1226]/90 via-[#0b1226]/65 to-[#0b1226]/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1226]/85 via-transparent to-[#0b1226]/30" />

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-20 pt-24 md:pb-28 md:pt-32">
        <div className="inline-flex w-fit flex-wrap items-center gap-2 rounded-full border border-[#d8c58e]/45 bg-[#0b1226]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c58e] backdrop-blur-sm">
          <span>{BUSINESS.gbpTitle}</span>
          <span className="text-white/35">·</span>
          <span>Las Vegas, NV {BUSINESS.postalCode}</span>
        </div>

        <h1 className="font-serif max-w-[16ch] text-balance text-4xl font-normal leading-[1.06] text-white md:text-6xl lg:text-[66px]">
          Summerlin West Luxury Estates, From the 215 to Red Rock.
        </h1>

        <p className="max-w-[54ch] text-base leading-relaxed text-white/90 md:text-xl">
          Private buyer, seller, new construction, and relocation representation
          led personally by {BUSINESS.agentName} ({BUSINESS.brokerage}).
          Specializing in The Ridges, Summerlin West, Red Rock Country Club, Sun
          City, and Del Webb.
        </p>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={BUSINESS.realScoutMapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('home_search_click', { place: 'hero' })}
            className={btnGold}
          >
            <Search className="h-4 w-4" aria-hidden />
            Search Live Summerlin MLS
          </a>
          <a
            href="#sell"
            onClick={() => track('home_value_click', { place: 'hero' })}
            className={btnOutlineLight}
          >
            What Is My Home Worth?
          </a>
          <a
            href={gbpProfileHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#0b1226]/65 px-5 text-sm font-semibold text-[#ebdcb2] transition hover:border-[#d8c58e] hover:text-white"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Google Business Profile
          </a>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-sm text-white/85">
          <a
            href={telHref()}
            onClick={() => track('home_call_click', { place: 'hero' })}
            className="inline-flex items-center gap-2 font-semibold text-[#d8c58e] hover:underline"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {BUSINESS.phoneDisplay}
          </a>
          <span className="text-white/30">·</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-[#d8c58e]" aria-hidden />
            {formattedAddress()}
          </span>
          <span className="text-white/30">·</span>
          <span>{BUSINESS.hoursLabel}</span>
          <span className="text-white/30">·</span>
          <span>NV License {BUSINESS.license}</span>
        </div>
      </div>
    </section>
  );
}

function TrackRecord() {
  const items = [
    { value: '$127M+', label: 'Career Las Vegas & Summerlin Sales' },
    { value: '500+', label: 'Buyers, Sellers & Investors Represented' },
    { value: '35 Years', label: 'Las Vegas & West Valley Market Insight' },
    { value: 'Daily 8–8', label: 'Direct Access · 10777 W Twain Ave #333' },
  ];
  return (
    <section
      aria-label="Track record and availability"
      className="border-b border-[#c6a769]/35 bg-white"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col">
            <span className="font-serif text-2xl text-[#0b1226] md:text-3xl">
              {item.value}
            </span>
            <span className="mt-1 text-xs font-medium text-[#475569] md:text-sm">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function TwoPaths() {
  const buyingImg = imageMeta('h3-buyer-keys');
  const sellingImg = imageMeta('h3-staging');

  return (
    <section
      id="search"
      className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pb-12 pt-16"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
          Private Client Advisory · Buying &amp; Selling
        </p>
        <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
          Two Tailored Ways to Begin
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c6a769]/40 bg-white shadow-md">
          <div className="relative aspect-[16/9] w-full bg-[#0b1226]">
            <Image
              src={imageSrc('h3-buyer-keys')}
              alt={buyingImg.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col gap-4 p-7 md:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Buying in Summerlin West
            </span>
            <h3 className="font-serif text-2xl text-[#0b1226] md:text-3xl">
              Search Every Summerlin West Home for Sale
            </h3>
            <p className="text-sm leading-relaxed text-[#475569] md:text-base">
              Filter live MLS inventory across ZIP codes 89134, 89135, 89138,
              and 89144 by village, architectural style, and price band. Receive
              same-day alerts the hour a matching residence lists.
            </p>
            <div
              className="min-h-[64px]"
              dangerouslySetInnerHTML={{
                __html: `<realscout-simple-search agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-simple-search>`,
              }}
            />
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              <a
                href={BUSINESS.realScoutMapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={btnNavy}
              >
                Open Live Map Search
              </a>
              <a
                href={calendlyUrlFor('/', 'home-buying-card')}
                data-calendly-popup="page"
                data-calendly-medium="home-buying-card"
                target="_blank"
                rel="noopener noreferrer"
                className={btnOutlineDark}
              >
                Book Private Tour
              </a>
            </div>
          </div>
        </article>

        <article
          id="sell"
          className="flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-[#c6a769]/40 bg-[#f2efe9] shadow-md"
        >
          <div className="relative aspect-[16/9] w-full bg-[#0b1226]">
            <Image
              src={imageSrc('h3-staging')}
              alt={sellingImg.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col gap-4 p-7 md:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              Selling Your Summerlin Residence
            </span>
            <h3 className="font-serif text-2xl text-[#0b1226] md:text-3xl">
              Street-Level Valuation From Closed Village Comps
            </h3>
            <p className="text-sm leading-relaxed text-[#475569] md:text-base">
              {BUSINESS.agentName} pairs instant RealScout equity modeling with
              an in-person room-by-room walkthrough to capture Red Rock view
              premiums, renovations, and lot positioning.
            </p>
            <div
              className="min-h-[120px] rounded-xl border border-[#c6a769]/35 bg-white p-4"
              dangerouslySetInnerHTML={{
                __html: `<realscout-home-value agent-encoded-id="${BUSINESS.realScoutAgentId}"></realscout-home-value>`,
              }}
            />
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
              <Link
                href="/sell-your-home"
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4 hover:text-[#8f6c2e]"
              >
                How selling with Dr. Jan Duffy works
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/home-valuation"
                prefetch={false}
                className="text-sm font-semibold text-[#8f6c2e] hover:underline"
              >
                Full CMA Guide →
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

const HOME_VILLAGES: Array<{
  name: string;
  tag: string;
  line: string;
  href: string;
  imageId: SiteImageId;
}> = [
  {
    name: 'The Ridges',
    tag: 'Guard-Gated Custom Estates · 89135',
    line: 'Elevated custom desert-modern residences bordering Bear’s Best golf course and Club Ridges.',
    href: '/villages',
    imageId: 'village-the-ridges',
  },
  {
    name: 'Red Rock Country Club',
    tag: 'Guard-Gated Golf Estates · 89135',
    line: 'Two Arnold Palmer golf courses, private club amenities, and custom luxury homes against sandstone cliffs.',
    href: '/villages',
    imageId: 'village-red-rock-cc',
  },
  {
    name: 'The Paseos',
    tag: 'Trails & Village Parks · 89138',
    line: 'Contemporary homes linked to Paseos Park, Fox Hill Park, and Summerlin’s trail network near Downtown Summerlin.',
    href: '/villages',
    imageId: 'village-the-paseos',
  },
  {
    name: 'The Crossing',
    tag: 'Parkways & Access · 89144',
    line: 'Tree-lined streets near The Crossing Park, Summerlin Hospital, Summerlin Parkway, and the 215 Beltway.',
    href: '/villages',
    imageId: 'village-the-crossing',
  },
  {
    name: 'Stonebridge & Grand Park',
    tag: 'New Construction Luxury · 89138',
    line: 'Summerlin West’s newest contemporary collections featuring rooftop decks, glass walls, and west-edge mountain views.',
    href: '/summerlin-west-villages-comparison',
    imageId: 'section-new-construction',
  },
  {
    name: 'Sun City & Del Webb',
    tag: '55+ Active Adult Living · 89134 / 89135',
    line: 'Single-story resort homes with golf courses, fitness centers, social clubs, and low-maintenance desert yards.',
    href: '/properties/search',
    imageId: 'village-sun-city-del-webb',
  },
];

function Villages() {
  return (
    <section
      id="villages"
      className="border-t border-[#c6a769]/25 bg-white py-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
              Google Business Profile Service Area · 22,500 Acres
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
              Premier Summerlin &amp; Summerlin West Communities
            </h2>
            <p className="mt-2 text-sm text-[#475569] md:text-base">
              Between the 215 Beltway and Red Rock Canyon—compare guard-gated
              estates, golf clubs, new construction, and 55+ resort living.
            </p>
          </div>
          <Link
            href="/summerlin-west-villages-comparison"
            prefetch={false}
            className={btnOutlineDark}
          >
            Compare All Villages
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_VILLAGES.map((v) => {
            const meta = imageMeta(v.imageId);
            return (
              <Link
                key={v.name}
                href={v.href}
                prefetch={false}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#c6a769]/35 bg-[#faf8f4] shadow-sm transition hover:-translate-y-1 hover:border-[#c6a769] hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b1226]">
                  <Image
                    src={imageSrc(v.imageId)}
                    alt={meta.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8f6c2e]">
                    {v.tag}
                  </span>
                  <h3 className="font-serif text-2xl text-[#0b1226]">
                    {v.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {v.line}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-[#0b1226] group-hover:text-[#8f6c2e]">
                    Explore community
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GbpServicesSection() {
  return (
    <section
      aria-labelledby="gbp-services-heading"
      className="border-t border-[#c6a769]/25 bg-[#f2efe9] py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
              7 Verified Specialties · Google Business Profile
            </p>
            <h2
              id="gbp-services-heading"
              className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl"
            >
              Real Estate Services Across Summerlin, Las Vegas &amp; Henderson
            </h2>
            <p className="mt-2 text-sm text-[#475569] md:text-base">
              Every service listed on our verified Google Business Profile is
              delivered directly by {BUSINESS.agentName} with transparent data
              and local accountability.
            </p>
          </div>
          <a
            href={gbpProfileHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4 hover:text-[#8f6c2e]"
          >
            Verify all services on Google
            <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GBP_SERVICES.map((service, index) => {
            const meta = imageMeta(service.imageId);
            const isFeatureRow = index === GBP_SERVICES.length - 1;
            return (
              <article
                key={service.id}
                className={
                  isFeatureRow
                    ? 'group flex flex-col overflow-hidden rounded-2xl border border-[#c6a769]/45 bg-white shadow-sm transition hover:border-[#c6a769] hover:shadow-lg sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-2 lg:items-stretch'
                    : 'group flex flex-col overflow-hidden rounded-2xl border border-[#c6a769]/35 bg-white shadow-sm transition hover:border-[#c6a769] hover:shadow-lg'
                }
              >
                <div
                  className={
                    isFeatureRow
                      ? 'relative aspect-[16/9] w-full overflow-hidden bg-[#0b1226] lg:aspect-auto lg:min-h-[260px]'
                      : 'relative aspect-[16/9] w-full overflow-hidden bg-[#0b1226]'
                  }
                >
                  <Image
                    src={imageSrc(service.imageId)}
                    alt={meta.alt}
                    fill
                    sizes={
                      isFeatureRow
                        ? '(max-width: 1024px) 100vw, 50vw'
                        : '(max-width: 768px) 100vw, 33vw'
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-6 lg:p-8">
                  {isFeatureRow && (
                    <span className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
                      Featured Relocation &amp; Private Client Desk
                    </span>
                  )}
                  <h3 className="font-serif text-xl text-[#0b1226] lg:text-2xl">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] md:text-base">
                    {service.shortDescription}
                  </p>
                  <Link
                    href={service.href}
                    prefetch={false}
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#8f6c2e] hover:text-[#0b1226]"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GbpUpdatesSection() {
  return (
    <section
      aria-labelledby="gbp-updates-heading"
      className="bg-[#0b1226] py-16 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8c58e]">
              What’s New on Google Business Profile
            </p>
            <h2
              id="gbp-updates-heading"
              className="mt-2 font-serif text-3xl text-white md:text-4xl"
            >
              Latest Updates From {BUSINESS.gbpName}
            </h2>
            <p className="mt-2 text-sm text-white/80 md:text-base">
              Direct MLS maps, relocation alert onboarding, and pre-listing
              guidance published on our Google Business Profile.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={gbpProfileHref()}
              target="_blank"
              rel="noopener noreferrer"
              className={btnGold}
            >
              <ExternalLink className="h-4 w-4" aria-hidden />
              View All Google Updates
            </a>
            <a
              href={BUSINESS.newReviewUri}
              target="_blank"
              rel="noopener noreferrer"
              className={btnOutlineLight}
            >
              <Star className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              Write a Google Review
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {GBP_UPDATES.map((update) => {
            const meta = imageMeta(update.imageId);
            return (
              <article
                key={update.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#d8c58e]/30 bg-[#131e3a] shadow-lg"
              >
                <div className="relative aspect-[16/9] w-full bg-[#070c1a]">
                  <Image
                    src={imageSrc(update.imageId)}
                    alt={meta.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d8c58e]">
                    {update.badge}
                  </span>
                  <h3 className="mt-2 font-serif text-xl text-white">
                    {update.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {update.summary}
                  </p>
                  {update.external ? (
                    <a
                      href={update.actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#d8c58e] hover:underline"
                    >
                      {update.actionLabel}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  ) : (
                    <Link
                      href={update.actionHref}
                      prefetch={false}
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#d8c58e] hover:underline"
                    >
                      {update.actionLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function RedRockStrip() {
  const scenes: Array<{
    imageId: SiteImageId;
    title: string;
    caption: string;
  }> = [
    {
      imageId: 'red-rock-panoramic-1',
      title: 'Red Rock Canyon Escarpment Views',
      caption:
        'Protected Mojave sandstone cliffs sit minutes west of Summerlin West, preserving unobstructed desert horizons.',
    },
    {
      imageId: 'red-rock-panoramic-2',
      title: '200+ Miles of Connected Summerlin Trails',
      caption:
        'Landscaped village paths link residential enclaves directly to parks, Downtown Summerlin, and canyon trailheads.',
    },
  ];

  return (
    <section
      aria-labelledby="home-red-rock"
      className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
          Western Rim of Las Vegas · Red Rock Corridor
        </p>
        <h2
          id="home-red-rock"
          className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl"
        >
          Red Rock Canyon, Steps From Home
        </h2>
        <p className="mt-2 text-sm text-[#475569] md:text-base">
          Summerlin West borders the Red Rock Canyon National Conservation Area,
          pairing architectural desert residences with scenic trail access.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {scenes.map((scene) => {
          const meta = imageMeta(scene.imageId);
          return (
            <figure
              key={scene.imageId}
              className="overflow-hidden rounded-2xl border border-[#c6a769]/35 bg-white shadow-md"
            >
              <div className="relative aspect-[16/9] w-full bg-[#0b1226]">
                <Image
                  src={imageSrc(scene.imageId)}
                  alt={meta.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-6">
                <h3 className="font-serif text-xl text-[#0b1226]">
                  {scene.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">{scene.caption}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

function MarketLink() {
  const marketImg = imageMeta('market-luxury-sunset');
  return (
    <section
      aria-labelledby="home-market"
      className="border-y border-[#c6a769]/30 bg-white"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-14 md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
            Hyperlocal MLS Intelligence · ZIPs 89134–89144
          </p>
          <h2
            id="home-market"
            className="font-serif text-3xl text-[#0b1226] md:text-4xl"
          >
            This Month in Summerlin West
          </h2>
          <p className="max-w-[54ch] text-sm leading-relaxed text-[#475569] md:text-base">
            Review active inventory velocity, village-level pricing tiers, and
            buyer negotiation windows grounded in closed Las Vegas REALTORS® MLS
            sales.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href="/summerlin-west-market-snapshot"
              prefetch={false}
              className={btnNavy}
            >
              View Monthly Market Snapshot
            </Link>
            <Link
              href="/market-data"
              prefetch={false}
              className={btnOutlineDark}
            >
              Explore Full Market Data
            </Link>
          </div>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#c6a769]/40 shadow-lg">
          <Image
            src={imageSrc('market-luxury-sunset')}
            alt={marketImg.alt}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid items-center gap-10 md:grid-cols-[340px_1fr] md:gap-14">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-2xl border-2 border-[#c6a769]/45 bg-[#0b1226] shadow-xl md:mx-0">
          <Image
            src="/images/portrait-dr-jan-duffy.jpg"
            alt={`${BUSINESS.agentName}, ${BUSINESS.brokerage}`}
            fill
            sizes="(max-width: 768px) 340px, 340px"
            className="object-cover object-top"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
            {BUSINESS.brokerage} · NV License {BUSINESS.license}
          </p>
          <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
            Real Numbers, Street-Level Judgment
          </h2>
          <p className="text-base leading-relaxed text-[#334155]">
            With more than 500 buyers and sellers represented across Las Vegas
            and 35 years in the valley, {BUSINESS.agentName} knows which
            Summerlin West streets back onto open desert trails, which lots hold
            protected Red Rock sightlines, and what the last three comparable
            homes closed for.
          </p>
          <p className="text-base leading-relaxed text-[#334155]">
            Call directly. You work personally with {BUSINESS.agentName} from
            initial strategy through escrow recording.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a href="#contact" className={btnNavy}>
              Connect With Dr. Jan Duffy
            </a>
            <a
              href={gbpProfileHref()}
              target="_blank"
              rel="noopener noreferrer"
              className={btnOutlineDark}
            >
              <ExternalLink className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
              Google Business Profile
            </a>
            <a
              href={BUSINESS.newReviewUri}
              target="_blank"
              rel="noopener noreferrer"
              className={btnOutlineDark}
            >
              <Star className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
              Write a Google Review
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const INTENTS = [
  'Buy Luxury Home',
  'Sell My Home',
  'New Construction',
  'Relocation / Consult',
] as const;

function inquiryTypeFor(intent: string) {
  if (intent === 'Sell My Home') return 'Seller Inquiry' as const;
  if (intent === 'Buy Luxury Home' || intent === 'New Construction') {
    return 'Property Inquiry' as const;
  }
  return 'General Inquiry' as const;
}

function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  );
  const [error, setError] = useState('');
  const officeImg = imageMeta('h3-office');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const intent = String(form.get('intent') ?? '');
    const message = String(form.get('message') ?? '').trim();
    setStatus('sending');
    setError('');
    try {
      const result = await submitContactForm({
        formName: 'Home page contact',
        type: inquiryTypeFor(intent),
        fields: {
          name: String(form.get('name') ?? '').trim(),
          email: String(form.get('email') ?? '').trim(),
          phone: String(form.get('phone') ?? '').trim() || undefined,
          message:
            [intent ? `Looking to: ${intent}` : '', message]
              .filter(Boolean)
              .join('\n') || undefined,
        },
      });
      if (result.ok) {
        track('home_form_sent', { intent: intent || 'none' });
        setStatus('sent');
      } else {
        setStatus('error');
        setError(result.error);
      }
    } catch {
      setStatus('error');
      setError(LEAD_FORM_ERROR_MESSAGE);
    }
  }

  const input =
    'min-h-[48px] w-full rounded-lg border border-white/15 bg-white px-4 text-[#0b1226] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8c58e]';

  return (
    <section
      id="contact"
      className="border-t border-[#d8c58e]/30 bg-[#0b1226] text-white"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8c58e]">
            Private Consultation · {BUSINESS.gbpName}
          </p>
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Speak Directly With {BUSINESS.agentName}
          </h2>
          <p className="text-sm leading-relaxed text-white/80 md:text-base">
            Call, visit our West Twain Avenue office, or send a confidential
            note regarding buying, selling, new construction, investment,
            relocation, or estate advisory.
          </p>

          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#d8c58e]/30">
            <Image
              src={imageSrc('h3-office')}
              alt={officeImg.alt}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="mt-1 flex flex-col gap-1.5 text-sm text-white/85">
            <a
              href={telHref()}
              onClick={() => track('home_call_click', { place: 'contact' })}
              className="font-serif text-3xl text-[#d8c58e] hover:underline"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <span>{formattedAddress()}</span>
            <span>Open {BUSINESS.hoursLabel}</span>
            <div className="mt-2 flex flex-wrap gap-4 text-xs font-semibold">
              <a
                href={gbpProfileHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#d8c58e] hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                Google Business Profile
              </a>
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/85 hover:text-[#d8c58e]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden />
                Directions
              </a>
            </div>
          </div>
        </div>

        {status === 'sent' ? (
          <div
            role="status"
            className="flex flex-col justify-center gap-3 rounded-2xl border border-[#d8c58e]/35 bg-[#131e3a] p-8"
          >
            <p className="font-serif text-3xl text-[#d8c58e]">Thank you.</p>
            <p className="text-white/85">
              Your private inquiry has been delivered directly to{' '}
              {BUSINESS.agentName}. For immediate assistance, call{' '}
              {BUSINESS.phoneDisplay}.
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-3 rounded-2xl border border-[#d8c58e]/25 bg-[#131e3a]/80 p-6 md:p-8"
          >
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#d8c58e]">
                How can Dr. Jan help?
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {INTENTS.map((option) => (
                  <label key={option} className="cursor-pointer">
                    <input
                      type="radio"
                      name="intent"
                      value={option}
                      className="peer sr-only"
                    />
                    <span className="flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 px-3 text-center text-xs font-semibold text-white/90 transition-colors peer-checked:border-[#d8c58e] peer-checked:bg-[#d8c58e] peer-checked:text-[#0b1226]">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label htmlFor="home-name" className="text-sm font-semibold">
              Full Name
            </label>
            <input
              id="home-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className={input}
            />
            <label htmlFor="home-email" className="text-sm font-semibold">
              Email Address
            </label>
            <input
              id="home-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={input}
            />
            <label htmlFor="home-phone" className="text-sm font-semibold">
              Phone <span className="font-normal text-white/60">(optional)</span>
            </label>
            <input
              id="home-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className={input}
            />
            <label htmlFor="home-message" className="text-sm font-semibold">
              Village, Address, or Questions
            </label>
            <textarea
              id="home-message"
              name="message"
              rows={3}
              className={`${input} py-3`}
            />
            {status === 'error' && (
              <p role="alert" className="text-sm text-[#fca5a5]">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-2 min-h-[52px] rounded-lg bg-[#d8c58e] font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2] disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send Private Inquiry'}
            </button>
            <p className="text-xs text-white/65">
              Delivered directly to {BUSINESS.agentName} · Never sold to third
              parties.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function MobileActionBar() {
  const base =
    'flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-lg text-sm font-semibold';
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-[#d8c58e]/35 bg-[#0b1226]/98 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md md:hidden"
    >
      <a
        href={telHref()}
        onClick={() => track('home_call_click', { place: 'mobile-bar' })}
        className={`${base} bg-[#d8c58e] text-[#0b1226]`}
      >
        <Phone className="h-4 w-4" aria-hidden />
        Call
      </a>
      <a
        href={calendlyUrlFor('/', 'home-mobile-bar')}
        data-calendly-popup="page"
        data-calendly-medium="home-mobile-bar"
        onClick={() => track('home_tour_click', { place: 'mobile-bar' })}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border border-[#d8c58e]/60 text-white`}
      >
        <CalendarDays className="h-4 w-4 text-[#d8c58e]" aria-hidden />
        Consult
      </a>
      <a
        href={BUSINESS.realScoutMapSearchUrl}
        onClick={() => track('home_search_click', { place: 'mobile-bar' })}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border border-white/30 text-white`}
      >
        <Search className="h-4 w-4 text-[#d8c58e]" aria-hidden />
        MLS Map
      </a>
    </nav>
  );
}
