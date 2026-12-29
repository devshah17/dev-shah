"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link2 } from "lucide-react";
import { techCategories } from "@/lib/data/technologies";
import type { TechCategoryId, TechItem } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

export function TechStackMap() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | TechCategoryId>("all");
  const [selectedTechId, setSelectedTechId] = useState<string>("nextjs");

  const allItems = useMemo<TechItem[]>(
    () => techCategories.flatMap((category) => category.items),
    [],
  );

  const activeTech = useMemo(
    () => allItems.find((item) => item.id === selectedTechId) ?? allItems[0],
    [allItems, selectedTechId],
  );

  const visibleCategories = useMemo(
    () =>
      selectedCategory === "all"
        ? techCategories
        : techCategories.filter((category) => category.id === selectedCategory),
    [selectedCategory],
  );

  const pairedNames = useMemo(
    () =>
      activeTech.pairsWith
        .map((id) => allItems.find((item) => item.id === id)?.name)
        .filter((name): name is string => Boolean(name)),
    [activeTech, allItems],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={cn(
            "relative cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
            selectedCategory === "all"
              ? "border-brand-border bg-brand-soft text-brand"
              : "border-border bg-card text-ink-secondary hover:border-foreground/25 hover:text-foreground",
          )}
        >
          All Categories ({allItems.length})
        </button>
        {techCategories.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setSelectedCategory(category.id);
                if (category.items[0]) {
                  setSelectedTechId(category.items[0].id);
                }
              }}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "border-brand-border bg-brand-soft text-brand"
                  : "border-border bg-card text-ink-secondary hover:border-foreground/25 hover:text-foreground",
              )}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-border pb-3.5 sm:flex-row sm:items-baseline">
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {category.label}
                </h3>
                <p className="text-xs text-ink-muted">{category.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((tech) => {
                  const isSelected = tech.id === activeTech.id;
                  const isPaired = activeTech.pairsWith.includes(tech.id);
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => setSelectedTechId(tech.id)}
                      onMouseEnter={() => setSelectedTechId(tech.id)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 font-mono text-xs transition-all",
                        isSelected
                          ? "border-brand bg-brand text-brand-foreground shadow-xs"
                          : isPaired
                            ? "border-brand-border bg-brand-soft text-brand"
                            : "border-border bg-surface/65 text-foreground hover:border-foreground/25 hover:bg-muted",
                      )}
                    >
                      <span>{tech.name}</span>
                      {isPaired && !isSelected ? (
                        <span className="size-1.5 rounded-full bg-brand" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4">
          <motion.div
            key={activeTech.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="sticky top-24 rounded-2xl border border-border bg-surface/75 p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand">
                Interactive Stack Map
              </span>
              <Link2 className="size-3.5 text-ink-muted" />
            </div>

            <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-foreground">
              {activeTech.name}
            </h3>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {
                techCategories.find((category) => category.id === activeTech.category)
                  ?.label
              }
            </p>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              {activeTech.role}
            </p>

            <div className="mt-6 border-t border-border pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Commonly paired with
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {pairedNames.map((name) => {
                  const target = allItems.find((item) => item.name === name);
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => target && setSelectedTechId(target.id)}
                      className="cursor-pointer rounded-md border border-brand-border bg-brand-soft px-2.5 py-1 font-mono text-[11px] text-brand transition-colors hover:bg-brand hover:text-brand-foreground"
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 text-[11px] leading-relaxed text-ink-muted">
              Select or hover any technology card to inspect how layers connect
              in production architectures.
            </p>
          </motion.div>
        </aside>
      </div>
    </div>
  );
}
