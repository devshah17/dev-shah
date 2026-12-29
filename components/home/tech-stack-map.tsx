"use client";

import { useState } from "react";
import { techCategories } from "@/lib/data/technologies";
import type { TechCategoryId } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

export function TechStackMap() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | TechCategoryId>("all");
  const allItems = techCategories.flatMap((category) => category.items);

  const visibleCategories =
    selectedCategory === "all"
      ? techCategories
      : techCategories.filter((category) => category.id === selectedCategory);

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
              onClick={() => setSelectedCategory(category.id)}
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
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
              {category.items.map((tech) => (
                <span
                  key={tech.id}
                  className="cursor-default select-none rounded-full border border-border bg-surface/55 px-3.5 py-1.5 text-xs font-medium text-ink-secondary transition-all hover:-translate-y-0.5 hover:border-brand-border hover:bg-brand-soft hover:text-brand-ink"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
