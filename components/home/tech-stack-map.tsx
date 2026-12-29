"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { techCategories } from "@/lib/data/technologies";
import type { TechCategoryId } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

export function TechStackMap() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | TechCategoryId>("all");
  const allItems = techCategories.flatMap((category) => category.items);
  const [selectedTechId, setSelectedTechId] = useState<string>("nextjs");

  const activeTech =
    allItems.find((item) => item.id === selectedTechId) ?? allItems[0];

  const visibleCategories =
    selectedCategory === "all"
      ? techCategories
      : techCategories.filter((category) => category.id === selectedCategory);

  const pairedNames = activeTech.pairsWith
    .map((id) => allItems.find((item) => item.id === id)?.name)
    .filter((name): name is string => Boolean(name));

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={cn(
            "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
            selectedCategory === "all"
              ? "border-brand bg-brand text-brand-foreground"
              : "border-border bg-card text-ink-secondary hover:border-brand-border hover:text-foreground",
          )}
        >
          All Skills ({allItems.length})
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
                "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-card text-ink-secondary hover:border-brand-border hover:text-foreground",
              )}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-8">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(35,33,31,0.03)] sm:p-6"
            >
              <h3 className="font-editorial text-lg font-bold text-foreground">
                {category.label}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {category.description}
              </p>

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
                        "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                        isSelected
                          ? "border-brand bg-brand text-brand-foreground shadow-xs"
                          : isPaired
                            ? "border-brand-border bg-brand-soft text-brand-ink"
                            : "border-border bg-surface/55 text-ink-secondary hover:border-brand-border hover:text-foreground",
                      )}
                    >
                      {tech.name}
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
            className="shadow-soft sticky top-24 rounded-[26px] border border-brand-border bg-gradient-to-br from-[#FFF6F2] to-[#FFFFFF] p-7 dark:border-[#ff8a4c]/38 dark:from-[#2d1c13] dark:to-[#181613]"
          >
            <p className="font-hand text-2xl font-semibold text-brand-ink">
              {
                techCategories.find((category) => category.id === activeTech.category)
                  ?.label
              }
            </p>
            <h3 className="mt-1 font-editorial text-3xl font-bold text-foreground">
              {activeTech.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {activeTech.role}
            </p>

            <div className="mt-6 border-t border-brand-border/60 pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Pairs well with
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {pairedNames.map((name) => {
                  const target = allItems.find((item) => item.name === name);
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => target && setSelectedTechId(target.id)}
                      className="cursor-pointer rounded-full border border-brand-border bg-brand-soft px-3 py-1 text-xs font-medium text-brand-ink transition-colors hover:bg-brand hover:text-brand-foreground"
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </aside>
      </div>
    </div>
  );
}
