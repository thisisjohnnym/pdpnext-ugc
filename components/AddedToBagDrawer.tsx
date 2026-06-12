"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef } from "react";

import { usePdp } from "@/components/PdpProvider";
import {
  completeTheLookItems as defaultCompleteTheLookItems,
  type CompleteTheLookItem,
} from "@/lib/product";

interface AddedToBagDrawerProps {
  isOpen?: boolean;
  items?: CompleteTheLookItem[];
  onClose?: () => void;
}

export default function AddedToBagDrawer({
  isOpen: isOpenProp = false,
  items,
  onClose,
}: AddedToBagDrawerProps) {
  const { isDrawerOpen, closeDrawer } = usePdp();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const dragStartYRef = useRef<number | null>(null);

  const drawerItems = useMemo(
    () =>
      items && items.length > 0 ? items : defaultCompleteTheLookItems,
    [items],
  );
  const isOpen = isDrawerOpen || isOpenProp;

  const dismissDrawer = useCallback(() => {
    closeDrawer();
    onClose?.();
  }, [closeDrawer, onClose]);

  const handleHandleDragStart = useCallback((clientY: number) => {
    dragStartYRef.current = clientY;
  }, []);

  const handleHandleDragEnd = useCallback(
    (clientY: number) => {
      if (dragStartYRef.current === null) {
        return;
      }

      const dragDistance = clientY - dragStartYRef.current;
      dragStartYRef.current = null;

      if (dragDistance > 42) {
        dismissDrawer();
      }
    },
    [dismissDrawer],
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
        dismissDrawer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [dismissDrawer, isOpen]);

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

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-40 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        onClick={dismissDrawer}
        aria-label="Close added to bag drawer"
        className="absolute inset-0 bg-black/35"
      />

      <div className="mx-auto flex h-full w-full max-w-[430px] items-end">
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="added-to-bag-title"
          className={`relative w-full rounded-t-[24px] bg-surface transition duration-250 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
            isOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <button
            ref={closeButtonRef}
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={dismissDrawer}
            onTouchStart={(event) =>
              handleHandleDragStart(event.touches[0]?.clientY ?? 0)
            }
            onTouchEnd={(event) =>
              handleHandleDragEnd(event.changedTouches[0]?.clientY ?? 0)
            }
            onMouseDown={(event) => handleHandleDragStart(event.clientY)}
            onMouseUp={(event) => handleHandleDragEnd(event.clientY)}
            className="mx-auto mt-2.5 flex h-7 w-full items-center justify-center"
          >
            <span className="sr-only">Dismiss drawer</span>
            <span aria-hidden className="h-1.5 w-12 rounded-full bg-hairline" />
          </button>

          <div className="max-h-[74vh] overflow-y-auto px-4 pb-[calc(env(safe-area-inset-bottom)+16px)] pt-1">
            <header className="flex items-center gap-2">
              <span
                aria-hidden
                className="flex size-5 items-center justify-center rounded-full bg-text-primary text-[12px] leading-none text-surface"
              >
                ✓
              </span>
              <h2
                id="added-to-bag-title"
                className="text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary"
              >
                Added to your bag
              </h2>
            </header>

            <article className="mt-4 flex gap-3 rounded-lg border border-hairline bg-page-surface p-3">
              <Image
                src="/products/tabby26/cp150_b4bk_a0.webp"
                alt="Tabby 26 shoulder bag in black pillow quilting"
                width={74}
                height={92}
                className="h-[92px] w-[74px] shrink-0 rounded-md object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
                  Tabby 26 / Shoulder bag — With Pillow Quilting
                </p>
                <p className="mt-2 text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
                  $575
                </p>
              </div>
            </article>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                tabIndex={isOpen ? 0 : -1}
                onClick={dismissDrawer}
                className="flex min-h-11 flex-1 items-center justify-center rounded-pill border border-hairline px-4 text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary transition-transform duration-150 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
              >
                Keep shopping
              </button>
              <button
                type="button"
                tabIndex={isOpen ? 0 : -1}
                className="flex min-h-11 flex-1 items-center justify-center rounded-pill bg-text-primary px-4 text-[14px] leading-[1.25] tracking-[0.2px] text-surface transition-transform duration-150 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
              >
                Checkout
              </button>
            </div>

            <div className="mt-6">
              <h3 className="text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
                Complete the look
              </h3>
              <ul className="mt-2">
                {drawerItems.map((item, index) => (
                  <li
                    key={item.id}
                    className={`flex items-center gap-3 py-3 ${
                      index < drawerItems.length - 1 ? "border-b border-hairline" : ""
                    }`}
                  >
                    <Image
                      src={item.imageSrc}
                      alt={`${item.name} accessory`}
                      width={56}
                      height={70}
                      className="h-[70px] w-14 shrink-0 rounded-md object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
                        {item.name}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] leading-[1.25] tracking-[0.2px] text-text-muted">
                        {item.subtitle}
                      </p>
                      <p className="mt-1 text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
                        {item.price}
                      </p>
                    </div>

                    <button
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      aria-label={`Quick add ${item.name}`}
                      className="flex min-h-11 shrink-0 items-center justify-center rounded-pill border border-hairline px-3 text-[12px] leading-[1.25] tracking-[0.2px] text-text-primary transition-transform duration-150 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
                    >
                      Quick add +
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
