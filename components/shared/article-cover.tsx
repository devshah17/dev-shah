import type { InsightArticle } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

interface ArticleCoverProps {
  variant: InsightArticle["coverVariant"];
  category: string;
  readingTime: string;
  className?: string;
}

export function ArticleCover({
  variant,
  category,
  readingTime,
  className,
}: ArticleCoverProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border-b border-border p-5",
        variant === "indigo-grid" &&
          "bg-gradient-to-br from-[#FFF4EF] via-[#FDEBE2] to-[#FBDCD0] text-foreground dark:from-[#2f1d14] dark:via-[#231712] dark:to-[#1a1512]",
        variant === "slate-flow" && "bg-surface text-foreground",
        variant === "charcoal-node" && "bg-[#2A2724] text-[#F5F0E8]",
        variant === "mono-layers" && "bg-card text-foreground",
        className,
      )}
      aria-hidden="true"
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={cn(
            "rounded-full border px-3 py-1 text-[11px] font-medium",
            variant === "charcoal-node"
              ? "border-white/15 bg-white/10 text-[#F5F0E8]"
              : "border-border/80 bg-background/85 text-ink-secondary backdrop-blur-xs",
          )}
        >
          {category}
        </span>
        <span
          className={cn(
            "text-[11px] font-medium",
            variant === "charcoal-node" ? "text-[#C7C0B5]" : "text-ink-muted",
          )}
        >
          {readingTime}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-center py-2">
        {variant === "indigo-grid" ? (
          <span className="font-hand text-4xl font-semibold text-brand-ink">
            notes &amp; ideas ↗
          </span>
        ) : null}

        {variant === "slate-flow" ? (
          <svg viewBox="0 0 220 56" className="h-12 w-full max-w-[220px]">
            <path d="M12 42 C58 10, 128 50, 208 14" fill="none" stroke="var(--brand-bright)" strokeWidth="2.2" />
            <circle cx="12" cy="42" r="4.5" fill="var(--foreground)" fillOpacity="0.45" />
            <circle cx="110" cy="28" r="5.5" fill="var(--background)" stroke="var(--brand-bright)" strokeWidth="2.2" />
            <circle cx="208" cy="14" r="4.5" fill="var(--brand-bright)" />
          </svg>
        ) : null}

        {variant === "charcoal-node" ? (
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-[#F2926E]" />
            <span className="font-editorial text-2xl font-semibold text-[#F5F0E8]">
              Field Notes
            </span>
            <span className="h-px w-10 bg-[#F2926E]" />
          </div>
        ) : null}

        {variant === "mono-layers" ? (
          <div className="flex w-full max-w-[190px] flex-col gap-2">
            <div className="h-2.5 w-full rounded-full bg-surface" />
            <div className="h-2.5 w-[80%] rounded-full bg-brand-bright/45" />
            <div className="h-2.5 w-[60%] rounded-full bg-surface" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
