"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export const THEME_STORAGE_KEY = "ds-theme";

export function applyThemePreference(theme: "light" | "dark") {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  root.dataset.theme = theme;
}

export function toggleDocumentTheme(): "light" | "dark" {
  const isDark = document.documentElement.classList.contains("dark");
  const next: "light" | "dark" = isDark ? "light" : "dark";
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  applyThemePreference(next);
  return next;
}

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  // Re-apply stored preference after React Strict Mode remounts in development.
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "dark" || stored === "light") {
        applyThemePreference(stored);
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
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className={cn(
        "inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-ink-secondary transition-colors hover:border-foreground/25 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <Sun className="size-4 dark:hidden" strokeWidth={1.75} />
      <Moon className="hidden size-4 dark:block" strokeWidth={1.75} />
    </button>
  );
}
