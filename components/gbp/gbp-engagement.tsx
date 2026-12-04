import {
  CalendarDays,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';
import SectionImage from '@/components/media/section-image';
import {
  BUSINESS,
  directionsHref,
  formattedAddress,
  gbpProfileHref,
  mapsPlaceHref,
  telHref,
} from '@/lib/business';

export default function GbpEngagement() {
  return (
    <section
      aria-label="Verified Google Business Profile location, hours, and client actions"
      className="border-t border-[#d8c58e]/40 bg-[#0b1226] px-4 py-14 text-white"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8c58e]">
            Verified Google Business Profile · {BUSINESS.primaryCategory}
          </p>
          <h2 className="mt-2 font-serif text-2xl text-white md:text-3xl">
            {BUSINESS.gbpTitle}
          </h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-[#d8c58e]/30">
            <SectionImage
              imageId="h3-twain-office"
              caption={`${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode} · ${BUSINESS.hoursLabel}`}
            />
          </div>
          <p className="mt-5 flex items-start gap-2.5 text-sm text-white/90 md:text-base">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-[#d8c58e]"
              aria-hidden
            />
            <span>{formattedAddress()}</span>
          </p>
          <p className="mt-1.5 text-sm text-white/80">
            Open {BUSINESS.hoursLabel} · {BUSINESS.brokerage} · NV License{' '}
            {BUSINESS.license}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={telHref()}
              className="inline-flex items-center gap-2 rounded-full bg-[#d8c58e] px-5 py-2.5 text-sm font-semibold text-[#0b1226] transition hover:-translate-y-0.5 hover:bg-[#ebdcb2]"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={gbpProfileHref()}
              className="inline-flex items-center gap-2 rounded-full border border-[#d8c58e] bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              Google Business Profile
            </a>
            <a
              href={directionsHref()}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              Directions
            </a>
            <a
              href={BUSINESS.newReviewUri}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Star className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              Write a Google Review
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#d8c58e]/30 bg-[#131e3a]/85 p-6 md:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c58e]">
              Private Client Representation
            </p>
            <h3 className="mt-1.5 font-serif text-2xl text-white">
              Tour The Ridges, Summerlin West &amp; Red Rock Country Club
            </h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-[#d8c58e]/25">
              <SectionImage
                imageId="service-private-client-office"
                caption="One-to-one advisory from initial consultation through closing."
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/85">
              {BUSINESS.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
            <a
              href={BUSINESS.gbpAppointmentUrl}
              data-calendly-popup="page"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#d8c58e] px-5 py-2.5 text-sm font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
            >
              <CalendarDays className="h-4 w-4" aria-hidden />
              Book 30-Min Consultation
            </a>
            <a
              href={mapsPlaceHref()}
              className="text-sm font-semibold text-[#d8c58e] underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open on Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
