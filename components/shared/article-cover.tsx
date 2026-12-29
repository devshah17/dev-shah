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
        variant === "indigo-grid" && "bg-brand text-brand-foreground",
        variant === "slate-flow" && "bg-surface text-foreground",
        variant === "charcoal-node" && "bg-ink-block text-[#F6F2EA]",
        variant === "mono-layers" && "bg-brand-soft text-foreground",
        className,
      )}
      aria-hidden="true"
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={cn(
            "rounded-full border px-3 py-1 text-[11px] font-bold",
            variant === "indigo-grid" && "border-black/20 bg-white/85 text-[#111110]",
            variant === "charcoal-node" && "border-white/20 bg-white/10 text-[#F6F2EA]",
            (variant === "slate-flow" || variant === "mono-layers") &&
              "border-border bg-card text-foreground",
          )}
        >
          {category}
        </span>
        <span
          className={cn(
            "text-[11px] font-semibold",
            variant === "indigo-grid" && "text-[#111110]/85",
            variant === "charcoal-node" && "text-[#CBC5B9]",
            (variant === "slate-flow" || variant === "mono-layers") && "text-ink-muted",
          )}
        >
          {readingTime}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-center py-2">
        {variant === "indigo-grid" ? (
          <span className="font-hand text-5xl font-bold text-[#111110]/90">
            notes &amp; ideas ↗
          </span>
        ) : null}

        {variant === "slate-flow" ? (
          <svg viewBox="0 0 220 56" className="h-12 w-full max-w-[220px]">
            <path d="M12 42 C58 10, 128 50, 208 14" fill="none" stroke="var(--brand)" strokeWidth="2.5" />
            <circle cx="12" cy="42" r="5" fill="var(--foreground)" />
            <circle cx="110" cy="28" r="6" fill="var(--background)" stroke="var(--brand)" strokeWidth="2.5" />
            <circle cx="208" cy="14" r="5" fill="var(--brand)" />
          </svg>
        ) : null}

        {variant === "charcoal-node" ? (
          <div className="flex items-center gap-4">
            <span className="h-0.5 w-10 bg-[#FF6A3D]" />
            <span className="font-editorial text-2xl font-bold text-[#F6F2EA]">
              Field Notes
            </span>
            <span className="h-0.5 w-10 bg-[#FF6A3D]" />
          </div>
        ) : null}

        {variant === "mono-layers" ? (
          <div className="flex w-full max-w-[190px] flex-col gap-2">
            <div className="h-3 w-full rounded-full bg-foreground/85" />
            <div className="h-3 w-[80%] rounded-full bg-brand" />
            <div className="h-3 w-[60%] rounded-full bg-card border border-border" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
