"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { CommandPalette } from "@/components/shared/command-palette";
import { ResumeDialog } from "@/components/shared/resume-dialog";
import { AiAssistantWidget } from "@/components/shared/ai-assistant-widget";
import {
  THEME_STORAGE_KEY,
  useThemeStore,
  useUIStore,
} from "@/lib/stores";

export function AppProviders({ children }: { children: ReactNode }) {
  const isCommandOpen = useUIStore((s) => s.isCommandOpen);
  const closeCommandPalette = useUIStore((s) => s.closeCommandPalette);
  const isResumeOpen = useUIStore((s) => s.isResumeOpen);
  const closeResume = useUIStore((s) => s.closeResume);
  const isAssistantOpen = useUIStore((s) => s.isAssistantOpen);
  const openAssistant = useUIStore((s) => s.openAssistant);
  const closeAssistant = useUIStore((s) => s.closeAssistant);
  const palette = useThemeStore((s) => s.palette);
  const syncFromStorage = useThemeStore((s) => s.syncFromStorage);

  useEffect(() => {
    syncFromStorage();
    function handleStorage(event: StorageEvent) {
      if (event.key === THEME_STORAGE_KEY) {
        syncFromStorage();
      }
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [syncFromStorage]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        useUIStore.getState().toggleCommandPalette();
        return;
      }

      if (event.key === "Escape") {
        useUIStore.getState().closeAllOverlays();
        return;
      }

      const ui = useUIStore.getState();
      if (
        event.key === "/" &&
        !isInput &&
        !ui.isCommandOpen &&
        !ui.isResumeOpen &&
        !ui.isAssistantOpen
      ) {
        event.preventDefault();
        ui.openCommandPalette();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {children}
      <CommandPalette open={isCommandOpen} onClose={closeCommandPalette} />
      <ResumeDialog open={isResumeOpen} onClose={closeResume} />
      <AiAssistantWidget
        open={isAssistantOpen}
        onOpen={openAssistant}
        onClose={closeAssistant}
      />
      <Toaster
        position="bottom-left"
        theme={palette === "obsidian-gloss" ? "dark" : "light"}
        richColors
        closeButton
        toastOptions={{
          classNames: {
            toast: "rounded-2xl border border-border bg-card text-foreground shadow-soft",
          },
        }}
      />
    </MotionConfig>
  );
}
