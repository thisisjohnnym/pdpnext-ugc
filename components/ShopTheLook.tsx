"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { ShopTheLookItem } from "@/lib/product";

const FEATURED_ITEM_IDS = ["stl-tabby-26", "stl-denim-trucker"] as const;

function UpRightArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.5 11.5L11.5 4.5M6.5 4.5H11.5V9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface ShopTheLookProps {
  items: ShopTheLookItem[];
}

export default function ShopTheLook({ items }: ShopTheLookProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const lookItems = useMemo(() => {
    const curated = FEATURED_ITEM_IDS.map((id) =>
      items.find((item) => item.id === id),
    ).filter((item): item is ShopTheLookItem => Boolean(item));

    return curated.length > 0 ? curated : items.slice(0, 2);
  }, [items]);

  const lifestyleImageSrc =
    lookItems.find((item) => item.id === "stl-denim-trucker")?.imageSrc ??
    lookItems[0]?.imageSrc ??
    "/figma-assets/logo.svg";

  const wardrobeLabel = isCollapsed ? "Open the wardrobe" : "Close the wardrobe";

  return (
    <section className="flex flex-col items-center gap-[10px] bg-surface px-page-x pb-2 pt-7">
      <h2 className="w-full text-center text-[30px] leading-[1.25] tracking-[0.2px] [font-stretch:expanded]">
        Shop the Look
      </h2>

      <div className="relative w-full overflow-hidden">
        <div className="relative aspect-[350/473] w-full">
          <Image
            src={lifestyleImageSrc}
            alt="Model in a denim jacket styling the Tabby 26 shoulder bag."
            fill
            className="object-cover"
            sizes="(max-width: 430px) calc(100vw - 20px), 350px"
            loading="lazy"
          />
        </div>
      </div>

      <div
        className={`w-full overflow-hidden transition-[max-height,opacity] duration-250 ease-out motion-reduce:transition-none ${
          isCollapsed ? "max-h-0 opacity-0" : "max-h-[360px] opacity-100"
        }`}
      >
        <ul className="w-full border-y border-hairline/80 bg-page-surface">
          {lookItems.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 border-b border-hairline/80 px-3 py-3 last:border-b-0"
            >
              <div className="relative h-14 w-[72px] shrink-0 overflow-hidden bg-surface">
                <Image
                  src={item.imageSrc}
                  alt={`${item.name} product thumbnail.`}
                  fill
                  className="object-contain"
                  sizes="72px"
                  loading="lazy"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] leading-[1.1] tracking-[0.2px] [font-stretch:expanded]">
                  {item.name}
                </p>
                <p className="mt-1 text-[14px] leading-[1.1] tracking-[0.2px] text-black/70">
                  {item.price}
                </p>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center text-black">
                <UpRightArrowIcon />
              </span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="inline-flex items-center pr-[10px] text-black transition-opacity hover:opacity-70"
        onClick={() => setIsCollapsed((current) => !current)}
        aria-expanded={!isCollapsed}
        aria-label={wardrobeLabel}
      >
        <span className="flex items-center justify-center bg-surface px-[14px] py-2">
          <Image
            src="/figma-assets/close-wardrobe-hanger.svg"
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
          />
        </span>
        <span className="pl-[2px] pt-[5px] text-[14px] leading-[1.25] tracking-[0.2px] [font-stretch:expanded]">
          {wardrobeLabel}
        </span>
      </button>
    </section>
  );
}
