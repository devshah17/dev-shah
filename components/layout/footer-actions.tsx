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
        "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-foreground/25 hover:text-foreground",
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
      className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-foreground"
    >
      <Download className="size-3.5" />
      Resume / Profile PDF
    </button>
  );
}

export function InlineResumeButton({
  label = "Download Resume",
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
          "inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-border transition-colors hover:decoration-brand hover:text-brand",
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
        "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "border border-border bg-card text-foreground hover:border-foreground/25 hover:bg-muted/70",
        className,
      )}
    >
      <Download className="size-4" strokeWidth={1.75} />
      {label}
    </button>
  );
}
