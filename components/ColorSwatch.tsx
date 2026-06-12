"use client";

import Image from "next/image";

export interface ColorSwatchProps {
  src: string;
  alt: string;
  isSelected?: boolean;
  onSelect?: () => void;
  className?: string;
}

// All production `tabby26` assets share the same camera framing and dimensions.
// Keep this single crop constant unchanged so any source from that set isolates the bag reliably.
export const TABBY_SWATCH_CROP = {
  defaultSrc: "/products/tabby26/cp150_b4bk_a0.webp",
  objectPosition: "50% 52%",
  scale: 1.24,
} as const;

export default function ColorSwatch({
  src,
  alt,
  isSelected = false,
  onSelect,
  className,
}: ColorSwatchProps) {
  const resolvedSource = src || TABBY_SWATCH_CROP.defaultSrc;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative h-11 w-11 overflow-hidden rounded-pill border bg-surface ${
        isSelected ? "border-text-primary" : "border-hairline"
      } ${className ?? ""}`}
      aria-pressed={isSelected}
      aria-label={alt}
    >
      <Image
        src={resolvedSource}
        alt={alt}
        fill
        sizes="44px"
        className="object-cover"
        style={{
          objectPosition: TABBY_SWATCH_CROP.objectPosition,
          transform: `scale(${TABBY_SWATCH_CROP.scale})`,
          transformOrigin: "center",
        }}
      />
    </button>
  );
}
