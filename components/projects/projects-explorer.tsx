"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { projectCategories } from "@/lib/data/projects";
import type { ProjectItem } from "@/lib/types/portfolio";
import { usePortfolioStore } from "@/lib/stores";
import { ProjectCover } from "@/components/shared/project-cover";
import { TiltCard } from "@/components/shared/tilt-card";
import { cn } from "@/lib/utils";

export function ProjectsExplorer({ projects }: { projects: ProjectItem[] }) {
  const allTechs = Array.from(
    new Set(projects.flatMap((project) => project.techStack)),
  ).sort();
  const category = usePortfolioStore((s) => s.projectCategory);
  const techFilter = usePortfolioStore((s) => s.projectTech);
  const query = usePortfolioStore((s) => s.projectQuery);
  const setCategory = usePortfolioStore((s) => s.setProjectCategory);
  const setTechFilter = usePortfolioStore((s) => s.setProjectTech);
  const setQuery = usePortfolioStore((s) => s.setProjectQuery);
  const resetProjectFilters = usePortfolioStore((s) => s.resetProjectFilters);

  const q = query.trim().toLowerCase();
  const filtered = projects.filter((project) => {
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

  const hasFilters = category !== "All" || techFilter !== "All" || q !== "";

  return (
    <div className="space-y-8">
      <div className="rounded-[24px] border border-border bg-card p-5 sm:p-6">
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
                    "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-surface/60 text-ink-secondary hover:border-brand-border hover:text-foreground",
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
                className="h-10 w-full cursor-pointer rounded-full border border-input bg-background px-4 text-xs text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-ring/20 sm:w-44"
              >
                <option value="All">All capabilities</option>
                {allTechs.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech}
                  </option>
                ))}
              </select>
            </label>

            <label className="relative">
              <span className="sr-only">Search work</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search case studies..."
                className="h-10 w-full rounded-full border border-input bg-background pl-9 pr-4 text-xs text-foreground outline-none placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-ring/20 sm:w-52"
              />
            </label>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-ink-muted">
          <span>
            Showing{" "}
            <strong className="font-semibold text-foreground">
              {filtered.length}
            </strong>{" "}
            of {projects.length} selected projects
          </span>
          {hasFilters ? (
            <button
              type="button"
              onClick={resetProjectFilters}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-brand hover:underline"
            >
              <X className="size-3.5" />
              Reset filters
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-border bg-surface/40 px-6 py-16 text-center">
          <p className="font-editorial text-2xl text-foreground">
            No matching projects found
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">
            Adjust the filters above to explore the full portfolio.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
              >
                <TiltCard maxTilt={4.5} className="rounded-[24px]">
                  <article className="shadow-soft group flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card transition-colors hover:border-brand-border">
                    <Link href={`/projects/${project.slug}`} className="block">
                      <ProjectCover theme={project.visualTheme} />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-medium text-brand-ink">
                            {project.category}
                          </span>
                          <span className="text-ink-muted">{project.industry}</span>
                        </div>
                        <h2 className="mt-2.5 font-editorial text-2xl font-bold leading-tight text-foreground">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-colors group-hover:text-brand-ink"
                          >
                            {project.name}
                          </Link>
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand-ink"
                        >
                          Read Case Study
                          <ArrowUpRight className="size-4" />
                        </Link>
                        <span className="text-xs font-medium text-ink-muted">
                          {project.statusLabel}
                        </span>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
