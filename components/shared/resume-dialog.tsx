"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Info, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/data/site";
import { techCategories } from "@/lib/data/technologies";
import { projects } from "@/lib/data/projects";

interface ResumeDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeDialog({ open, onClose }: ResumeDialogProps) {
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-border px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-brand-border bg-brand-soft text-brand">
                  <FileText className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h2
                    id="resume-dialog-title"
                    className="font-heading text-lg font-semibold tracking-tight text-foreground"
                  >
                    Resume &amp; Profile Summary
                  </h2>
                  <p className="text-xs text-ink-muted">
                    {siteConfig.name} · {siteConfig.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume dialog"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-5 px-6 py-5">
              <div className="flex gap-3 rounded-xl border border-brand-border/80 bg-brand-soft/60 p-4 text-sm text-foreground">
                <Info className="mt-0.5 size-4 shrink-0 text-brand" />
                <div className="space-y-1">
                  <p className="font-medium">PDF resume not yet attached</p>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    Place your verified PDF at{" "}
                    <code className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[11px]">
                      public/resume.pdf
                    </code>{" "}
                    and set{" "}
                    <code className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[11px]">
                      resumeUrl: &quot;/resume.pdf&quot;
                    </code>{" "}
                    in{" "}
                    <code className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[11px]">
                      lib/data/site.ts
                    </code>
                    . Phase 2 connects this directly to the Resume Manager in{" "}
                    <code className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[11px]">
                      /admin/resume
                    </code>
                    .
                  </p>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-border bg-surface/60 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Snapshot from configured stack
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-ink-muted">Location</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      {siteConfig.location}
                    </p>
                  </div>
                  <div>
                    <p className="text-ink-muted">Availability</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      Open to roles &amp; consulting
                    </p>
                  </div>
                  <div>
                    <p className="text-ink-muted">Focus Areas</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      Full Stack · Cloud · AI
                    </p>
                  </div>
                  <div>
                    <p className="text-ink-muted">Documented Blueprints</p>
                    <p className="mt-0.5 font-medium text-foreground">
                      {projects.length} case studies · {techCategories.length} domains
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link
                  href="/about"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-foreground"
                >
                  View full profile &amp; timeline
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Request CV / Contact
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
