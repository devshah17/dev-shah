"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { CommandPalette } from "@/components/shared/command-palette";
import { ResumeDialog } from "@/components/shared/resume-dialog";
import { BookMeetDialog } from "@/components/shared/book-meet-dialog";
import { AiAssistantWidget } from "@/components/shared/ai-assistant-widget";
import {
  THEME_STORAGE_KEY,
  useThemeStore,
  useUIStore,
} from "@/lib/stores";
import type { InsightArticle, ProjectItem, SiteConfig } from "@/lib/types/portfolio";

export function AppProviders({
  children,
  projects,
  insights,
  siteConfig,
}: {
  children: ReactNode;
  projects: ProjectItem[];
  insights: InsightArticle[];
  siteConfig: SiteConfig;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const isCommandOpen = useUIStore((s) => s.isCommandOpen);
  const closeCommandPalette = useUIStore((s) => s.closeCommandPalette);
  const isResumeOpen = useUIStore((s) => s.isResumeOpen);
  const closeResume = useUIStore((s) => s.closeResume);
  const isBookMeetOpen = useUIStore((s) => s.isBookMeetOpen);
  const closeBookMeet = useUIStore((s) => s.closeBookMeet);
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
      <CommandPalette
        open={isCommandOpen}
        onClose={closeCommandPalette}
        projects={projects}
        insights={insights}
        siteConfig={siteConfig}
      />
      <ResumeDialog
        open={isResumeOpen}
        onClose={closeResume}
        siteConfig={siteConfig}
      />
      <BookMeetDialog
        open={isBookMeetOpen}
        onClose={closeBookMeet}
        siteConfig={siteConfig}
      />
      {!isAdminRoute ? (
        <AiAssistantWidget
          open={isAssistantOpen}
          onOpen={openAssistant}
          onClose={closeAssistant}
        />
      ) : null}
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
