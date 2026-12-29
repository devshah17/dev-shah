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
        "relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border-b border-border p-4",
        variant === "indigo-grid" && "bg-brand-soft/60 dark:bg-brand-soft",
        variant === "slate-flow" && "bg-surface",
        variant === "charcoal-node" && "bg-[#12141B] text-zinc-100",
        variant === "mono-layers" && "bg-card",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0",
          variant === "indigo-grid" && "bg-arch-grid opacity-70",
          variant === "slate-flow" && "bg-arch-dots opacity-80",
          variant === "charcoal-node" &&
            "opacity-20 [background-image:radial-gradient(#818cf8_1px,transparent_1px)] [background-size:20px_20px]",
          variant === "mono-layers" && "bg-arch-grid opacity-45",
        )}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={cn(
            "rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider",
            variant === "charcoal-node"
              ? "border-white/15 bg-white/5 text-indigo-300"
              : "border-border bg-background/85 text-ink-secondary backdrop-blur-xs",
          )}
        >
          {category}
        </span>
        <span
          className={cn(
            "font-mono text-[10px]",
            variant === "charcoal-node" ? "text-zinc-400" : "text-ink-muted",
          )}
        >
          {readingTime}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-center py-3">
        {variant === "indigo-grid" ? (
          <svg viewBox="0 0 220 56" className="h-12 w-full max-w-[220px]">
            <rect x="6" y="14" width="52" height="28" rx="6" fill="var(--background)" stroke="var(--brand)" strokeWidth="1.5" />
            <rect x="84" y="6" width="52" height="44" rx="6" fill="var(--background)" stroke="var(--foreground)" strokeOpacity="0.3" strokeWidth="1.5" />
            <rect x="162" y="14" width="52" height="28" rx="6" fill="var(--background)" stroke="var(--brand)" strokeWidth="1.5" />
            <line x1="58" y1="28" x2="84" y2="28" stroke="var(--brand)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="136" y1="28" x2="162" y2="28" stroke="var(--brand)" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        ) : null}

        {variant === "slate-flow" ? (
          <svg viewBox="0 0 220 56" className="h-12 w-full max-w-[220px]">
            <path d="M12 42 L68 18 L148 38 L208 14" fill="none" stroke="var(--brand)" strokeWidth="2" />
            <circle cx="12" cy="42" r="4" fill="var(--foreground)" />
            <circle cx="68" cy="18" r="4.5" fill="var(--background)" stroke="var(--brand)" strokeWidth="2" />
            <circle cx="148" cy="38" r="4.5" fill="var(--background)" stroke="var(--brand)" strokeWidth="2" />
            <circle cx="208" cy="14" r="4" fill="var(--brand)" />
          </svg>
        ) : null}

        {variant === "charcoal-node" ? (
          <div className="flex items-center gap-3 font-mono text-[10px] text-indigo-300">
            <span className="rounded border border-indigo-400/35 bg-indigo-500/10 px-2.5 py-1">
              prompt
            </span>
            <span className="h-px w-6 bg-indigo-400/45" />
            <span className="rounded border border-white/20 bg-white/5 px-2.5 py-1 text-zinc-200">
              zod.parse()
            </span>
            <span className="h-px w-6 bg-indigo-400/45" />
            <span className="rounded border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
              UI
            </span>
          </div>
        ) : null}

        {variant === "mono-layers" ? (
          <div className="flex flex-col items-center gap-1.5 w-full max-w-[180px]">
            <div className="h-2.5 w-full rounded border border-border bg-surface" />
            <div className="h-2.5 w-[86%] rounded border border-brand-border bg-brand-soft" />
            <div className="h-2.5 w-[72%] rounded border border-border bg-surface" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
