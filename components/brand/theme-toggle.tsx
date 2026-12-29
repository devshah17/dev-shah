"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY, useThemeStore } from "@/lib/stores";
import type { PaletteId } from "@/lib/data/themes";
import { cn } from "@/lib/utils";

export { THEME_STORAGE_KEY };

export function applyPalette(id: PaletteId) {
  useThemeStore.getState().setPalette(id);
}

export function toggleDocumentTheme(): PaletteId {
  return useThemeStore.getState().togglePalette();
}

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const togglePalette = useThemeStore((s) => s.togglePalette);

  return (
    <button
      type="button"
      onClick={() => {
        togglePalette();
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
