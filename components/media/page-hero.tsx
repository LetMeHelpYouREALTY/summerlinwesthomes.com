import Image from 'next/image';
import OfficeListingsCarousel from '@/components/listings/office-listings-carousel';
import { imageMeta, imageSrc, type SiteImageId } from '@/lib/images';
import { BUSINESS } from '@/lib/business';

type PageHeroProps = {
  imageId: SiteImageId;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  children?: React.ReactNode;
  priority?: boolean;
  /** Search page renders the same carousel itself so filters can update it. */
  showListings?: boolean;
};

export default function PageHero({
  imageId,
  title,
  subtitle,
  eyebrow = `${BUSINESS.gbpTitle} · Las Vegas, NV ${BUSINESS.postalCode}`,
  children,
  priority = true,
  showListings = true,
}: PageHeroProps) {
  const meta = imageMeta(imageId);
  const src = imageSrc(imageId);

  return (
    <>
    <section className="relative flex min-h-[28rem] items-end overflow-hidden bg-[#0b1226] md:min-h-[34rem]">
      <Image
        src={src}
        alt={meta.alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#0b1226]/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1226]/20 via-[#0b1226]/45 to-[#0b1226]/88" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-14 pt-24 text-center text-white md:pb-16">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d8c58e]">
          {eyebrow}
        </p>
        <h1 className="luxury-hero-title mx-auto mb-4 max-w-4xl text-balance text-4xl font-normal leading-[1.08] text-white md:text-6xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mb-6 max-w-3xl text-base font-normal leading-relaxed text-white/90 md:text-xl">
            {subtitle}
          </p>
        ) : null}
        {children}
      </div>
    </section>
    {showListings ? <OfficeListingsCarousel /> : null}
    </>
  );
}
