import type { ProjectVisualTheme } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  theme: ProjectVisualTheme;
  index: string;
  compact?: boolean;
  className?: string;
}

export function ProjectCover({
  theme,
  index,
  compact = false,
  className,
}: ProjectCoverProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-b border-border bg-surface/80",
        compact ? "aspect-[16/10]" : "aspect-[16/9.6]",
        className,
      )}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-dots opacity-55" />

      <div className="absolute left-3.5 top-3 z-10 flex items-center gap-2">
        <span className="rounded-md border border-border bg-background/90 px-2 py-0.5 font-mono text-[10px] font-medium text-ink-muted backdrop-blur-xs">
          CASE {index}
        </span>
      </div>

      {theme === "trip-planner" ? (
        <div className="absolute inset-0 flex items-center justify-center p-5 pt-10">
          <div className="grid w-full max-w-[390px] grid-cols-12 gap-2.5">
            <div className="col-span-5 space-y-2 rounded-xl border border-border bg-card p-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="h-2 w-12 rounded-full bg-brand/70" />
                <span className="font-mono text-[9px] text-ink-muted">4 DAYS</span>
              </div>
              <div className="space-y-1.5 pt-1">
                <div className="rounded-lg border border-brand-border/70 bg-brand-soft p-2">
                  <div className="h-1.5 w-14 rounded bg-brand/60" />
                  <div className="mt-1.5 h-1.5 w-full rounded bg-foreground/15" />
                </div>
                <div className="rounded-lg border border-border bg-surface p-2">
                  <div className="h-1.5 w-10 rounded bg-foreground/25" />
                  <div className="mt-1.5 h-1.5 w-4/5 rounded bg-foreground/12" />
                </div>
                <div className="rounded-lg border border-border bg-surface p-2">
                  <div className="h-1.5 w-12 rounded bg-foreground/20" />
                  <div className="mt-1.5 h-1.5 w-3/4 rounded bg-foreground/12" />
                </div>
              </div>
            </div>
            <div className="col-span-7 flex flex-col justify-between rounded-xl border border-border bg-card p-3 shadow-xs">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                  Itinerary Map
                </span>
                <span className="size-1.5 rounded-full bg-emerald-500" />
              </div>
              <svg viewBox="0 0 180 86" className="my-2 h-20 w-full">
                <path
                  d="M16 68 C48 64, 52 24, 92 34 C126 42, 132 16, 164 20"
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <circle cx="16" cy="68" r="5" fill="var(--brand)" />
                <circle cx="92" cy="34" r="4.5" fill="var(--background)" stroke="var(--brand)" strokeWidth="2" />
                <circle cx="164" cy="20" r="5" fill="var(--foreground)" />
              </svg>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="rounded-md bg-surface px-2 py-1 text-center font-mono text-[9px] text-ink-secondary">
                  AM
                </div>
                <div className="rounded-md bg-brand-soft px-2 py-1 text-center font-mono text-[9px] text-brand">
                  PM
                </div>
                <div className="rounded-md bg-surface px-2 py-1 text-center font-mono text-[9px] text-ink-secondary">
                  EVE
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {theme === "ai-chatbot" ? (
        <div className="absolute inset-0 flex items-center justify-center p-5 pt-10">
          <div className="w-full max-w-[380px] rounded-xl border border-border bg-card shadow-xs">
            <div className="flex items-center justify-between border-b border-border px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-brand" />
                <span className="font-mono text-[10px] text-ink-muted">
                  stream://session-04
                </span>
              </div>
              <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[9px] text-ink-muted">
                SSE
              </span>
            </div>
            <div className="space-y-2.5 p-3.5">
              <div className="ml-auto w-[72%] rounded-xl rounded-tr-sm bg-primary px-3 py-2 text-[10px] text-primary-foreground">
                Summarize trade-offs between REST and GraphQL
              </div>
              <div className="w-[86%] space-y-1.5 rounded-xl rounded-tl-sm border border-border bg-surface p-2.5">
                <div className="h-1.5 w-3/4 rounded bg-foreground/30" />
                <div className="h-1.5 w-full rounded bg-foreground/15" />
                <div className="flex items-center gap-1.5 pt-0.5">
                  <div className="h-1.5 w-2/3 rounded bg-brand/50" />
                  <span className="inline-block h-2.5 w-1 bg-brand animate-ds-signal" />
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-2.5 py-1.5">
                <span className="h-1.5 flex-1 rounded bg-foreground/10" />
                <span className="rounded bg-brand px-2 py-0.5 font-mono text-[9px] text-brand-foreground">
                  SEND
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {theme === "marketplace" ? (
        <div className="absolute inset-0 flex items-center justify-center p-5 pt-10">
          <div className="w-full max-w-[390px] space-y-2.5">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 shadow-xs">
              <span className="size-2 rounded-full bg-brand" />
              <span className="h-1.5 flex-1 rounded bg-foreground/15" />
              <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-[9px] text-brand">
                AI MATCH
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Architecture", "Web Build", "AI Audit"].map((label, i) => (
                <div
                  key={label}
                  className={cn(
                    "rounded-xl border bg-card p-2.5 shadow-xs",
                    i === 0 ? "border-brand-border" : "border-border",
                  )}
                >
                  <div
                    className={cn(
                      "mb-2 size-6 rounded-md",
                      i === 0 ? "bg-brand-soft" : "bg-surface",
                    )}
                  />
                  <div className="font-mono text-[9px] font-medium text-foreground">
                    {label}
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded bg-foreground/10" />
                  <div className="mt-1 h-1.5 w-2/3 rounded bg-foreground/10" />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[9px] text-ink-muted">
              <span>BUYER → MATCH → REQUEST</span>
              <span className="text-emerald-600 dark:text-emerald-400">RBAC</span>
            </div>
          </div>
        </div>
      ) : null}

      {theme === "expense-tracker" ? (
        <div className="absolute inset-0 flex items-center justify-center p-5 pt-10">
          <div className="grid w-full max-w-[390px] grid-cols-12 gap-2.5">
            <div className="col-span-7 rounded-xl border border-border bg-card p-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase text-ink-muted">
                  Monthly Split
                </span>
                <span className="font-mono text-[9px] text-brand">MINOR UNITS</span>
              </div>
              <div className="mt-4 flex h-20 items-end gap-2">
                {[38, 62, 48, 84, 56, 72, 44].map((height, i) => (
                  <div
                    key={i}
                    style={{ height: `${height}%` }}
                    className={cn(
                      "flex-1 rounded-t-sm",
                      i === 3 ? "bg-brand" : "bg-foreground/15",
                    )}
                  />
                ))}
              </div>
            </div>
            <div className="col-span-5 space-y-1.5 rounded-xl border border-border bg-card p-3 shadow-xs">
              <span className="block font-mono text-[9px] uppercase text-ink-muted">
                Categories
              </span>
              {[
                { label: "Housing", pct: "w-4/5", active: true },
                { label: "Ops", pct: "w-3/5", active: false },
                { label: "Travel", pct: "w-2/5", active: false },
                { label: "Food", pct: "w-1/2", active: false },
              ].map((row) => (
                <div key={row.label} className="space-y-1 pt-0.5">
                  <div className="flex justify-between font-mono text-[8.5px] text-ink-secondary">
                    <span>{row.label}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        row.pct,
                        row.active ? "bg-brand" : "bg-foreground/25",
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {theme === "car-dealership" ? (
        <div className="absolute inset-0 flex items-center justify-center p-5 pt-10">
          <div className="w-full max-w-[390px] rounded-xl border border-border bg-card p-3.5 shadow-xs">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <span className="font-heading text-[11px] font-semibold tracking-wide text-foreground">
                HERCULES CATALOG
              </span>
              <div className="flex gap-1">
                {["EV", "SUV", "AWD"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[8.5px] text-ink-muted"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-3 grid grid-cols-12 gap-3">
              <div className="col-span-7 flex items-center justify-center rounded-lg border border-border bg-surface p-3">
                <svg viewBox="0 0 180 68" className="h-14 w-full text-foreground">
                  <path
                    d="M14 48 L28 48 L44 26 L98 24 L132 36 L166 40 L166 50 L14 50 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <line x1="58" y1="26" x2="54" y2="38" stroke="var(--brand)" strokeWidth="2" />
                  <circle cx="48" cy="50" r="9" fill="var(--card)" stroke="currentColor" strokeWidth="2.2" />
                  <circle cx="136" cy="50" r="9" fill="var(--card)" stroke="currentColor" strokeWidth="2.2" />
                </svg>
              </div>
              <div className="col-span-5 flex flex-col justify-between py-0.5">
                <div className="space-y-1.5">
                  <div className="h-2 w-4/5 rounded bg-foreground/25" />
                  <div className="h-1.5 w-3/5 rounded bg-foreground/12" />
                  <div className="h-1.5 w-full rounded bg-foreground/12" />
                </div>
                <div className="rounded-md bg-brand-soft px-2 py-1 text-center font-mono text-[9px] font-medium text-brand">
                  ENQUIRE →
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {theme === "social-app" ? (
        <div className="absolute inset-0 flex items-center justify-center p-5 pt-10">
          <div className="grid w-full max-w-[390px] grid-cols-12 gap-2.5">
            <div className="col-span-8 space-y-2 rounded-xl border border-border bg-card p-3 shadow-xs">
              {[0, 1].map((item) => (
                <div
                  key={item}
                  className={cn(
                    "space-y-1.5 rounded-lg border p-2.5",
                    item === 0 ? "border-brand-border/70 bg-brand-soft/35" : "border-border bg-surface/60",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="size-4 rounded-full bg-foreground/20" />
                    <span className="h-1.5 w-16 rounded bg-foreground/25" />
                    <span className="ml-auto font-mono text-[8px] text-ink-muted">
                      {item === 0 ? "LIVE" : "CURSOR"}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded bg-foreground/12" />
                  <div className="h-1.5 w-3/4 rounded bg-foreground/12" />
                </div>
              ))}
            </div>
            <div className="col-span-4 flex flex-col justify-between rounded-xl border border-border bg-card p-3 shadow-xs">
              <span className="font-mono text-[9px] uppercase text-ink-muted">
                Stream
              </span>
              <div className="space-y-2 my-auto">
                {[0, 1, 2].map((dot) => (
                  <div key={dot} className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        dot === 0 ? "bg-emerald-500 animate-ds-signal" : "bg-brand/60",
                      )}
                    />
                    <span className="h-1.5 flex-1 rounded bg-foreground/15" />
                  </div>
                ))}
              </div>
              <span className="font-mono text-[8.5px] text-brand">SYNC OK</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
