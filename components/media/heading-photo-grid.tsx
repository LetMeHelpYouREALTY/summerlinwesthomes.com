import Image from 'next/image';
import { imageMeta, imageSrc, type SiteImageId } from '@/lib/images';

type HeadingPhotoGridProps = {
  items: Array<{
    imageId: SiteImageId;
    heading: string;
    text: string;
  }>;
  columns?: 2 | 3 | 4;
};

function columnClass(columns: 2 | 3 | 4): string {
  switch (columns) {
    case 2:
      return 'grid gap-6 md:grid-cols-2';
    case 3:
      return 'grid gap-6 md:grid-cols-3';
    case 4:
      return 'grid gap-6 md:grid-cols-2 lg:grid-cols-4';
    default: {
      const exhaustive: never = columns;
      return exhaustive;
    }
  }
}

export default function HeadingPhotoGrid({
  items,
  columns = 3,
}: HeadingPhotoGridProps) {
  return (
    <div className={columnClass(columns)}>
      {items.map((item) => {
        const meta = imageMeta(item.imageId);
        return (
          <article
            key={item.heading}
            className="group overflow-hidden rounded-2xl border border-[#c6a769]/35 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#c6a769]/70 hover:shadow-lg"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#0b1226]">
              <Image
                src={imageSrc(item.imageId)}
                alt={meta.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="mb-2 font-serif text-xl font-normal text-[#0b1226]">
                {item.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">
                {item.text}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
