import Link from 'next/link';
import { ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import OfficeLocator from '@/components/gbp/office-locator';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import {
  BUSINESS,
  directionsHref,
  formattedAddress,
  gbpProfileHref,
  mapsPlaceHref,
  telHref,
} from '@/lib/business';

export default function FindOurOfficePage() {
  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="h3-twain-office"
        eyebrow={`Verified Office Pin · ${BUSINESS.gbpTitle}`}
        title="Summerlin Real Estate Office at 10777 W Twain Ave #333"
        subtitle={`${BUSINESS.gbpTitle} · ${formattedAddress()} · ${BUSINESS.hoursLabel} · ${BUSINESS.phoneDisplay}`}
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
          <p className="aeo-direct-answer mx-auto mt-3 mb-8 max-w-3xl text-center text-sm text-[#334155] md:text-base">
            {BUSINESS.gbpTitle} is at {formattedAddress()}. The verified map
            pin is {BUSINESS.latitude}, {BUSINESS.longitude}. The office is open{' '}
            {BUSINESS.hoursLabel}. Call {BUSINESS.phoneDisplay}.
          </p>
          <OfficeLocator />
          <address className="mx-auto mt-6 max-w-3xl text-center text-sm not-italic text-[#475569]">
            {BUSINESS.gbpTitle}
            <br />
            {formattedAddress()}
            <br />
            <a href={telHref()} className="font-semibold text-[#0b1226] hover:text-[#8f6c2e]">
              {BUSINESS.phoneDisplay}
            </a>
            {' · '}
            {BUSINESS.hoursLabel}
            {' · '}
            <a
              href={gbpProfileHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
            >
              Google Business Profile
            </a>
          </address>
        </div>
      </section>

      <section className="border-t border-[#c6a769]/25 bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
              How to Reach 10777 W Twain Ave #333
            </h2>
            <ol className="mt-6 space-y-4 text-sm leading-relaxed text-[#334155]">
              <li>
                <span className="font-semibold text-[#0b1226]">1. Open the map.</span>{' '}
                The only pin is {formattedAddress()}.
              </li>
              <li>
                <span className="font-semibold text-[#0b1226]">2. Set a start point.</span>{' '}
                Type an address or ZIP, or choose Use my location.
              </li>
              <li>
                <span className="font-semibold text-[#0b1226]">3. Follow the route.</span>{' '}
                Show the route here, or{' '}
                <a
                  href={directionsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
                >
                  open driving directions in Google Maps
                </a>
                . Call {BUSINESS.phoneDisplay} if you want a meeting time first.
              </li>
            </ol>
            <p className="mt-6 text-sm text-[#475569]">
              The office is on West Twain Avenue near Downtown Summerlin and the
              215 Beltway. See the same three places from above on the{' '}
              <Link
                href="/summerlin-in-3d"
                className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
              >
                Summerlin West 3D tour
              </Link>
              . For commute context, see{' '}
              <Link
                href="/transportation"
                className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
              >
                Summerlin West transportation and Harry Reid Airport access
              </Link>
              .
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-[#0b1226] md:text-4xl">
              Verified Office Facts
            </h2>
            <dl className="mt-6 divide-y divide-[#c6a769]/30 rounded-2xl border border-[#c6a769]/35 bg-[#faf8f4] text-sm">
              <div className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-[#8f6c2e]">Address</dt>
                <dd>{formattedAddress()}</dd>
              </div>
              <div className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-[#8f6c2e]">Coordinates</dt>
                <dd>
                  {BUSINESS.latitude}, {BUSINESS.longitude}
                </dd>
              </div>
              <div className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-[#8f6c2e]">Hours</dt>
                <dd>{BUSINESS.hoursLabel}</dd>
              </div>
              <div className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-[#8f6c2e]">Phone</dt>
                <dd>
                  <a href={telHref()} className="font-semibold text-[#0b1226] hover:text-[#8f6c2e]">
                    {BUSINESS.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-[#8f6c2e]">Agent</dt>
                <dd>
                  {BUSINESS.agentName}, {BUSINESS.agentCredentials}, NV{' '}
                  {BUSINESS.license}
                </dd>
              </div>
              <div className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-[#8f6c2e]">Brokerage</dt>
                <dd>{BUSINESS.brokerage}</dd>
              </div>
              <div className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-[#8f6c2e]">Google pin</dt>
                <dd>
                  <a
                    href={mapsPlaceHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
                  >
                    Place ID {BUSINESS.placeId}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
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
              <li>
                <Link
                  href="/about"
                  className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4 hover:text-[#8f6c2e]"
                >
                  About Dr. Jan Duffy at the West Twain office
                </Link>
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
