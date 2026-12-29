"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { SiteConfig } from "@/lib/types/portfolio";

interface ResumeDialogProps {
  open: boolean;
  onClose: () => void;
  siteConfig: SiteConfig;
}

export function ResumeDialog({ open, onClose, siteConfig }: ResumeDialogProps) {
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
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-popover text-popover-foreground shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-border px-6 py-5">
              <div className="flex items-center gap-3.5">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <FileText className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h2
                    id="resume-dialog-title"
                    className="font-editorial text-2xl leading-none text-foreground"
                  >
                    Curriculum Vitae
                  </h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    {siteConfig.name} · {siteConfig.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume dialog"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-5 px-6 py-6">
              <p className="text-sm leading-relaxed text-ink-secondary">
                I share tailored copies of my resume for hiring teams, executive
                search partners, and prospective consulting clients. Send a quick
                note and I&apos;ll reply with the latest PDF along with relevant
                work examples.
              </p>

              <div className="space-y-2.5 rounded-2xl border border-border bg-surface/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Executive Snapshot
                </p>
                <ul className="space-y-2 text-sm text-ink-secondary">
                  {[
                    "Experience — 4+ years (Nov 2022 – Present) · Ahmedabad, India",
                    "Current Role — Senior Software Engineer, Gateway Group of Companies (Dec 2026 – Present)",
                    "Frontend — JavaScript, TypeScript, React.js, Vue.js, Next.js, Redux Toolkit, MUI, Ant Design",
                    "Backend & Data — Node.js, Express.js, REST APIs, Socket.IO, PostgreSQL, MySQL, MongoDB, Cosmos DB",
                    "DevOps & AI — Docker, Jenkins, Azure DevOps, CI/CD, Claude, OpenAI, Gemini & more",
                    "Education — B.E. Computer Engineering, MBIT (Aug 2019 – Aug 2023)",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link
                  href="/about"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-foreground"
                >
                  View full profile
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-92"
                >
                  Request Resume PDF
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
