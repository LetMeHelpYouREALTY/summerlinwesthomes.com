import Image from 'next/image';
import { imageMeta, imageSrc, type SiteImageId } from '@/lib/images';

type HeadingCardPhotoProps = {
  imageId: SiteImageId;
  title: string;
  subtitle?: string;
};

export default function HeadingCardPhoto({
  imageId,
  title,
  subtitle,
}: HeadingCardPhotoProps) {
  const meta = imageMeta(imageId);

  return (
    <div className="group relative h-52 overflow-hidden bg-[#0b1226]">
      <Image
        src={imageSrc(imageId)}
        alt={meta.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1226]/90 via-[#0b1226]/40 to-transparent" />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white">
        <h3 className="font-serif text-2xl font-normal text-white">{title}</h3>
        {subtitle ? (
          <p className="mt-1 text-sm font-medium text-[#ebdcb2]">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}
