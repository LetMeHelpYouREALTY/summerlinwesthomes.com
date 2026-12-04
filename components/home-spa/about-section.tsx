'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import {
  BUSINESS,
  GBP_PRODUCTS,
  GBP_SERVICES,
  directionsHref,
  formattedAddress,
  gbpProfileHref,
  telHref,
} from '@/lib/business';
import { imageMeta, imageSrc } from '@/lib/images';

export default function AboutSection() {
  return (
    <div className="bg-[#faf8f4]">
      <PageHero
        imageId="hero-about"
        eyebrow={`Verified Google Business Profile · NV License ${BUSINESS.license}`}
        title={`About ${BUSINESS.gbpTitle}`}
        subtitle={`${BUSINESS.agentName}, ${BUSINESS.agentCredentials} with ${BUSINESS.brokerage}. Serving Summerlin West, The Ridges, Red Rock Country Club, Sun City, and Del Webb from ${formattedAddress()}.`}
      >
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href={gbpProfileHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#d8c58e] px-6 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            View Google Business Profile
          </a>
          <a
            href={BUSINESS.gbpAppointmentUrl}
            data-calendly-popup="page"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1226]"
          >
            <CalendarDays className="h-4 w-4" aria-hidden />
            Book 30-Min Consultation
          </a>
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-[340px_1fr] md:gap-14">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-2xl border-2 border-[#c6a769]/50 bg-[#0b1226] shadow-xl">
            <Image
              src="/images/portrait-dr-jan-duffy.jpg"
              alt={`${BUSINESS.agentName}, ${BUSINESS.brokerage}`}
              fill
              sizes="340px"
              className="object-cover object-top"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
              Licensed Since 2008 · 35 Years in Las Vegas
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#0b1226] md:text-4xl">
              Direct Luxury Representation in Summerlin West
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#334155]">
              {BUSINESS.description}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#c6a769]/35 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]">
                  Verified Office Location
                </p>
                <p className="mt-1 flex items-start gap-2 text-sm font-medium text-[#0b1226]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6c2e]" aria-hidden />
                  {formattedAddress()}
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  {BUSINESS.hoursLabel}
                </p>
              </div>
              <div className="rounded-xl border border-[#c6a769]/35 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]">
                  Direct Line &amp; Brokerage
                </p>
                <a
                  href={telHref()}
                  className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#0b1226] hover:text-[#8f6c2e]"
                >
                  <Phone className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                  {BUSINESS.phoneDisplay}
                </a>
                <p className="mt-1 text-xs text-[#475569]">
                  {BUSINESS.brokerage} · {BUSINESS.license}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0b1226] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#131e3a]"
              >
                <Navigation className="h-4 w-4 text-[#d8c58e]" aria-hidden />
                Get Directions
              </a>
              <a
                href={BUSINESS.newReviewUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#0b1226]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1226] transition hover:border-[#0b1226]"
              >
                <Star className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                Write a Google Review
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#c6a769]/25 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
            West Twain Avenue Office · ZIPs {BUSINESS.serviceZipCodes.join(' · ')}
          </p>
          <h2 className="mt-2 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Three Pillars of Our Summerlin Practice
          </h2>
          <div className="mt-8">
            <HeadingPhotoGrid
              items={[
                {
                  imageId: 'h3-office',
                  heading: 'West Twain Avenue Advisory Office',
                  text: `Meet privately at ${formattedAddress()}, minutes from Downtown Summerlin and the 215 Beltway.`,
                },
                {
                  imageId: 'section-downtown-summerlin',
                  heading: 'Deep Summerlin West Village Mastery',
                  text: 'Street-level knowledge of The Ridges, Red Rock Country Club, The Paseos, The Crossing, Stonebridge, Sun City, and Del Webb.',
                },
                {
                  imageId: 'h3-closing-table',
                  heading: 'Discreet Specialized Representation',
                  text: 'Experienced coordination for luxury estates, new construction, investment acquisitions, relocation, divorce, and probate sales.',
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-[#c6a769]/25 bg-[#f2efe9] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Verified Google Business Profile Services
          </h2>
          <p className="mx-auto mt-3 mb-10 max-w-2xl text-center text-sm text-[#475569] md:text-base">
            Every specialty listed on our Google Business Profile is backed by
            dedicated tools, including {GBP_PRODUCTS.slice(0, 4).join(', ')}, and{' '}
            {GBP_PRODUCTS[4]}.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GBP_SERVICES.map((service, index) => {
              const meta = imageMeta(service.imageId);
              const isFeatureRow = index === GBP_SERVICES.length - 1;
              return (
                <Link
                  key={service.id}
                  href={service.href}
                  prefetch={false}
                  className={
                    isFeatureRow
                      ? 'group flex flex-col overflow-hidden rounded-2xl border border-[#c6a769]/45 bg-white shadow-sm transition hover:border-[#c6a769] hover:shadow-lg sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-2 lg:items-stretch'
                      : 'group flex flex-col overflow-hidden rounded-2xl border border-[#c6a769]/35 bg-white shadow-sm transition hover:border-[#c6a769] hover:shadow-lg'
                  }
                >
                  <div
                    className={
                      isFeatureRow
                        ? 'relative aspect-[16/9] w-full overflow-hidden bg-[#0b1226] lg:aspect-auto lg:min-h-[240px]'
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
                  <div className="flex flex-1 flex-col justify-center p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]">
                      <ShieldCheck className="h-4 w-4" aria-hidden />
                      Verified GBP Service
                    </div>
                    <h3 className="mt-2 font-serif text-xl text-[#0b1226]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569]">
                      {service.shortDescription}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#0b1226]">
                      {service.ctaLabel}
                      <ArrowRight className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 text-center">
            <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
              Curated Summerlin West Residences on the Market
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#475569] md:text-base">
              Preview active luxury homes in Summerlin West before scheduling
              your private tour from our West Twain Avenue office.
            </p>
          </div>
          <SectionImage
            imageId="h3-showing"
            caption="Private showing preparation with Dr. Jan Duffy across Summerlin West."
            className="mx-auto mb-8 max-w-4xl"
          />
          <div
            className="rounded-2xl border border-[#c6a769]/35 bg-[#faf8f4] p-6 shadow-sm"
            dangerouslySetInnerHTML={{
              __html: `<realscout-office-listings agent-encoded-id="${BUSINESS.realScoutAgentId}" sort-order="NEWEST" listing-status="For Sale" property-types="SFR,MF,TC" price-min="650000" price-max="3500000"></realscout-office-listings>`,
            }}
          />
        </div>
      </section>

      <ImageCta
        imageId="h3-twain-office"
        title="Schedule a Private Meeting at Our West Twain Office"
        subtitle={`${BUSINESS.gbpTitle} · ${formattedAddress()} · Open ${BUSINESS.hoursLabel}.`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{
          href: gbpProfileHref(),
          label: 'Open Google Business Profile',
          external: true,
        }}
      />
    </div>
  );
}
