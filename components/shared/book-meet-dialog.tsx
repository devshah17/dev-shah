"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Video,
  X,
} from "lucide-react";
import type { SiteConfig } from "@/lib/types/portfolio";
import { useThemeStore } from "@/lib/stores";

function getSafeCalendlyUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    if (
      parsed.hostname !== "calendly.com" &&
      !parsed.hostname.endsWith(".calendly.com")
    ) {
      return parsed.toString();
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function buildEmbedUrl(baseUrl: string, isDark: boolean): string | null {
  try {
    const parsed = new URL(baseUrl);
    if (
      parsed.hostname !== "calendly.com" &&
      !parsed.hostname.endsWith(".calendly.com")
    ) {
      return null;
    }
    parsed.searchParams.set("hide_gdpr_banner", "1");
    parsed.searchParams.set("hide_event_type_details", "0");
    parsed.searchParams.set("primary_color", isDark ? "ff6a24" : "e04a14");
    parsed.searchParams.set("background_color", isDark ? "141414" : "ffffff");
    parsed.searchParams.set("text_color", isDark ? "f5f4f2" : "121212");
    return parsed.toString();
  } catch {
    return null;
  }
}

interface BookMeetDialogProps {
  open: boolean;
  onClose: () => void;
  siteConfig: SiteConfig;
}

export function BookMeetDialog({
  open,
  onClose,
  siteConfig,
}: BookMeetDialogProps) {
  const palette = useThemeStore((s) => s.palette);
  const isDark = palette === "obsidian-gloss";

  const calendlyUrl = useMemo(
    () => getSafeCalendlyUrl(siteConfig.contacts.calendly),
    [siteConfig.contacts.calendly],
  );
  const embedUrl = useMemo(
    () => (calendlyUrl ? buildEmbedUrl(calendlyUrl, isDark) : null),
    [calendlyUrl, isDark],
  );

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-xs sm:p-5"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-meet-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border bg-popover text-popover-foreground shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div className="flex items-center gap-3.5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand-ink">
                  <Calendar className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h2
                    id="book-meet-title"
                    className="font-editorial text-2xl font-bold leading-none text-foreground"
                  >
                    Book a 30-Min Meet
                  </h2>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3 text-brand-bright" />
                      30 minutes
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Video className="size-3 text-brand-bright" />
                      Video call
                    </span>
                    <span>Free intro chat with {siteConfig.name}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {calendlyUrl ? (
                  <a
                    href={calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-brand-border hover:text-brand-ink sm:inline-flex"
                  >
                    Open in Calendly
                    <ExternalLink className="size-3.5" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close booking dialog"
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            {embedUrl ? (
              <div className="flex flex-1 flex-col overflow-hidden bg-background">
                <iframe
                  title={`Schedule a 30-minute meeting with ${siteConfig.name}`}
                  src={embedUrl}
                  className="h-[min(620px,70vh)] w-full border-0"
                  loading="lazy"
                />
                {calendlyUrl ? (
                  <div className="flex items-center justify-between gap-3 border-t border-border bg-surface/60 px-5 py-3 text-xs text-ink-muted sm:hidden">
                    <span>Trouble loading?</span>
                    <a
                      href={calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-brand-ink"
                    >
                      Open Calendly
                      <ExternalLink className="size-3" />
                    </a>
                  </div>
                ) : null}
              </div>
            ) : calendlyUrl ? (
              <div className="space-y-4 px-6 py-10 text-center">
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Pick a time that works for you on my scheduling page.
                </p>
                <a
                  href={calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-shiny inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold"
                >
                  Open Booking Page
                  <ExternalLink className="size-4" />
                </a>
              </div>
            ) : (
              <div className="space-y-4 px-6 py-10 text-center">
                <p className="font-editorial text-2xl font-bold text-foreground">
                  Let&apos;s find a time to chat
                </p>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-secondary">
                  My Calendly link isn&apos;t connected yet — send a quick note
                  through the contact form and I&apos;ll reply directly with
                  available 30-minute slots.
                </p>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="btn-brand-shiny inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold"
                >
                  Go to Contact Form
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
