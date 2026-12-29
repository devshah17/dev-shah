"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { projectCategories, projects } from "@/lib/data/projects";
import { ProjectCover } from "@/components/shared/project-cover";
import { cn } from "@/lib/utils";

const ALL_TECHS = Array.from(
  new Set(projects.flatMap((project) => project.techStack)),
).sort();

export function ProjectsExplorer() {
  const [category, setCategory] = useState<string>("All");
  const [techFilter, setTechFilter] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (category !== "All" && project.category !== category) return false;
      if (techFilter !== "All" && !project.techStack.includes(techFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.industry.toLowerCase().includes(q) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [category, techFilter, query]);

  const hasFilters = category !== "All" || techFilter !== "All" || query.trim() !== "";

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-brand-border bg-brand-soft text-brand"
                      : "border-border bg-surface/60 text-ink-secondary hover:border-foreground/25 hover:text-foreground",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <label className="relative">
              <span className="sr-only">Filter by technology</span>
              <select
                value={techFilter}
                onChange={(event) => setTechFilter(event.target.value)}
                className="h-9 w-full cursor-pointer rounded-lg border border-input bg-background px-3 text-xs text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-ring/25 sm:w-44"
              >
                <option value="All">All technologies</option>
                {ALL_TECHS.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech}
                  </option>
                ))}
              </select>
            </label>

            <label className="relative">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search case studies..."
                className="h-9 w-full rounded-lg border border-input bg-background pl-8 pr-3 text-xs text-foreground outline-none placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/25 sm:w-52"
              />
            </label>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-ink-muted">
          <span>
            Showing{" "}
            <strong className="font-medium text-foreground">
              {filtered.length}
            </strong>{" "}
            of {projects.length} case studies
          </span>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setTechFilter("All");
                setQuery("");
              }}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-brand hover:underline"
            >
              <X className="size-3.5" />
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface/40 px-6 py-16 text-center">
          <p className="font-heading text-lg font-semibold text-foreground">
            No matching case studies
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Adjust your category, technology, or search query to view all blueprints.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-brand-border"
              >
                <Link href={`/projects/${project.slug}`} className="block">
                  <ProjectCover theme={project.visualTheme} index={project.index} />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-brand">
                        {project.category}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        {project.industry}
                      </span>
                    </div>
                    <h2 className="mt-2 font-heading text-xl font-semibold tracking-tight text-foreground">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors group-hover:text-brand"
                      >
                        {project.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-border pt-3.5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors group-hover:text-brand"
                      >
                        Open case study
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                      <span className="font-mono text-[10px] text-ink-muted">
                        {project.statusLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
