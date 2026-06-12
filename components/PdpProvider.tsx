"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface PdpContextValue {
  selectedColor: string;
  setSelectedColor: (colorId: string) => void;
  galleryIndex: number;
  setGalleryIndex: (index: number) => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  isColorPickerOpen: boolean;
  openColorPicker: () => void;
  closeColorPicker: () => void;
  isImmersiveOpen: boolean;
  activeUgcIndex: number;
  openImmersive: (ugcIndex: number) => void;
  closeImmersive: () => void;
}

const PdpContext = createContext<PdpContextValue | undefined>(undefined);

interface PdpProviderProps {
  children: ReactNode;
}

/**
 * Shared PDP state contract for section agents.
 * Use `usePdp()` to read/write color selection, gallery index, drawer state, and immersive UGC state.
 */
export function PdpProvider({ children }: PdpProviderProps) {
  const [selectedColor, setSelectedColor] = useState("black");
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isColorPickerOpen, setColorPickerOpen] = useState(false);
  const [isImmersiveOpen, setImmersiveOpen] = useState(false);
  const [activeUgcIndex, setActiveUgcIndex] = useState(0);

  const openDrawer = useCallback(() => {
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const openColorPicker = useCallback(() => {
    setColorPickerOpen(true);
  }, []);

  const closeColorPicker = useCallback(() => {
    setColorPickerOpen(false);
  }, []);

  const openImmersive = useCallback((ugcIndex: number) => {
    setActiveUgcIndex(ugcIndex);
    setImmersiveOpen(true);
  }, []);

  const closeImmersive = useCallback(() => {
    setImmersiveOpen(false);
  }, []);

  const value = useMemo<PdpContextValue>(
    () => ({
      selectedColor,
      setSelectedColor,
      galleryIndex,
      setGalleryIndex,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      isColorPickerOpen,
      openColorPicker,
      closeColorPicker,
      isImmersiveOpen,
      activeUgcIndex,
      openImmersive,
      closeImmersive,
    }),
    [
      activeUgcIndex,
      closeColorPicker,
      closeDrawer,
      closeImmersive,
      galleryIndex,
      isColorPickerOpen,
      isDrawerOpen,
      isImmersiveOpen,
      openColorPicker,
      openDrawer,
      openImmersive,
      selectedColor,
    ],
  );

  return <PdpContext.Provider value={value}>{children}</PdpContext.Provider>;
}

export function usePdp() {
  const context = useContext(PdpContext);
  if (!context) {
    throw new Error("usePdp must be used within a PdpProvider");
  }
  return context;
}
