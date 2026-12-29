"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";
import {
  PORTFOLIO_THEMES,
  getThemeById,
  type PaletteId,
} from "@/lib/data/themes";
import { cn } from "@/lib/utils";

export const THEME_STORAGE_KEY = "ds-palette";

export function applyPalette(id: PaletteId) {
  const theme = getThemeById(id);
  const root = document.documentElement;
  root.dataset.palette = theme.id;
  root.dataset.theme = theme.isDark ? "dark" : "light";
  if (theme.isDark) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
}

export function toggleDocumentTheme(): PaletteId {
  const isDark = document.documentElement.classList.contains("dark");
  const next: PaletteId = isDark
    ? PORTFOLIO_THEMES[0].id
    : PORTFOLIO_THEMES[1].id;
  applyPalette(next);
  return next;
}

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored) {
        applyPalette(getThemeById(stored).id);
      }
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        toggleDocumentTheme();
      }}
      aria-label="Toggle between Pure White light theme and Obsidian Gloss dark theme"
      title="Switch Pure White / Obsidian Gloss"
      className={cn(
        "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-brand-border hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <Sun className="size-4 dark:hidden" strokeWidth={1.85} />
      <Moon className="hidden size-4 dark:block" strokeWidth={1.85} />
    </button>
  );
}

export const ThemeSwitcher = ThemeToggle;
