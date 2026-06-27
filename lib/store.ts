"use client";

import { create } from "zustand";

interface UIStore {
  isMobileNavOpen: boolean;
  isReservationModalOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  setReservationModalOpen: (open: boolean) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isMobileNavOpen: false,
  isReservationModalOpen: false,
  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
  setReservationModalOpen: (open) => set({ isReservationModalOpen: open }),
}));
