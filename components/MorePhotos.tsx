import Image from "next/image";
import type { GallerySlide } from "@/lib/product";

interface MorePhotosProps {
  slides: GallerySlide[];
}

export default function MorePhotos({ slides }: MorePhotosProps) {
  const imageSlides = slides.filter((slide) => slide.type === "image");
  const detailPriority = [
    "tabby-a61",
    "tabby-a3",
    "tabby-a6",
    "tabby-a5",
    "tabby-a8",
    "tabby-a99",
  ];

  const prioritized = detailPriority
    .map((id) => imageSlides.find((slide) => slide.id === id))
    .filter((slide): slide is GallerySlide => Boolean(slide));

  const prioritizedIds = new Set(prioritized.map((slide) => slide.id));
  const fallback = imageSlides.filter((slide) => !prioritizedIds.has(slide.id));
  const detailSlides = [...prioritized, ...fallback].slice(0, 6);

  const leftColumnSlides = detailSlides.filter((_, index) => index % 2 === 0);
  const rightColumnSlides = detailSlides.filter((_, index) => index % 2 === 1);

  return (
    <section className="flex flex-col items-center gap-[10px] px-page-x pb-2 pt-[92px]">
      <h2 className="w-full text-center text-[30px] leading-[1.25] tracking-[0.2px] [font-stretch:expanded]">
        More Photos
      </h2>

      <div className="grid w-full grid-cols-2 gap-[10px]">
        <div className="flex flex-col gap-[10px]">
          {leftColumnSlides.map((slide) => (
            <div key={slide.id} className="relative aspect-[170/232] w-full overflow-hidden border border-white bg-surface">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                sizes="(max-width: 430px) calc((100vw - 30px) / 2), 170px"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-[10px] pt-10">
          {rightColumnSlides.map((slide) => (
            <div key={slide.id} className="relative aspect-[170/232] w-full overflow-hidden border border-white bg-surface">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                sizes="(max-width: 430px) calc((100vw - 30px) / 2), 170px"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
