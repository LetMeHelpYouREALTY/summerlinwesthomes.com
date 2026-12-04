'use client';

import { FormEvent, useState } from 'react';
import { ExternalLink, LocateFixed, MapPin, Navigation, Phone } from 'lucide-react';
import {
  BUSINESS,
  directionsHref,
  formattedAddress,
  gbpProfileHref,
  mapsDirectionsEmbedSrc,
  mapsEmbedSrc,
  mapsPlaceHref,
  telHref,
} from '@/lib/business';

type GeoStatus = 'idle' | 'locating' | 'ready' | 'denied' | 'unavailable';

export default function OfficeLocator() {
  const [origin, setOrigin] = useState('');
  const [appliedOrigin, setAppliedOrigin] = useState('');
  const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle');

  const mapSrc = appliedOrigin
    ? mapsDirectionsEmbedSrc(appliedOrigin)
    : mapsEmbedSrc();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = origin.trim();
    if (!next) return;
    setAppliedOrigin(next);
    setGeoStatus('ready');
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setGeoStatus('unavailable');
      return;
    }
    setGeoStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next = `${position.coords.latitude},${position.coords.longitude}`;
        setOrigin('Your current location');
        setAppliedOrigin(next);
        setGeoStatus('ready');
      },
      () => {
        setGeoStatus('denied');
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 },
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#c6a769]/40 bg-[#0b1226] shadow-md lg:grid lg:h-[70vh] lg:min-h-[640px] lg:grid-cols-[22rem_1fr]">
      <div className="flex flex-col gap-5 p-5 text-white md:p-6">
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <label
            htmlFor="office-origin"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d8c58e]"
          >
            Directions from
          </label>
          <input
            id="office-origin"
            name="origin"
            value={origin}
            onChange={(event) => setOrigin(event.target.value)}
            placeholder="Address, place, or ZIP"
            autoComplete="street-address"
            className="min-h-11 rounded-lg border border-white/15 bg-white px-3 text-sm text-[#0b1226]"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#d8c58e] px-4 text-sm font-semibold text-[#0b1226] transition hover:bg-[#ebdcb2]"
            >
              <Navigation className="h-4 w-4" aria-hidden />
              Show route
            </button>
            <button
              type="button"
              onClick={useMyLocation}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 px-4 text-sm font-semibold text-white transition hover:border-[#d8c58e]"
            >
              <LocateFixed className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              {geoStatus === 'locating' ? 'Locating…' : 'Use my location'}
            </button>
          </div>
          {geoStatus === 'denied' ? (
            <p className="text-xs text-[#f3d7d7]">
              Location access is off. Type a starting address instead.
            </p>
          ) : null}
          {geoStatus === 'unavailable' ? (
            <p className="text-xs text-[#f3d7d7]">
              This browser cannot share a location. Type a starting address.
            </p>
          ) : null}
        </form>

        <article className="rounded-xl border border-[#d8c58e]/30 bg-white/5 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d8c58e]">
            1 office
          </p>
          <h3 className="mt-1 font-serif text-xl text-white">{BUSINESS.gbpTitle}</h3>
          <p className="mt-2 flex items-start gap-2 text-sm text-white/85">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d8c58e]" aria-hidden />
            <span>
              {formattedAddress()}
              <span className="mt-1 block text-white/70">{BUSINESS.hoursLabel}</span>
            </span>
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm font-semibold">
            <a href={telHref()} className="inline-flex items-center gap-2 text-[#d8c58e] hover:underline">
              <Phone className="h-4 w-4" aria-hidden />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={directionsHref(appliedOrigin || undefined)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-[#d8c58e]"
            >
              <Navigation className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              Open driving directions
            </a>
            <a
              href={mapsPlaceHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-[#d8c58e]"
            >
              <ExternalLink className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              Open the Google pin
            </a>
            <a
              href={gbpProfileHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-[#d8c58e]"
            >
              <ExternalLink className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              Google Business Profile
            </a>
          </div>
        </article>
      </div>

      <div className="h-[28rem] min-h-[24rem] bg-[#131e3a] lg:h-auto">
        <iframe
          key={mapSrc}
          src={mapSrc}
          title={
            appliedOrigin
              ? `Driving directions to ${BUSINESS.gbpTitle}, ${formattedAddress()}`
              : `Google Maps pin for ${BUSINESS.gbpTitle}, ${formattedAddress()}`
          }
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
