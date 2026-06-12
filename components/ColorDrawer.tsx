"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

import { TABBY_SWATCH_CROP } from "@/components/ColorSwatch";
import { usePdp } from "@/components/PdpProvider";
import { product, type ProductColor } from "@/lib/product";

interface ColorDrawerProps {
  isOpen?: boolean;
  colors?: ProductColor[];
  onClose?: () => void;
}


export default function ColorDrawer({
  isOpen: isOpenProp = false,
  colors,
  onClose,
}: ColorDrawerProps) {
  const { isColorPickerOpen, closeColorPicker, selectedColor, setSelectedColor } =
    usePdp();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const dragStartYRef = useRef<number | null>(null);

  const colorItems = colors && colors.length > 0 ? colors : product.colors;
  const currentColor =
    colorItems.find((color) => color.id === selectedColor) ?? colorItems[0];
  const isOpen = isColorPickerOpen || isOpenProp;

  const dismiss = useCallback(() => {
    closeColorPicker();
    onClose?.();
  }, [closeColorPicker, onClose]);

  const handleSelect = useCallback(
    (colorId: string) => {
      setSelectedColor(colorId);
      dismiss();
    },
    [dismiss, setSelectedColor],
  );

  const handleDragStart = useCallback((clientY: number) => {
    dragStartYRef.current = clientY;
  }, []);

  const handleDragEnd = useCallback(
    (clientY: number) => {
      if (dragStartYRef.current === null) {
        return;
      }
      const dragDistance = clientY - dragStartYRef.current;
      dragStartYRef.current = null;
      if (dragDistance > 42) {
        dismiss();
      }
    },
    [dismiss],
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
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [dismiss, isOpen]);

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
        onClick={dismiss}
        aria-label="Close color picker"
        className="absolute inset-0 bg-black/35"
      />

      <div className="mx-auto flex h-full w-full max-w-[430px] items-end">
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="color-drawer-title"
          className={`relative w-full rounded-t-[24px] bg-surface transition duration-250 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
            isOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <button
            ref={closeButtonRef}
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={dismiss}
            onTouchStart={(event) =>
              handleDragStart(event.touches[0]?.clientY ?? 0)
            }
            onTouchEnd={(event) =>
              handleDragEnd(event.changedTouches[0]?.clientY ?? 0)
            }
            onMouseDown={(event) => handleDragStart(event.clientY)}
            onMouseUp={(event) => handleDragEnd(event.clientY)}
            className="mx-auto mt-2.5 flex h-7 w-full items-center justify-center"
          >
            <span className="sr-only">Dismiss color picker</span>
            <span aria-hidden className="h-1.5 w-12 rounded-full bg-hairline" />
          </button>

          <div className="max-h-[74vh] overflow-y-auto px-4 pb-[calc(env(safe-area-inset-bottom)+16px)] pt-1">
            <header className="flex items-baseline justify-between">
              <h2
                id="color-drawer-title"
                className="text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary"
              >
                Color
              </h2>
              <span className="text-[12px] leading-[1.25] tracking-[0.2px] text-text-muted">
                {currentColor?.name}
              </span>
            </header>

            <ul className="mt-2" role="listbox" aria-label="Available colors">
              {colorItems.map((color, index) => {
                const isSelected = color.id === selectedColor;

                return (
                  <li key={color.id}>
                    <button
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(color.id)}
                      className={`flex w-full items-center gap-3 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
                        index < colorItems.length - 1
                          ? "border-b border-hairline"
                          : ""
                      }`}
                    >
                      <span
                        className={`relative size-11 shrink-0 overflow-hidden rounded-md border bg-page-surface ${
                          isSelected ? "border-text-primary" : "border-hairline"
                        }`}
                      >
                        <Image
                          src={color.swatchSrc || TABBY_SWATCH_CROP.defaultSrc}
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

                      <span className="min-w-0 flex-1 truncate text-[14px] leading-[1.25] tracking-[0.2px] text-text-primary">
                        {color.name}
                      </span>

                      {isSelected ? (
                        <span
                          aria-hidden
                          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-text-primary text-[12px] leading-none text-surface"
                        >
                          ✓
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
