'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import SectionImage from '@/components/media/section-image';
import { type CalendlyIntent, calendlyUrlFor } from '@/lib/calendly';
import { BUSINESS, gbpProfileHref } from '@/lib/business';

type CalendlyInlineSectionProps = {
  title?: string;
  description?: string;
  /** Event to embed; defaults to the page's intent. */
  intent?: CalendlyIntent;
};

export default function CalendlyInlineSection({
  title = 'Schedule a Private Consultation',
  description = `Book a one-on-one strategy call with ${BUSINESS.agentName} (${BUSINESS.license}).`,
  intent,
}: CalendlyInlineSectionProps) {
  const pathname = usePathname() || '/';
  const url = calendlyUrlFor(pathname, 'inline', intent);
  const parentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;
    const mount = () => {
      if (!window.Calendly) return false;
      parent.innerHTML = '';
      window.Calendly.initInlineWidget({ url, parentElement: parent });
      return true;
    };
    if (mount()) return;
    const timer = window.setInterval(() => {
      if (mount()) window.clearInterval(timer);
    }, 300);
    return () => window.clearInterval(timer);
  }, [url]);

  return (
    <section className="border-t border-[#c6a769]/30 bg-white px-4 py-10 md:px-6">
      <div className="mx-auto max-w-5xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
          Verified GBP Appointment Booking · {BUSINESS.hoursLabel}
        </p>
        <h2 className="mt-1 mb-3 text-center font-serif text-2xl text-[#0b1226] md:text-3xl">
          {title}
        </h2>
        <p className="mx-auto mb-6 max-w-2xl text-center text-sm text-[#475569]">
          {description}
        </p>
        <SectionImage
          imageId="service-private-client-office"
          caption={`Private consultations in person at ${BUSINESS.streetAddress} or by phone at ${BUSINESS.phoneDisplay}.`}
          className="mb-6"
        />
        <div ref={parentRef} className="min-h-[680px] w-full" />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={url}
            data-calendly-popup="page"
            data-calendly-medium="inline-button"
            className="inline-flex items-center rounded-lg bg-[#0b1226] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#131e3a]"
          >
            Open Appointment Calendar
          </a>
          <a
            href={gbpProfileHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg border border-[#c6a769]/60 px-5 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
          >
            Google Business Profile
          </a>
        </div>
      </div>
    </section>
  );
}
