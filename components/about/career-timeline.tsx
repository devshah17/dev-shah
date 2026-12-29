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
                "absolute left-[8px] top-7 flex size-4 items-center justify-center rounded-full border-2 bg-background transition-colors sm:left-[12px]",
                isOpen ? "border-brand" : "border-border",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full transition-colors",
                  isOpen ? "bg-brand" : "bg-muted-foreground/35",
                )}
              />
            </span>

            <div
              className={cn(
                "overflow-hidden rounded-[22px] border bg-card transition-colors",
                isOpen
                  ? "border-brand-border"
                  : "border-border hover:border-foreground/20",
              )}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? "" : item.id)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                    <span className="font-editorial text-lg italic text-brass">
                      0{idx + 1}
                    </span>
                    <span>·</span>
                    <span className="text-brand">{item.period}</span>
                  </div>
                  <h3 className="font-editorial text-[26px] leading-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted">{item.organization}</p>
                </div>
                <ChevronDown
                  className={cn(
                    "mt-2 size-4 shrink-0 text-ink-muted transition-transform",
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
                    <div className="border-t border-border px-6 pb-6 pt-4">
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-secondary"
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
