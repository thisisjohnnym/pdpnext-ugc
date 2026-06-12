"use client";

import { useEffect, useRef } from "react";

import { usePdp } from "@/components/PdpProvider";
import type { UgcItem } from "@/lib/product";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface UgcStripProps {
  items: UgcItem[];
}

const VISIBLE_UGC_COUNT = 3;
const MORE_UGC_COUNT = 5;
const REDUCED_MOTION_POSTER = "/products/tabby26/cp150_b4bk_a0.webp";

export default function UgcStrip({ items }: UgcStripProps) {
  const { openImmersive } = usePdp();
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const visibleItems = items.slice(0, VISIBLE_UGC_COUNT);
  useEffect(() => {
    if (!prefersReducedMotion) {
      return;
    }

    videoRefs.current.forEach((video) => {
      if (!video) {
        return;
      }

      video.pause();
      video.currentTime = 0;
    });
  }, [prefersReducedMotion]);

  return (
    <section className="flex w-full flex-col gap-[5px] pb-12">
      <div className="flex w-full items-end justify-between pt-[5px]">
        <p className="text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
          Out in the wild
        </p>
        <a
          href="https://www.instagram.com/coach.ny/"
          target="_blank"
          rel="noreferrer noopener"
          className="text-[14px] leading-[1.25] tracking-[0.2px] text-link-muted underline decoration-1 underline-offset-1"
        >
          @coach.ny
        </a>
      </div>

      <div className="flex w-full gap-[10px]">
        {visibleItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openImmersive(index)}
            className="relative min-w-0 flex-1 overflow-hidden rounded-md bg-surface"
            aria-label={`Open immersive video: ${item.caption}`}
          >
            <div className="aspect-[0.7787/1] w-full">
              <video
                ref={(node) => {
                  videoRefs.current[index] = node;
                }}
                src={item.src}
                className="h-full w-full object-cover"
                muted
                loop
                playsInline
                autoPlay={!prefersReducedMotion}
                preload={prefersReducedMotion ? "auto" : "metadata"}
                poster={prefersReducedMotion ? REDUCED_MOTION_POSTER : undefined}
              />
            </div>
          </button>
        ))}

        <div className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-md bg-surface">
          <div className="flex aspect-[0.7787/1] w-full flex-col items-center justify-center">
            <p className="text-center text-[10px] leading-[1.25] tracking-[0.2px] text-text-muted">
              +{MORE_UGC_COUNT}
            </p>
            <p className="text-center text-[10px] leading-[1.25] tracking-[0.2px] text-text-muted">
              more
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
