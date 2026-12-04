import Link from 'next/link';
import { ExternalLink, Navigation, Phone, Star } from 'lucide-react';
import GbpEngagement from '@/components/gbp/gbp-engagement';
import GoogleMapEmbed from '@/components/gbp/google-map-embed';
import {
  BUSINESS,
  GBP_SERVICES,
  directionsHref,
  formattedAddress,
  gbpProfileHref,
  telHref,
} from '@/lib/business';

const BUYER_LINKS = [
  { href: '/', label: 'Summerlin West Homes for Sale' },
  { href: '/properties/search', label: 'West Summerlin Homes for Sale' },
  { href: '/listings', label: 'Browse Summerlin West Homes' },
  { href: '/buying-guide', label: 'Summerlin West Home Buying Guide' },
  { href: '/home-valuation', label: 'Summerlin West Home Valuation' },
  { href: '/sell-your-home', label: 'Sell Your Summerlin Home' },
  { href: '/mortgage-calculator', label: 'Luxury Mortgage Calculator' },
] as const;

const AREA_LINKS = [
  { href: '/villages', label: 'Summerlin West Villages Guide' },
  {
    href: '/summerlin-west-villages-comparison',
    label: 'Compare Summerlin West Villages',
  },
  { href: '/market-data', label: 'Summerlin West Market Data' },
  {
    href: '/summerlin-west-market-snapshot',
    label: 'Monthly Market Snapshot',
  },
  { href: '/amenities', label: 'Golf, Dining & Red Rock Amenities' },
  { href: '/schools', label: 'Schools Serving Summerlin West' },
  { href: '/transportation', label: 'Commutes & Harry Reid Airport' },
  {
    href: '/summerlin-west-schools-commute-amenities',
    label: 'Relocation Planning Guide',
  },
  { href: '/about', label: 'About Dr. Jan Duffy' },
  { href: '/find-our-office', label: 'Find Our Summerlin Office' },
  { href: '/summerlin-in-3d', label: 'Summerlin West in 3D' },
] as const;

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <GbpEngagement />
      <div className="border-t border-[#d8c58e]/20 bg-[#070c1a] px-4 py-14 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d8c58e]">
              {BUSINESS.primaryCategory} · Clark County, NV
            </p>
            <h2 className="mt-2 font-serif text-xl text-white">
              {BUSINESS.gbpTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {formattedAddress()}
              <br />
              <a
                href={telHref()}
                className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#d8c58e] hover:underline"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden />
                {BUSINESS.phoneDisplay}
              </a>
              <br />
              Hours: {BUSINESS.hoursLabel}
            </p>
            <div className="mt-4 flex flex-col gap-2 text-xs font-semibold">
              <a
                href={gbpProfileHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#d8c58e] hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                See us on Google
              </a>
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#d8c58e]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden />
                Get Directions to 10777 W Twain Ave #333
              </a>
              <a
                href={BUSINESS.newReviewUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#d8c58e]"
              >
                <Star className="h-3.5 w-3.5" aria-hidden />
                Write a Google Review
              </a>
            </div>
            <p className="mt-4 text-xs text-white/65">
              ZIP Codes Served: {BUSINESS.serviceZipCodes.join(' · ')}
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-serif text-lg text-[#d8c58e]">
              Client Services
            </h3>
            <ul className="space-y-2 text-sm">
              {BUYER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="text-white/80 transition hover:text-[#d8c58e]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#d8c58e]">
              What we help with
            </h4>
            <ul className="space-y-1 text-xs text-white/70">
              {GBP_SERVICES.map((service) => (
                <li key={service.id}>{service.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-serif text-lg text-[#d8c58e]">
              Summerlin Guides
            </h3>
            <ul className="space-y-2 text-sm">
              {AREA_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="text-white/80 transition hover:text-[#d8c58e]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-serif text-lg text-[#d8c58e]">
              Visit Our Summerlin Office
            </h3>
            <GoogleMapEmbed />
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-center text-xs text-white/70">
          <p className="font-medium text-white/85">
            {BUSINESS.gbpTitle} · {BUSINESS.brokerage} · NV License{' '}
            {BUSINESS.license} · © {year}
          </p>
          <p className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BUSINESS.gbpAppointmentUrl}
              data-calendly-popup="page"
              className="font-semibold text-[#d8c58e] underline-offset-2 hover:underline"
            >
              Book a 30-Min Consultation
            </a>
            <span className="text-white/30">·</span>
            <a
              href={gbpProfileHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#d8c58e] underline-offset-2 hover:underline"
            >
              See us on Google
            </a>
            <span className="text-white/30">·</span>
            <a
              href="/llms.txt"
              className="text-white/70 underline-offset-2 hover:text-white hover:underline"
            >
              AI / LLMs Directory
            </a>
          </p>
          <p className="mx-auto mt-4 max-w-4xl leading-relaxed text-white/60">
            Home listings come from local Las Vegas brokers. The details are
            useful, and they are not guaranteed. Buyers should check square
            footage, property taxes, HOA fees, any special tax bills, and school
            zoning on their own. Equal Housing Opportunity.
          </p>
        </div>
      </div>
    </footer>
  );
}
