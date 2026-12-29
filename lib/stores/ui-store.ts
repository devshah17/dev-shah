import { create } from "zustand";
import { siteConfig } from "@/lib/data/site";

interface UIStoreState {
  isCommandOpen: boolean;
  isResumeOpen: boolean;
  isAssistantOpen: boolean;
  isBookMeetOpen: boolean;
  isMobileMenuOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
  openResume: () => void;
  closeResume: () => void;
  openAssistant: () => void;
  closeAssistant: () => void;
  openBookMeet: () => void;
  closeBookMeet: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  closeAllOverlays: () => void;
}

export const useUIStore = create<UIStoreState>((set) => ({
  isCommandOpen: false,
  isResumeOpen: false,
  isAssistantOpen: false,
  isBookMeetOpen: false,
  isMobileMenuOpen: false,

  openCommandPalette: () =>
    set({
      isCommandOpen: true,
      isResumeOpen: false,
      isAssistantOpen: false,
      isBookMeetOpen: false,
      isMobileMenuOpen: false,
    }),

  closeCommandPalette: () => set({ isCommandOpen: false }),

  toggleCommandPalette: () =>
    set((state) => ({
      isCommandOpen: !state.isCommandOpen,
      isResumeOpen: false,
      isAssistantOpen: false,
      isBookMeetOpen: false,
      isMobileMenuOpen: false,
    })),

  openResume: () => {
    if (typeof window !== "undefined" && siteConfig.resumeUrl) {
      window.open(siteConfig.resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    set({
      isResumeOpen: true,
      isCommandOpen: false,
      isAssistantOpen: false,
      isBookMeetOpen: false,
      isMobileMenuOpen: false,
    });
  },

  closeResume: () => set({ isResumeOpen: false }),

  openAssistant: () =>
    set({
      isAssistantOpen: true,
      isCommandOpen: false,
      isResumeOpen: false,
      isBookMeetOpen: false,
      isMobileMenuOpen: false,
    }),

  closeAssistant: () => set({ isAssistantOpen: false }),

  openBookMeet: () =>
    set({
      isBookMeetOpen: true,
      isCommandOpen: false,
      isResumeOpen: false,
      isAssistantOpen: false,
      isMobileMenuOpen: false,
    }),

  closeBookMeet: () => set({ isBookMeetOpen: false }),

  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),

  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  closeAllOverlays: () =>
    set({
      isCommandOpen: false,
      isResumeOpen: false,
      isAssistantOpen: false,
      isBookMeetOpen: false,
      isMobileMenuOpen: false,
    }),
}));
