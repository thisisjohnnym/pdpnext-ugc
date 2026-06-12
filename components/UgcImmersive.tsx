"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type TouchEvent,
} from "react";

import ColorSwatch from "@/components/ColorSwatch";
import { usePdp } from "@/components/PdpProvider";
import { product, type UgcItem } from "@/lib/product";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface UgcImmersiveProps {
  isOpen?: boolean;
  activeUgcIndex?: number;
  items?: UgcItem[];
  onClose?: () => void;
}

const SWIPE_THRESHOLD = 52;
const EMPTY_UGC_ITEMS: UgcItem[] = [];

function clampIndex(index: number, total: number) {
  if (total <= 0) {
    return 0;
  }

  return Math.min(total - 1, Math.max(0, index));
}

export default function UgcImmersive({
  isOpen: isOpenProp = false,
  activeUgcIndex: activeUgcIndexProp = 0,
  items = EMPTY_UGC_ITEMS,
  onClose,
}: UgcImmersiveProps) {
  const {
    selectedColor,
    isImmersiveOpen,
    activeUgcIndex,
    openImmersive,
    closeImmersive,
    openDrawer,
  } = usePdp();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const swipeStartYRef = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const totalItems = items.length;
  const isOpen = isImmersiveOpen || isOpenProp;
  const resolvedIndex = clampIndex(
    isImmersiveOpen ? activeUgcIndex : activeUgcIndexProp,
    totalItems,
  );
  const activeItem = items[resolvedIndex];
  const activeColor = useMemo(
    () => product.colors.find((color) => color.id === selectedColor) ?? product.colors[0],
    [selectedColor],
  );

  const handleClose = useCallback(() => {
    closeImmersive();
    onClose?.();
  }, [closeImmersive, onClose]);

  const navigateBySwipe = useCallback(
    (direction: -1 | 1) => {
      if (totalItems < 2) {
        return;
      }

      const nextIndex = clampIndex(resolvedIndex + direction, totalItems);
      if (nextIndex !== resolvedIndex) {
        openImmersive(nextIndex);
      }
    },
    [openImmersive, resolvedIndex, totalItems],
  );

  const handleTouchStart = useCallback((event: TouchEvent<HTMLDivElement>) => {
    swipeStartYRef.current = event.touches[0]?.clientY ?? null;
  }, []);

  const handleTouchEnd = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      if (swipeStartYRef.current === null) {
        return;
      }

      const endY = event.changedTouches[0]?.clientY ?? swipeStartYRef.current;
      const distance = endY - swipeStartYRef.current;
      swipeStartYRef.current = null;

      if (Math.abs(distance) < SWIPE_THRESHOLD) {
        return;
      }

      navigateBySwipe(distance < 0 ? 1 : -1);
    },
    [navigateBySwipe],
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        navigateBySwipe(-1);
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        navigateBySwipe(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [handleClose, isOpen, navigateBySwipe]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !activeItem || !videoRef.current) {
      return;
    }

    if (prefersReducedMotion) {
      videoRef.current.pause();
      return;
    }

    void videoRef.current.play().catch(() => {
      // Autoplay may be blocked on some devices; keep controls hidden for the prototype.
    });
  }, [activeItem, isOpen, prefersReducedMotion]);

  if (!activeItem) {
    return null;
  }

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-30 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
        isOpen
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div className="absolute inset-0 bg-black" />

      <section
        role="dialog"
        aria-modal="true"
        aria-label="Immersive social video"
        className="relative mx-auto h-full w-full max-w-[430px] overflow-hidden"
      >
        <div
          className="absolute inset-0"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <video
            ref={videoRef}
            key={activeItem.id}
            src={activeItem.src}
            poster="/products/tabby26/cp150_b4bk_a0.webp"
            className="h-full w-full object-cover"
            loop
            muted
            playsInline
            autoPlay={!prefersReducedMotion}
            aria-label={activeItem.caption}
          />
        </div>

        <div aria-hidden className="absolute inset-0 bg-black/10" />

        <header className="absolute left-page-x right-page-x top-page-top z-20 flex items-center justify-between">
          <Image
            src="/figma-assets/logo.svg"
            alt="Coach wordmark"
            width={89}
            height={10}
            priority
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              aria-label="Open navigation menu"
              className="flex size-9 items-center justify-center rounded-full bg-surface/85 backdrop-blur-[2px]"
            >
              <Image
                src="/figma-assets/menu.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden
              />
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={handleClose}
              aria-label="Close immersive view"
              className="flex size-9 items-center justify-center rounded-full bg-surface/85 transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface backdrop-blur-[2px]"
            >
              <Image
                src="/figma-assets/close-x.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden
              />
            </button>
          </div>
        </header>

        <div className="absolute left-page-x top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-1.5">
          {items.map((item, index) => (
            <span
              key={item.id}
              aria-hidden
              className={`w-[3px] rounded-full bg-surface transition-[height,opacity] duration-200 ease-out motion-reduce:transition-none ${
                index === resolvedIndex ? "h-[30px] opacity-100" : "h-[6px] opacity-90"
              }`}
            />
          ))}
        </div>

        <div className="absolute right-page-x top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-5">
          <div className="flex flex-col items-center gap-0.5">
            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              aria-label="Open comments"
              className="transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              <Image
                src="/figma-assets/immersive-comment.svg"
                alt=""
                width={24}
                height={24}
                aria-hidden
              />
            </button>
            <span className="text-[10px] leading-[1.25] tracking-[0.2px] text-surface">
              543
            </span>
          </div>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            aria-label="Share video"
            className="transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            <Image
              src="/figma-assets/immersive-share.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden
            />
          </button>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            aria-label="Like video"
            className="transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            <Image
              src="/figma-assets/immersive-heart.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden
            />
          </button>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[98px] bg-gradient-to-b from-page-surface/0 to-page-surface"
          />

          <div className="relative flex gap-action-gap px-page-x pb-[calc(env(safe-area-inset-bottom)+20px)]">
            <div className="pointer-events-auto flex h-16 min-w-0 basis-0 grow-[1.15] items-center gap-[6px] rounded-pill bg-surface px-[10px] pr-[18px] shadow-add-to-bag">
              <ColorSwatch
                src={activeColor.swatchSrc}
                alt={`${activeColor.name} color swatch`}
                isSelected
                className="shrink-0 border-transparent"
              />
              <span className="truncate text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
                Color: {activeColor.name}
              </span>
              <Image
                src="/figma-assets/color-pill-chevron.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden
                className="shrink-0"
              />
            </div>

            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={openDrawer}
              className="pointer-events-auto flex h-16 min-h-11 basis-0 grow items-center justify-center rounded-pill border border-apple-pay-hairline bg-apple-pay text-[14px] leading-[1.25] tracking-[0.2px] text-surface transition-transform duration-150 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
