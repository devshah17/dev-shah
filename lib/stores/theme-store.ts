import { create } from "zustand";
import {
  DEFAULT_PALETTE,
  PORTFOLIO_THEMES,
  getThemeById,
  type PaletteId,
} from "@/lib/data/themes";

export const THEME_STORAGE_KEY = "ds-palette";

function applyPaletteToDom(id: PaletteId): PaletteId {
  const theme = getThemeById(id);
  if (typeof document !== "undefined") {
    const root = document.documentElement;
    root.dataset.palette = theme.id;
    root.dataset.theme = theme.isDark ? "dark" : "light";
    if (theme.isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
  }
  return theme.id;
}

interface ThemeStoreState {
  palette: PaletteId;
  setPalette: (id: PaletteId) => void;
  togglePalette: () => PaletteId;
  syncFromStorage: () => void;
}

export const useThemeStore = create<ThemeStoreState>((set) => ({
  palette: DEFAULT_PALETTE,

  setPalette: (id) => {
    const applied = applyPaletteToDom(id);
    set({ palette: applied });
  },

  togglePalette: () => {
    const isCurrentlyDark =
      typeof document !== "undefined"
        ? document.documentElement.classList.contains("dark")
        : false;
    const next: PaletteId = isCurrentlyDark
      ? PORTFOLIO_THEMES[0].id
      : PORTFOLIO_THEMES[1].id;
    const applied = applyPaletteToDom(next);
    set({ palette: applied });
    return applied;
  },

  syncFromStorage: () => {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      const next = getThemeById(stored).id;
      const applied = applyPaletteToDom(next);
      set({ palette: applied });
    } catch {
      // Ignore storage access errors.
    }
  },
}));
