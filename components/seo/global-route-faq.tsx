'use client';

import { usePathname } from 'next/navigation';
import { ExternalLink, Phone } from 'lucide-react';
import SectionImage from '@/components/media/section-image';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';
import { getRouteSeo } from '@/lib/route-seo';

/**
 * Visible route-matched FAQ section paired with SSR FAQPage JSON-LD
 * emitted by <PageSchema /> (avoiding duplicate FAQPage scripts).
 */
export default function GlobalRouteFaq() {
  const pathname = usePathname() || '/';
  const seo = getRouteSeo(pathname);

  return (
    <section
      aria-label="Frequently asked questions"
      className="border-t border-[#c6a769]/35 bg-[#faf8f4] px-4 py-14"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
          Answers &amp; Local Guidance · {BUSINESS.gbpName}
        </p>
        <h2 className="mt-2 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
          Frequently Asked Questions — {seo.breadcrumbLabel}
        </h2>
        <p className="mx-auto mt-3 mb-8 max-w-2xl text-center text-sm text-[#475569] md:text-base">
          Verified local guidance from {BUSINESS.gbpTitle} ({BUSINESS.streetAddress},{' '}
          {BUSINESS.addressLocality}, {BUSINESS.addressRegion} {BUSINESS.postalCode}).
        </p>

        <SectionImage
          imageId={seo.faqImageId}
          caption={`${seo.breadcrumbLabel} — local advisory from ${BUSINESS.gbpTitle}`}
          className="mb-8"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {seo.faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm transition hover:border-[#c6a769]/70 hover:shadow-md"
            >
              <h3 className="font-serif text-xl text-[#0b1226]">
                {faq.question}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#334155] md:text-base">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
          <a
            href={telHref()}
            className="inline-flex items-center gap-2 rounded-full bg-[#0b1226] px-6 py-2.5 font-semibold text-white transition hover:bg-[#131e3a]"
          >
            <Phone className="h-4 w-4 text-[#d8c58e]" aria-hidden />
            Ask Dr. Jan Duffy · {BUSINESS.phoneDisplay}
          </a>
          <a
            href={gbpProfileHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0b1226]/25 bg-white px-6 py-2.5 font-semibold text-[#0b1226] transition hover:border-[#0b1226]"
          >
            <ExternalLink className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
            View Google Business Profile
          </a>
        </div>
      </div>
    </section>
  );
}
