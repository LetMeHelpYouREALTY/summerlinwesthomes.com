import { ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import {
  BUSINESS,
  directionsHref,
  formattedAddress,
  gbpProfileHref,
  mapsEmbedSrc,
  mapsPlaceHref,
  telHref,
} from '@/lib/business';

export default function FindOurOfficePage() {
  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="h3-twain-office"
        eyebrow={`Verified Office Pin · ${BUSINESS.gbpTitle}`}
        title="Find Our Summerlin Office"
        subtitle={`${formattedAddress()}. Open ${BUSINESS.hoursLabel}. Call ${BUSINESS.phoneDisplay} before you arrive.`}
      >
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href={directionsHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#d8c58e] px-6 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
          >
            <Navigation className="h-4 w-4" aria-hidden />
            Get Directions
          </a>
          <a
            href={telHref()}
            className="inline-flex items-center gap-2 rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b1226]"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
            Verified Google Maps Pin · {BUSINESS.gbpName}
          </p>
          <h2 className="mt-2 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Locate the West Twain Avenue Office
          </h2>
          <p className="mx-auto mt-3 mb-8 max-w-2xl text-center text-sm text-[#475569] md:text-base">
            This map is the verified Google Business Profile pin for{' '}
            {BUSINESS.gbpTitle}, at {formattedAddress()}.
          </p>
          <div className="h-[70vh] min-h-[28rem] overflow-hidden rounded-2xl border border-[#c6a769]/40 bg-[#0b1226] shadow-md md:min-h-[640px]">
            <iframe
              src={mapsEmbedSrc()}
              title={`Google Maps pin for ${BUSINESS.gbpTitle}, ${formattedAddress()}`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="mt-4 text-center text-sm">
            <a
              href={mapsPlaceHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4 hover:text-[#8f6c2e]"
            >
              Open this pin in Google Maps
            </a>
          </p>
        </div>
      </section>

      <section className="border-t border-[#c6a769]/25 bg-[#f2efe9] py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
          <SectionImage
            imageId="h3-office"
            caption="Private meetings at 10777 W Twain Ave #333, Las Vegas, NV 89135."
          />
          <div>
            <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
              Visit, Call, or Open the Business Profile
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-[#334155]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6c2e]" aria-hidden />
                <span>
                  {formattedAddress()}
                  <span className="mt-1 block text-[#475569]">
                    {BUSINESS.hoursLabel}
                  </span>
                </span>
              </li>
              <li>
                <a
                  href={telHref()}
                  className="inline-flex items-center gap-2 font-semibold text-[#0b1226] hover:text-[#8f6c2e]"
                >
                  <Phone className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={gbpProfileHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[#0b1226] hover:text-[#8f6c2e]"
                >
                  <ExternalLink className="h-4 w-4 text-[#8f6c2e]" aria-hidden />
                  Google Business Profile
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ImageCta
        imageId="h3-twain-office"
        title="Meet at the Office or on a Private Tour"
        subtitle={`${BUSINESS.gbpTitle} · NV License ${BUSINESS.license} · ${BUSINESS.brokerage}`}
        primary={{ href: telHref(), label: `Call ${BUSINESS.phoneDisplay}` }}
        secondary={{
          href: directionsHref(),
          label: 'Driving Directions',
          external: true,
        }}
      />
    </div>
  );
}
