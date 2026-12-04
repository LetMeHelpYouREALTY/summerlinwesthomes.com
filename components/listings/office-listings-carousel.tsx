import CalendlyAfterListings from '@/components/calendly-after-listings';
import { BUSINESS } from '@/lib/business';

type OfficeListingsCarouselProps = {
  priceMin?: string;
  propertyTypes?: string;
};

/** Live RealScout office listings, placed directly under every page hero. */
export default function OfficeListingsCarousel({
  priceMin = '500000',
  propertyTypes = 'SFR,MF,TC',
}: OfficeListingsCarouselProps) {
  return (
    <section
      id="office-listings-carousel"
      aria-label="Featured Summerlin West live homes for sale"
      className="scroll-mt-36 border-b border-[#c6a769]/30 bg-[#f2efe9] px-4 py-12"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
          Homes for sale · updated through the day
        </p>
        <h2 className="mt-2 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
          Featured Summerlin West Luxury Listings
        </h2>
        <p className="mx-auto mt-3 mb-8 max-w-2xl text-center text-sm text-[#475569] md:text-base">
          Homes for sale, chosen by {BUSINESS.gbpTitle}. Call{' '}
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
          >
            {BUSINESS.phoneDisplay}
          </a>{' '}
          daily 8:00 AM–8:00 PM for private showings.
        </p>
        <div
          dangerouslySetInnerHTML={{
            __html: `<realscout-office-listings agent-encoded-id="${BUSINESS.realScoutAgentId}" sort-order="NEWEST" listing-status="For Sale" property-types="${propertyTypes}" price-min="${priceMin}"></realscout-office-listings>`,
          }}
        />
        <CalendlyAfterListings />
      </div>
    </section>
  );
}
