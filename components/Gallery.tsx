"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { usePdp } from "@/components/PdpProvider";
import type { GallerySlide } from "@/lib/product";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface GalleryProps {
  slides: GallerySlide[];
}

function isSpinVideo(slide: GallerySlide) {
  return slide.type === "video" && slide.src.includes("spin_cp150");
}

export default function Gallery({ slides }: GalleryProps) {
  const { galleryIndex, setGalleryIndex } = usePdp();
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const clampedIndex =
    slides.length > 0
      ? Math.min(Math.max(galleryIndex, 0), slides.length - 1)
      : 0;

  const resetManualVideoForIndex = useCallback(
    (nextIndex: number) => {
      setPlayingVideoId((activeVideoId) => {
        if (!activeVideoId) {
          return activeVideoId;
        }

        return slides[nextIndex]?.id === activeVideoId ? activeVideoId : null;
      });
    },
    [slides],
  );

  const scrollToIndex = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const container = scrollRef.current;
      if (!container || slides.length === 0) {
        return;
      }

      const boundedIndex = Math.min(Math.max(index, 0), slides.length - 1);
      const targetTop = boundedIndex * container.clientHeight;
      container.scrollTo({ top: targetTop, behavior });
      resetManualVideoForIndex(boundedIndex);

      if (boundedIndex !== galleryIndex) {
        setGalleryIndex(boundedIndex);
      }
    },
    [galleryIndex, resetManualVideoForIndex, setGalleryIndex, slides.length],
  );

  useEffect(() => {
    if (galleryIndex !== clampedIndex) {
      setGalleryIndex(clampedIndex);
    }
  }, [clampedIndex, galleryIndex, setGalleryIndex]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || slides.length === 0) {
      return;
    }

    let animationFrame = 0;
    const syncIndexFromScroll = () => {
      if (container.clientHeight === 0) {
        return;
      }

      const nextIndex = Math.round(container.scrollTop / container.clientHeight);
      const boundedIndex = Math.min(Math.max(nextIndex, 0), slides.length - 1);
      if (boundedIndex !== galleryIndex) {
        resetManualVideoForIndex(boundedIndex);
        setGalleryIndex(boundedIndex);
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(syncIndexFromScroll);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    syncIndexFromScroll();

    return () => {
      cancelAnimationFrame(animationFrame);
      container.removeEventListener("scroll", handleScroll);
    };
  }, [galleryIndex, resetManualVideoForIndex, setGalleryIndex, slides.length]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || slides.length === 0) {
      return;
    }

    const expectedTop = clampedIndex * container.clientHeight;
    if (Math.abs(container.scrollTop - expectedTop) < 1) {
      return;
    }

    container.scrollTo({ top: expectedTop, behavior: "smooth" });
  }, [clampedIndex, slides.length]);

  useEffect(() => {
    slides.forEach((slide, index) => {
      if (slide.type !== "video") {
        return;
      }

      const video = videoRefs.current[slide.id];
      if (!video) {
        return;
      }

      const slideIsActive = index === clampedIndex;
      const spinVideo = isSpinVideo(slide);
      const shouldPlay =
        (spinVideo && slideIsActive && !prefersReducedMotion) ||
        (!spinVideo && slideIsActive && playingVideoId === slide.id);

      video.muted = true;
      video.loop = spinVideo;

      if (shouldPlay) {
        const playPromise = video.play();
        if (playPromise) {
          playPromise.catch(() => undefined);
        }
        return;
      }

      video.pause();

      if (!spinVideo) {
        video.currentTime = 0;
      }
    });
  }, [clampedIndex, playingVideoId, prefersReducedMotion, slides]);

  const handleVideoTap = useCallback(
    (slide: GallerySlide, index: number) => {
      scrollToIndex(index);

      if (isSpinVideo(slide)) {
        return;
      }

      setPlayingVideoId((activeVideoId) =>
        activeVideoId === slide.id ? null : slide.id,
      );
    },
    [scrollToIndex],
  );

  if (slides.length === 0) {
    return null;
  }

  return (
    <section className="w-full" aria-label="Product media gallery">
      <div className="relative h-[calc(100svh-272px)] max-h-[720px] min-h-[360px] w-full overflow-hidden rounded-lg border border-hairline bg-surface">
        <div
          ref={scrollRef}
          className="flex h-full w-full flex-col snap-y snap-mandatory overflow-y-auto touch-pan-y [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, index) => {
            const spinVideo = isSpinVideo(slide);

            return (
              <article
                key={slide.id}
                className="relative h-full w-full shrink-0 snap-center"
                aria-label={`Media ${index + 1} of ${slides.length}`}
              >
                {slide.type === "image" ? (
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 430px) 100vw, 430px"
                    priority={index === 0}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => handleVideoTap(slide, index)}
                    className="relative h-full w-full text-left"
                    aria-label={`${slide.alt}. Tap to ${
                      spinVideo ? "view this video slide" : "play or pause"
                    }.`}
                  >
                    <video
                      ref={(node) => {
                        videoRefs.current[slide.id] = node;
                      }}
                      src={slide.src}
                      poster={slide.posterSrc}
                      className="h-full w-full object-cover"
                      muted
                      playsInline
                      preload={prefersReducedMotion ? "auto" : "metadata"}
                      aria-hidden="true"
                      tabIndex={-1}
                    />
                  </button>
                )}
              </article>
            );
          })}
        </div>

        <div className="pointer-events-none absolute left-[9px] top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-1.5">
          {slides.map((slide, index) => {
            const isActive = index === clampedIndex;

            return (
              <span
                key={`${slide.id}-progress`}
                className={`w-0.5 rounded-none bg-text-primary transition-[height,opacity] duration-200 ${
                  isActive ? "h-[30px] opacity-100" : "h-[6px] opacity-70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
