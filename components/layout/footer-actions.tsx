"use client";

import { ArrowUp, Download, FileText } from "lucide-react";
import { useAppUI } from "@/components/providers/app-providers";
import { cn } from "@/lib/utils";

export function BackToTopButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-brand hover:text-foreground",
        className,
      )}
    >
      <ArrowUp className="size-3.5" />
      Back to top
    </button>
  );
}

export function FooterResumeButton() {
  const { openResume } = useAppUI();
  return (
    <button
      type="button"
      onClick={openResume}
      className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-[#D7D1C5] transition-colors hover:text-[#FF7A4D]"
    >
      <Download className="size-3.5" />
      Request Resume
    </button>
  );
}

export function InlineResumeButton({
  label = "Request Resume",
  variant = "secondary",
  className,
}: {
  label?: string;
  variant?: "primary" | "secondary" | "link";
  className?: string;
}) {
  const { openResume } = useAppUI();
  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={openResume}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand-ink",
          className,
        )}
      >
        <FileText className="size-4" />
        {label}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={openResume}
      className={cn(
        "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "primary"
          ? "border-2 border-foreground bg-brand font-bold text-brand-foreground shadow-[3px_3px_0_0_var(--foreground)] hover:-translate-y-0.5 dark:border-[#F6F2EA]"
          : "border border-border bg-card text-foreground hover:border-foreground hover:bg-surface",
        className,
      )}
    >
      <FileText className="size-4" strokeWidth={1.85} />
      {label}
    </button>
  );
}
