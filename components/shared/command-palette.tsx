"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Compass,
  FileText,
  FolderKanban,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import type { InsightArticle, ProjectItem, SiteConfig } from "@/lib/types/portfolio";
import { useThemeStore, useUIStore } from "@/lib/stores";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: "Pages" | "Selected Work" | "Insights" | "Services" | "Quick Actions";
  title: string;
  subtitle: string;
  keywords: string;
  icon: typeof Compass;
  href?: string;
  action?: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  insights: InsightArticle[];
  siteConfig: SiteConfig;
}

export function CommandPalette({
  open,
  onClose,
  projects,
  insights,
  siteConfig,
}: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const pageItems: CommandItem[] = navItems.map((item) => ({
      id: `page-${item.href}`,
      group: "Pages",
      title: item.label,
      subtitle: item.href === "/" ? "Overview" : `Go to ${item.label}`,
      keywords: `${item.label} ${item.href} navigate`,
      icon: Compass,
      href: item.href,
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: "Selected Work",
      title: project.name,
      subtitle: `${project.category} · ${project.industry}`,
      keywords: `${project.name} ${project.category} ${project.techStack.join(" ")}`,
      icon: FolderKanban,
      href: `/projects/${project.slug}`,
    }));

    const insightItems: CommandItem[] = insights.map((article) => ({
      id: `insight-${article.slug}`,
      group: "Insights",
      title: article.title,
      subtitle: `${article.category} · ${article.readingTime}`,
      keywords: `${article.title} ${article.category} ${article.tags.join(" ")}`,
      icon: BookOpen,
      href: `/insights/${article.slug}`,
    }));

    const serviceItems: CommandItem[] = services.map((service) => ({
      id: `service-${service.slug}`,
      group: "Services",
      title: service.title,
      subtitle: service.tags.slice(0, 3).join(" · "),
      keywords: `${service.title} ${service.tags.join(" ")}`,
      icon: Layers,
      href: `/expertise#${service.id}`,
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-theme",
        group: "Quick Actions",
        title: "Switch Pure White / Obsidian Gloss Theme",
        subtitle: "Toggle between Pure White light mode and Obsidian Gloss dark mode",
        keywords: "theme dark light mode pure white obsidian gloss",
        icon: Sun,
        action: () => {
          useThemeStore.getState().togglePalette();
        },
      },
      {
        id: "action-resume",
        group: "Quick Actions",
        title: "Request Resume",
        subtitle: "View summary or send a request for the latest PDF",
        keywords: "resume cv download",
        icon: FileText,
        action: () => {
          if (siteConfig.resumeUrl) {
            window.open(siteConfig.resumeUrl, "_blank", "noopener,noreferrer");
          } else {
            router.push("/about#resume");
          }
        },
      },
      ...(siteConfig.contacts.calendly
        ? [
            {
              id: "action-book-meet",
              group: "Quick Actions" as const,
              title: "Book a 30-Min Meet",
              subtitle: "Schedule a free 30-minute video call via Calendly",
              keywords: "calendly book meet call schedule 30 min",
              icon: Calendar,
              action: () => {
                useUIStore.getState().openBookMeet();
              },
            },
          ]
        : []),
      {
        id: "action-enquiry",
        group: "Quick Actions",
        title: "Start a Project Conversation",
        subtitle: "Reach out for consulting or engineering roles",
        keywords: "contact hire consulting project",
        icon: Sparkles,
        href: "/contact",
      },
    ];

    return [
      ...pageItems,
      ...actionItems,
      ...projectItems,
      ...serviceItems,
      ...insightItems,
    ];
  }, [router, projects, insights, siteConfig]);

  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? items.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.subtitle.toLowerCase().includes(trimmed) ||
          item.keywords.toLowerCase().includes(trimmed) ||
          item.group.toLowerCase().includes(trimmed),
      )
    : items.slice(0, 14);

  const groupMap = new Map<
    CommandItem["group"],
    { item: CommandItem; flatIndex: number }[]
  >();
  filtered.forEach((item, flatIndex) => {
    const list = groupMap.get(item.group) ?? [];
    list.push({ item, flatIndex });
    groupMap.set(item.group, list);
  });
  const grouped = Array.from(groupMap.entries());

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function runItem(item: CommandItem) {
    setQuery("");
    setActiveIndex(0);
    onClose();
    if (item.action) {
      item.action();
    } else if (item.href) {
      router.push(item.href);
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length,
      );
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      runItem(filtered[activeIndex]);
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-xs"
          onClick={() => {
            setQuery("");
            setActiveIndex(0);
            onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-popover text-popover-foreground shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <Search className="size-4 shrink-0 text-ink-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search pages, services, selected work, or articles..."
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-ink-muted"
                aria-label="Quick search"
              />
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveIndex(0);
                  onClose();
                }}
                className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] text-ink-muted"
              >
                Esc
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="font-editorial text-xl text-foreground">
                    No matching results
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Try searching for &ldquo;AI&rdquo;, &ldquo;services&rdquo;, or &ldquo;contact&rdquo;.
                  </p>
                </div>
              ) : (
                grouped.map(([group, entries]) => (
                  <div key={group} className="mb-2.5 last:mb-0">
                    <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      {group}
                    </p>
                    <div className="space-y-0.5">
                      {entries.map(({ item, flatIndex }) => {
                        const isSelected = flatIndex === activeIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={() => runItem(item)}
                            className={cn(
                              "flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors",
                              isSelected
                                ? "bg-brand-soft text-foreground"
                                : "text-ink-secondary hover:bg-surface/70 hover:text-foreground",
                            )}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span
                                className={cn(
                                  "flex size-8 shrink-0 items-center justify-center rounded-xl border transition-colors",
                                  isSelected
                                    ? "border-brand-border bg-background text-brand"
                                    : "border-border bg-surface text-ink-muted",
                                )}
                              >
                                {item.id === "action-theme" ? (
                                  <>
                                    <Sun className="size-3.5 dark:hidden" />
                                    <Moon className="hidden size-3.5 dark:block" />
                                  </>
                                ) : (
                                  <Icon className="size-3.5" strokeWidth={1.75} />
                                )}
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-sm font-medium text-foreground">
                                  {item.title}
                                </span>
                                <span className="block truncate text-xs text-ink-muted">
                                  {item.subtitle}
                                </span>
                              </span>
                            </span>
                            <ArrowUpRight
                              className={cn(
                                "size-4 shrink-0 transition-opacity",
                                isSelected ? "text-brand opacity-100" : "opacity-0",
                              )}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
