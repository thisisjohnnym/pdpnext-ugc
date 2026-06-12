"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RelatedProduct } from "@/lib/product";

interface MoreLikeThisProps {
  items: RelatedProduct[];
}

export default function MoreLikeThis({ items }: MoreLikeThisProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState({ thumbWidth: 100, thumbOffset: 0 });

  const updateProgress = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }

    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    if (maxScroll <= 0) {
      setProgress({ thumbWidth: 100, thumbOffset: 0 });
      return;
    }

    const thumbWidth = (scroller.clientWidth / scroller.scrollWidth) * 100;
    const thumbOffset = (scroller.scrollLeft / maxScroll) * (100 - thumbWidth);
    setProgress({ thumbWidth, thumbOffset });
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("resize", updateProgress);
    };
  }, [updateProgress]);

  return (
    <section className="flex flex-col items-center gap-[10px] px-page-x pb-2 pt-[92px]">
      <h2 className="w-full text-center text-[30px] leading-[1.25] tracking-[0.2px] [font-stretch:expanded]">
        More like this
      </h2>

      <div
        ref={scrollerRef}
        className="-mx-[20px] flex snap-x snap-mandatory gap-[30px] self-stretch overflow-x-auto px-[20px] pb-4 scroll-px-[20px] [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden"
        onScroll={updateProgress}
        aria-label="Related products carousel"
      >
        {items.map((item, index) => (
          <article
            key={item.id}
            className={`flex w-[210px] shrink-0 snap-start flex-col gap-[10px] ${
              index % 2 === 1 ? "pt-[60px]" : ""
            }`}
          >
            <div className="relative h-[300px] w-full overflow-hidden border border-white bg-surface">
              <Image
                src={item.imageSrc}
                alt={`${item.name} product photo.`}
                fill
                className="object-cover"
                sizes="210px"
                loading="lazy"
              />
            </div>

            <div className="flex w-full items-start justify-between gap-3">
              <p className="max-w-[84px] whitespace-normal text-[12px] leading-[1] tracking-[0.2px] text-[#202020] [font-stretch:expanded]">
                {item.name}
              </p>
              <p className="text-[12px] leading-[1] tracking-[0.2px] text-[#202020] [font-stretch:expanded]">
                {item.price}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="w-full">
        <div className="relative h-[3px] w-full overflow-hidden bg-surface">
          <div
            className="absolute top-0 h-1 bg-[#b3b3b3]"
            style={{
              width: `${progress.thumbWidth}%`,
              left: `${progress.thumbOffset}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
