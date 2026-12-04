'use client';

import { usePathname } from 'next/navigation';
import {
  CalendarDays,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';
import {
  BUSINESS,
  directionsHref,
  gbpProfileHref,
  telHref,
} from '@/lib/business';
import { getRouteSeo } from '@/lib/route-seo';

type AeoGbpStripProps = {
  path?: string;
};

/**
 * Visible AEO (Answer Engine Optimization) + Google Business Profile
 * authority strip rendered across every page. Provides a concise, quotable
 * direct answer paired with verified GBP NAP and direct links to
 * https://share.google/jIqAhiIrDOHXMN53Q.
 */
export default function AeoGbpStrip({ path }: AeoGbpStripProps) {
  const pathname = usePathname() || '/';
  const seo = getRouteSeo(path ?? pathname);

  return (
    <section
      aria-label="Quick answer and verified Google Business Profile details"
      className="border-y border-[#c6a769]/35 bg-[#faf8f4] px-4 py-8"
    >
      <div className="mx-auto max-w-6xl rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-sm md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
              {seo.aeoEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-xl font-normal text-[#0b1226] md:text-2xl">
              {seo.aeoQuestion}
            </h2>
            <p className="aeo-direct-answer mt-3 text-sm leading-relaxed text-[#334155] md:text-base">
              {seo.aeoAnswer}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {seo.geoFocus
                .filter((area) => !/10777|twain ave/i.test(area))
                .slice(0, 5)
                .map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center rounded-full border border-[#c6a769]/35 bg-[#faf8f4] px-3 py-1 text-xs font-medium text-[#0b1226]"
                  >
                    {area}
                  </span>
                ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#0b1226]/10 bg-[#0b1226] p-5 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d8c58e]">
              Verified Google Business Profile
            </p>
            <p className="mt-1 font-serif text-lg text-white">
              {BUSINESS.gbpTitle}
            </p>
            <p className="mt-2 flex items-start gap-2 text-xs text-white/80">
              <MapPin
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d8c58e]"
                aria-hidden
              />
              <span>{BUSINESS.hoursLabel}</span>
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold">
              <a
                href={gbpProfileHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#d8c58e] px-3 py-2 text-[#0b1226] transition hover:bg-[#e5d5a7]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                Google Profile
              </a>
              <a
                href={telHref()}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-3 py-2 text-white transition hover:bg-white/15"
              >
                <Phone className="h-3.5 w-3.5 text-[#d8c58e]" aria-hidden />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-white/90 transition hover:bg-white/10"
              >
                <Navigation className="h-3.5 w-3.5 text-[#d8c58e]" aria-hidden />
                Directions
              </a>
              <a
                href={BUSINESS.gbpAppointmentUrl}
                data-calendly-popup="page"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-white/90 transition hover:bg-white/10"
              >
                <CalendarDays
                  className="h-3.5 w-3.5 text-[#d8c58e]"
                  aria-hidden
                />
                30-Min Consult
              </a>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-white/75">
              <span>{BUSINESS.brokerage}</span>
              <a
                href={BUSINESS.newReviewUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#d8c58e] hover:underline"
              >
                <Star className="h-3 w-3" aria-hidden />
                Write a Google Review
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
