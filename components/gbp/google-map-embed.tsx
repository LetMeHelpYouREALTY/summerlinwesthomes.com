import {
  BUSINESS,
  gbpProfileHref,
  mapsEmbedSrc,
  mapsPlaceHref,
} from '@/lib/business';

export default function GoogleMapEmbed({
  title = `${BUSINESS.gbpTitle} on Google Maps`,
}: {
  title?: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#d8c58e]/40 bg-[#0b1226] shadow-xl">
      <iframe
        title={title}
        src={mapsEmbedSrc()}
        className="h-72 w-full border-0 md:h-80"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-col gap-1 bg-[#0b1226] px-4 py-3 text-center text-xs text-white/85">
        <p>
          Verified Pin:{' '}
          <a
            href={mapsPlaceHref()}
            className="font-semibold text-[#d8c58e] underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {BUSINESS.streetAddress}, {BUSINESS.addressLocality},{' '}
            {BUSINESS.addressRegion} {BUSINESS.postalCode}
          </a>
        </p>
        <p>
          <a
            href={gbpProfileHref()}
            className="font-semibold text-white/80 underline-offset-2 hover:text-[#d8c58e] hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Google Business Profile ({BUSINESS.gbpName})
          </a>
        </p>
      </div>
    </div>
  );
}
