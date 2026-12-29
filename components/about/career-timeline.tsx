"use client";

import { useState } from "react";
import { Briefcase, ChevronDown, GraduationCap, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { timelineMilestones } from "@/lib/data/timeline";
import { cn } from "@/lib/utils";

interface CareerTimelineProps {
  defaultExpandedId?: string;
}

export function CareerTimeline({
  defaultExpandedId = timelineMilestones[0]?.id ?? "",
}: CareerTimelineProps) {
  const [expandedId, setExpandedId] = useState<string>(defaultExpandedId);

  return (
    <div className="relative space-y-4">
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-[15px] top-6 w-px bg-border sm:left-[19px]"
      />
      {timelineMilestones.map((item) => {
        const isOpen = expandedId === item.id;
        const isEducation = item.type === "Education";
        const Icon = isEducation ? GraduationCap : Briefcase;

        return (
          <div key={item.id} className="relative pl-10 sm:pl-12">
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-[8px] top-7 flex size-4 items-center justify-center rounded-full border-2 bg-background transition-colors sm:left-[12px]",
                item.isCurrent || isOpen ? "border-brand" : "border-border",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full transition-colors",
                  item.isCurrent
                    ? "bg-brand-bright animate-ds-signal"
                    : isOpen
                      ? "bg-brand"
                      : "bg-muted-foreground/35",
                )}
              />
            </span>

            <div
              className={cn(
                "shadow-soft overflow-hidden rounded-[22px] border bg-card transition-colors",
                item.isCurrent || isOpen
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
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border/80 bg-brand-soft px-3 py-0.5 font-semibold text-brand-ink">
                      {item.isCurrent ? (
                        <span className="size-1.5 rounded-full bg-brand-bright animate-ds-signal" />
                      ) : null}
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                      <Icon className="size-3 text-brand-ink" />
                      {item.type}
                    </span>
                    {item.isCurrent ? (
                      <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold text-brand-foreground">
                        Current Role
                      </span>
                    ) : null}
                  </div>

                  <div>
                    <h3 className="font-editorial text-[24px] font-bold leading-tight text-foreground sm:text-[26px]">
                      {item.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-secondary">
                      <span className="font-medium text-foreground">
                        {item.organization}
                      </span>
                      {item.location ? (
                        <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                          <MapPin className="size-3 text-brand-bright" />
                          {item.location}
                        </span>
                      ) : null}
                    </div>
                  </div>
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

                      {item.highlights && item.highlights.length > 0 ? (
                        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                          {item.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <div className="mt-5 flex flex-wrap gap-2">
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
