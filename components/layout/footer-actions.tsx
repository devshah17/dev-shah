"use client";

import { ArrowUp, Calendar, Download, FileText } from "lucide-react";
import { useUIStore } from "@/lib/stores";
import { cn } from "@/lib/utils";

export function BackToTopButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-brand-border hover:text-foreground",
        className,
      )}
    >
      <ArrowUp className="size-3.5" />
      Back to top
    </button>
  );
}

export function FooterResumeButton() {
  const openResume = useUIStore((s) => s.openResume);
  return (
    <button
      type="button"
      onClick={openResume}
      className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-brand-ink"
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
  const openResume = useUIStore((s) => s.openResume);
  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={openResume}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-foreground underline decoration-brand-border decoration-2 underline-offset-4 transition-colors hover:decoration-brand-bright hover:text-brand-ink",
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
        "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "primary"
          ? "btn-brand-shiny font-semibold"
          : "border border-border bg-card text-foreground shadow-[0_1px_2px_rgba(35,33,31,0.03)] hover:border-brand-border hover:bg-brand-soft/60",
        className,
      )}
    >
      <FileText className="size-4" strokeWidth={1.75} />
      {label}
    </button>
  );
}

export function BookMeetButton({
  label = "Book a 30-min Meet",
  variant = "secondary",
  className,
}: {
  label?: string;
  variant?: "primary" | "secondary" | "link" | "footer";
  className?: string;
}) {
  const openBookMeet = useUIStore((s) => s.openBookMeet);

  if (variant === "footer") {
    return (
      <button
        type="button"
        onClick={openBookMeet}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-brand-ink",
          className,
        )}
      >
        <Calendar className="size-3.5" />
        {label}
      </button>
    );
  }

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={openBookMeet}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-foreground underline decoration-brand-border decoration-2 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand-bright",
          className,
        )}
      >
        <Calendar className="size-4" />
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openBookMeet}
      className={cn(
        "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "primary"
          ? "btn-brand-shiny font-semibold"
          : "border border-border bg-card text-foreground shadow-[0_1px_2px_rgba(35,33,31,0.03)] hover:border-brand-border hover:bg-brand-soft/60",
        className,
      )}
    >
      <Calendar className="size-4" strokeWidth={1.75} />
      {label}
    </button>
  );
}
