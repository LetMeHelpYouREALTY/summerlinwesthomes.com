'use client';

import { usePathname } from 'next/navigation';
import { CalendarDays, ExternalLink } from 'lucide-react';
import { BUSINESS, gbpProfileHref } from '@/lib/business';
import { calendlyUrlFor } from '@/lib/calendly';

/** Booking strip placed directly after a RealScout listings section. */
export default function CalendlyAfterListings() {
  const pathname = usePathname() || '/';

  return (
    <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center justify-between gap-4 rounded-2xl border border-[#c6a769]/40 bg-white px-6 py-5 shadow-sm sm:flex-row">
      <div>
        <p className="font-serif text-lg text-[#0b1226]">
          See a Summerlin residence you want to tour privately?
        </p>
        <p className="mt-0.5 text-sm text-[#475569]">
          Book a private showing or 30-minute consultation with{' '}
          {BUSINESS.agentName} ({BUSINESS.phoneDisplay}).
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={calendlyUrlFor(pathname, 'after-listings')}
          data-calendly-popup="page"
          data-calendly-medium="after-listings"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#0b1226] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#131e3a]"
        >
          <CalendarDays className="h-4 w-4 text-[#d8c58e]" aria-hidden />
          Schedule Private Tour
        </a>
        <a
          href={gbpProfileHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#c6a769]/60 px-4 py-3 text-xs font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
        >
          <ExternalLink className="h-3.5 w-3.5 text-[#8f6c2e]" aria-hidden />
          Google Profile
        </a>
      </div>
    </div>
  );
}
