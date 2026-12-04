import Link from 'next/link';
import { Phone } from 'lucide-react';
import PhotorealisticStory from '@/components/maps/photorealistic-story';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import { BUSINESS, directionsHref, telHref } from '@/lib/business';
import { SUMMERLIN_STORY } from '@/lib/summerlin-story';

type SummerlinIn3dPageProps = {
  searchParams: Promise<{ chapter?: string | string[] }>;
};

export default async function SummerlinIn3dPage({ searchParams }: SummerlinIn3dPageProps) {
  const { chapter } = await searchParams;
  const requestedChapter = Array.isArray(chapter) ? chapter[0] : chapter;
  const initialStopId =
    SUMMERLIN_STORY.stops.find((stop) => stop.id === requestedChapter)?.id ??
    SUMMERLIN_STORY.stops[0].id;

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="red-rock-panoramic-1"
        eyebrow="Photorealistic 3D Tiles · Google Maps"
        title="Summerlin West 3D Tour"
        subtitle={`${BUSINESS.gbpTitle} · ${BUSINESS.phoneDisplay}`}
      >
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href="#summerlin-3d-tour"
            className="inline-flex items-center rounded-lg bg-[#d8c58e] px-6 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
          >
            Start the 3D tour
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

      <section id="summerlin-3d-tour" className="scroll-mt-36 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
            Three published pins · {BUSINESS.gbpName}
          </p>
          <h2 className="mt-2 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
            Fly the office, Downtown Summerlin, and Red Rock Canyon
          </h2>
          <p className="aeo-direct-answer mx-auto mt-3 mb-8 max-w-3xl text-center text-sm text-[#334155] md:text-base">
            The tour starts at the office pin, {BUSINESS.latitude},{' '}
            {BUSINESS.longitude}. Stop two is Downtown Summerlin at 1980 Festival Plaza
            Dr. Stop three is the Red Rock Canyon Visitor Center at 1000 Scenic Loop
            Drive. The office is open {BUSINESS.hoursLabel}. Call {BUSINESS.phoneDisplay}.
          </p>
          <PhotorealisticStory
            stops={SUMMERLIN_STORY.stops}
            initialStopId={initialStopId}
          />
        </div>
      </section>

      <section className="border-t border-[#c6a769]/25 bg-[#faf8f4] py-16">
        <div className="mx-auto max-w-6xl space-y-14 px-4">
          {SUMMERLIN_STORY.stops.map((stop, index) => (
            <article key={stop.id} id={stop.id} className="scroll-mt-36">
              <div className="grid items-center gap-8 md:grid-cols-2">
                <SectionImage imageId={stop.imageId} caption={stop.address} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6c2e]">
                    Stop {index + 1} of {SUMMERLIN_STORY.stops.length}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-[#0b1226]">{stop.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">{stop.body}</p>
                  <p className="mt-3 text-sm text-[#475569]">
                    Coordinates {stop.lat}, {stop.lng}.
                  </p>
                  <a
                    href={`/summerlin-in-3d?chapter=${stop.id}#summerlin-3d-tour`}
                    className="mt-4 inline-flex text-sm font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
                  >
                    Open this stop in the tour
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-serif text-3xl text-[#0b1226]">How to use the tour</h2>
          <ol className="mt-6 space-y-3 text-left text-sm leading-relaxed text-[#334155]">
            <li>
              <span className="font-semibold text-[#0b1226]">1. Pick a stop.</span> The
              office, Downtown Summerlin, and the Red Rock Canyon Visitor Center are the
              only three cameras.
            </li>
            <li>
              <span className="font-semibold text-[#0b1226]">2. Play or step through.</span>{' '}
              Play tour moves the camera every 7 seconds. Each stop also has its own link.
            </li>
            <li>
              <span className="font-semibold text-[#0b1226]">3. Come to the office.</span>{' '}
              Call {BUSINESS.phoneDisplay} or open driving directions to the office.
              Hours are {BUSINESS.hoursLabel}.
            </li>
          </ol>
          <p className="mt-6 text-sm text-[#475569]">
            Driving directions and the street-level pin live on{' '}
            <Link
              href="/find-our-office"
              className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
            >
              the office map
            </Link>
            . Village comparisons are on{' '}
            <Link
              href="/villages"
              className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
            >
              the Summerlin West villages guide
            </Link>
            .
          </p>
        </div>
      </section>

      <ImageCta
        imageId="h3-twain-office"
        title="Meet at the Office or Book a Showing"
        subtitle={`${BUSINESS.gbpTitle} · ${BUSINESS.phoneDisplay}`}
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
