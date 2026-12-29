"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { timelineMilestones } from "@/lib/data/timeline";
import { cn } from "@/lib/utils";

export function CareerTimeline() {
  const [expandedId, setExpandedId] = useState<string>(timelineMilestones[0].id);

  return (
    <div className="relative space-y-4">
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-[15px] top-4 w-px bg-border sm:left-[19px]"
      />
      {timelineMilestones.map((item, idx) => {
        const isOpen = expandedId === item.id;
        return (
          <div key={item.id} className="relative pl-10 sm:pl-12">
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-[8px] top-6 flex size-4 items-center justify-center rounded-full border-2 bg-background transition-colors sm:left-[12px]",
                isOpen ? "border-brand" : "border-border",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full transition-colors",
                  isOpen ? "bg-brand" : "bg-muted-foreground/40",
                )}
              />
            </span>

            <div
              className={cn(
                "overflow-hidden rounded-2xl border bg-card transition-colors",
                isOpen ? "border-brand-border" : "border-border hover:border-foreground/20",
              )}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? "" : item.id)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left sm:p-6"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <span className="text-brand">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>·</span>
                    <span>{item.period}</span>
                    <span className="rounded-md border border-border bg-surface px-1.5 py-0.5 text-[10px] uppercase tracking-wider">
                      {item.type}
                    </span>
                    {item.isPlaceholder ? (
                      <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] text-amber-700 dark:text-amber-300">
                        Editable placeholder
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted">{item.organization}</p>
                </div>
                <ChevronDown
                  className={cn(
                    "mt-1 size-4 shrink-0 text-ink-muted transition-transform",
                    isOpen && "rotate-180 text-brand",
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-border px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
