"use client";

import Image from "next/image";
import { useCallback } from "react";

import { TABBY_SWATCH_CROP } from "@/components/ColorSwatch";
import { usePdp } from "@/components/PdpProvider";
import { product } from "@/lib/product";

interface ActionBarProps {
  onAddToBag?: () => void;
}

function ChevronUpIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <path
        d="M10 9.063L6.063 13L5 11.938L10 6.938L15 11.938L13.938 13L10 9.063Z"
        fill="#1C1B1F"
      />
    </svg>
  );
}

export default function ActionBar({ onAddToBag }: ActionBarProps) {
  const { openDrawer, openColorPicker, selectedColor } = usePdp();

  const colors = product.colors;
  const currentIndex = Math.max(
    colors.findIndex((color) => color.id === selectedColor),
    0,
  );
  const currentColor = colors[currentIndex] ?? colors[0];

  const handleAddToBag = useCallback(() => {
    openDrawer();
    onAddToBag?.();
  }, [onAddToBag, openDrawer]);

  return (
    <>
      <div aria-hidden className="h-[104px] w-full" />

      <section
        aria-label="Purchase actions"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-20"
      >
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-[98px] bg-gradient-to-b from-page-surface/0 to-page-surface"
        />

        <div className="relative z-10 mx-auto w-full max-w-[430px] px-page-x pb-[calc(env(safe-area-inset-bottom)+20px)]">
          <div className="pointer-events-auto flex w-full gap-action-gap">
            <button
              type="button"
              onClick={openColorPicker}
              aria-haspopup="dialog"
              aria-label={`Selected color: ${currentColor?.name ?? ""}. Tap to change color.`}
              className="group flex h-16 min-h-11 flex-1 items-center gap-1.5 rounded-pill bg-surface pl-[10px] pr-[18px] shadow-add-to-bag transition-transform duration-150 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
            >
              <span className="relative size-11 shrink-0 overflow-hidden rounded-pill bg-surface">
                <Image
                  src={currentColor?.swatchSrc ?? TABBY_SWATCH_CROP.defaultSrc}
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                  style={{
                    objectPosition: TABBY_SWATCH_CROP.objectPosition,
                    transform: `scale(${TABBY_SWATCH_CROP.scale})`,
                    transformOrigin: "center",
                  }}
                />
              </span>
              <span className="flex flex-1 items-center justify-center gap-[4px]">
                <span className="text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary [font-stretch:expanded]">
                  Color: {currentColor?.name}
                </span>
                <ChevronUpIcon />
              </span>
            </button>

            <button
              type="button"
              onClick={handleAddToBag}
              className="flex h-16 min-h-11 flex-1 items-center justify-center rounded-pill border border-apple-pay-hairline bg-apple-pay text-[14px] leading-[1.25] tracking-[0.2px] text-surface [font-stretch:expanded] transition-transform duration-150 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
