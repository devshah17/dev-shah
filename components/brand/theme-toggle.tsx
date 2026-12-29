"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  DEFAULT_PALETTE,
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
  window.dispatchEvent(
    new CustomEvent("ds-palette-change", { detail: theme.id }),
  );
}

export function readStoredPalette(): PaletteId {
  if (typeof window === "undefined") return DEFAULT_PALETTE;
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    return getThemeById(raw).id;
  } catch {
    return DEFAULT_PALETTE;
  }
}

export function toggleDocumentTheme(): PaletteId {
  const current = readStoredPalette();
  const idx = PORTFOLIO_THEMES.findIndex((t) => t.id === current);
  const next = PORTFOLIO_THEMES[(idx + 1) % PORTFOLIO_THEMES.length].id;
  applyPalette(next);
  return next;
}

interface ThemeSwitcherProps {
  className?: string;
  align?: "left" | "right";
  fullWidth?: boolean;
}

export function ThemeSwitcher({
  className,
  align = "right",
  fullWidth = false,
}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<PaletteId>(DEFAULT_PALETTE);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stored = readStoredPalette();
    applyPalette(stored);
    const timer = window.setTimeout(() => setActiveId(stored), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    function handlePaletteChange(event: Event) {
      const custom = event as CustomEvent<PaletteId>;
      if (custom.detail) {
        setActiveId(getThemeById(custom.detail).id);
      }
    }

    function handleOutsideClick(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("ds-palette-change", handlePaletteChange);
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("ds-palette-change", handlePaletteChange);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const activeTheme = getThemeById(activeId);

  return (
    <div
      ref={wrapperRef}
      className={cn("relative", fullWidth && "w-full", className)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change color theme (current: ${activeTheme.name})`}
        className={cn(
          "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-2.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-border",
          fullWidth && "h-10 w-full justify-between px-3.5",
        )}
      >
        <span className="flex items-center gap-2">
          <span className="flex items-center -space-x-1" aria-hidden="true">
            <span
              className="size-3 rounded-full border border-border/80"
              style={{ backgroundColor: activeTheme.swatches.bg }}
            />
            <span
              className="size-3 rounded-full border border-border/80"
              style={{ backgroundColor: activeTheme.swatches.ink }}
            />
            <span
              className="size-3 rounded-full border border-black/10"
              style={{ backgroundColor: activeTheme.swatches.accent }}
            />
          </span>
          <span className={cn(fullWidth ? "inline" : "hidden sm:inline")}>
            {activeTheme.name}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 text-ink-muted transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            role="menu"
            aria-label="Choose color theme"
            className={cn(
              "z-50 mt-2 w-[268px] overflow-hidden rounded-2xl border border-border bg-popover p-1.5 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.22)]",
              fullWidth
                ? "relative mt-2 w-full shadow-none"
                : align === "right"
                  ? "absolute right-0"
                  : "absolute left-0",
            )}
          >
            <div className="px-2.5 pb-1.5 pt-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Select Theme · {PORTFOLIO_THEMES.length} Presets
            </div>
            <div className="space-y-1">
              {PORTFOLIO_THEMES.map((theme) => {
                const isSelected = theme.id === activeId;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => {
                      applyPalette(theme.id);
                      setActiveId(theme.id);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors",
                      isSelected
                        ? "bg-brand-soft text-foreground"
                        : "text-ink-secondary hover:bg-surface hover:text-foreground",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="flex shrink-0 items-center -space-x-1 rounded-full border border-border bg-background p-0.5"
                        aria-hidden="true"
                      >
                        <span
                          className="size-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: theme.swatches.bg }}
                        />
                        <span
                          className="size-3.5 rounded-full border border-white/20"
                          style={{ backgroundColor: theme.swatches.ink }}
                        />
                        <span
                          className="size-3.5 rounded-full border border-black/10"
                          style={{ backgroundColor: theme.swatches.accent }}
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold text-foreground">
                          {theme.name}
                        </span>
                        <span className="block truncate text-[10.5px] text-ink-muted">
                          {theme.finish}
                        </span>
                      </span>
                    </span>
                    {isSelected ? (
                      <Check className="size-3.5 shrink-0 text-brand-ink" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/**
 * Alias retained for backwards compatibility if referenced anywhere else.
 */
export const ThemeToggle = ThemeSwitcher;
