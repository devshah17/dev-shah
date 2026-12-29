"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { CommandPalette } from "@/components/shared/command-palette";
import { ResumeDialog } from "@/components/shared/resume-dialog";
import { siteConfig } from "@/lib/data/site";

interface AppUIContextValue {
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  isCommandOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
  isResumeOpen: boolean;
}

const AppUIContext = createContext<AppUIContextValue | null>(null);

export function useAppUI(): AppUIContextValue {
  const ctx = useContext(AppUIContext);
  if (!ctx) {
    throw new Error("useAppUI must be used inside AppProviders");
  }
  return ctx;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openCommandPalette = useCallback(() => {
    setIsResumeOpen(false);
    setIsCommandOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setIsCommandOpen(false);
  }, []);

  const openResume = useCallback(() => {
    if (siteConfig.resumeUrl) {
      window.open(siteConfig.resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setIsCommandOpen(false);
    setIsResumeOpen(true);
  }, []);

  const closeResume = useCallback(() => {
    setIsResumeOpen(false);
  }, []);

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
        setIsResumeOpen(false);
        setIsCommandOpen((prev) => !prev);
        return;
      }

      if (event.key === "Escape") {
        setIsCommandOpen(false);
        setIsResumeOpen(false);
        return;
      }

      if (event.key === "/" && !isInput && !isCommandOpen && !isResumeOpen) {
        event.preventDefault();
        setIsCommandOpen(true);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCommandOpen, isResumeOpen]);

  const value = useMemo<AppUIContextValue>(
    () => ({
      openCommandPalette,
      closeCommandPalette,
      isCommandOpen,
      openResume,
      closeResume,
      isResumeOpen,
    }),
    [
      openCommandPalette,
      closeCommandPalette,
      isCommandOpen,
      openResume,
      closeResume,
      isResumeOpen,
    ],
  );

  return (
    <MotionConfig reducedMotion="user">
      <AppUIContext.Provider value={value}>
        {children}
        <CommandPalette open={isCommandOpen} onClose={closeCommandPalette} />
        <ResumeDialog open={isResumeOpen} onClose={closeResume} />
      </AppUIContext.Provider>
    </MotionConfig>
  );
}
