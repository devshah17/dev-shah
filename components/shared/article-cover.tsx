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
        variant === "indigo-grid" && "bg-brand-soft/85",
        variant === "slate-flow" && "bg-surface",
        variant === "charcoal-node" && "bg-[#172622] text-[#F5F2EB]",
        variant === "mono-layers" && "bg-brass-soft/75",
        className,
      )}
      aria-hidden="true"
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={cn(
            "rounded-full border px-3 py-1 text-[11px] font-medium",
            variant === "charcoal-node"
              ? "border-white/15 bg-white/8 text-[#E5E0D6]"
              : "border-border bg-background/85 text-ink-secondary backdrop-blur-xs",
          )}
        >
          {category}
        </span>
        <span
          className={cn(
            "text-[11px] font-medium",
            variant === "charcoal-node" ? "text-[#B8C4BE]" : "text-ink-muted",
          )}
        >
          {readingTime}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-center py-2">
        {variant === "indigo-grid" ? (
          <svg viewBox="0 0 220 56" className="h-12 w-full max-w-[220px]">
            <circle cx="38" cy="28" r="18" fill="none" stroke="var(--brand)" strokeWidth="1.5" strokeOpacity="0.65" />
            <circle cx="110" cy="28" r="22" fill="var(--background)" fillOpacity="0.85" stroke="var(--brand)" strokeWidth="1.5" />
            <circle cx="182" cy="28" r="18" fill="none" stroke="var(--brass)" strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="56" y1="28" x2="88" y2="28" stroke="var(--brand)" strokeWidth="1.2" />
            <line x1="132" y1="28" x2="164" y2="28" stroke="var(--brass)" strokeWidth="1.2" />
          </svg>
        ) : null}

        {variant === "slate-flow" ? (
          <svg viewBox="0 0 220 56" className="h-12 w-full max-w-[220px]">
            <path d="M12 40 C58 10, 128 50, 208 14" fill="none" stroke="var(--brand)" strokeWidth="2" />
            <circle cx="12" cy="40" r="4" fill="var(--brass)" />
            <circle cx="110" cy="28" r="5" fill="var(--background)" stroke="var(--brand)" strokeWidth="2" />
            <circle cx="208" cy="14" r="4" fill="var(--brand)" />
          </svg>
        ) : null}

        {variant === "charcoal-node" ? (
          <div className="flex items-center gap-4 text-xs tracking-wide text-[#D4B483]">
            <span className="h-px w-10 bg-white/25" />
            <span className="font-editorial text-2xl italic text-[#F5F2EB]">
              Insight
            </span>
            <span className="h-px w-10 bg-white/25" />
          </div>
        ) : null}

        {variant === "mono-layers" ? (
          <div className="flex w-full max-w-[190px] flex-col gap-2">
            <div className="h-2.5 w-full rounded-full bg-background/80 border border-border" />
            <div className="h-2.5 w-[82%] rounded-full bg-brand/25" />
            <div className="h-2.5 w-[64%] rounded-full bg-brass/30" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
