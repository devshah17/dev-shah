"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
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
import { navItems, siteConfig } from "@/lib/data/site";
import { projects } from "@/lib/data/projects";
import { insights } from "@/lib/data/insights";
import { services } from "@/lib/data/services";
import { toggleDocumentTheme } from "@/components/brand/theme-toggle";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: "Pages" | "Projects" | "Insights" | "Expertise" | "Actions";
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
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const pageItems: CommandItem[] = navItems.map((item) => ({
      id: `page-${item.href}`,
      group: "Pages",
      title: item.label,
      subtitle: item.href === "/" ? "Home overview" : `Navigate to ${item.href}`,
      keywords: `${item.label} ${item.href} page navigate`,
      icon: Compass,
      href: item.href,
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: "Projects",
      title: project.name,
      subtitle: `${project.category} · ${project.techStack.slice(0, 3).join(", ")}`,
      keywords: `${project.name} ${project.category} ${project.techStack.join(" ")} case study`,
      icon: FolderKanban,
      href: `/projects/${project.slug}`,
    }));

    const insightItems: CommandItem[] = insights.map((article) => ({
      id: `insight-${article.slug}`,
      group: "Insights",
      title: article.title,
      subtitle: `${article.category} · ${article.readingTime}`,
      keywords: `${article.title} ${article.category} ${article.tags.join(" ")} blog article`,
      icon: BookOpen,
      href: `/insights/${article.slug}`,
    }));

    const serviceItems: CommandItem[] = services.map((service) => ({
      id: `service-${service.slug}`,
      group: "Expertise",
      title: service.title,
      subtitle: service.tags.slice(0, 4).join(" · "),
      keywords: `${service.title} ${service.tags.join(" ")} service consulting`,
      icon: Layers,
      href: `/expertise#${service.id}`,
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-theme",
        group: "Actions",
        title: "Toggle Light / Dark Theme",
        subtitle: "Switch between editorial white and charcoal dark mode",
        keywords: "theme dark light mode appearance switch",
        icon: Sun,
        action: () => {
          toggleDocumentTheme();
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        title: "Open Resume / Profile Summary",
        subtitle: siteConfig.resumeUrl
          ? "Download PDF resume"
          : "View configured summary and PDF instructions",
        keywords: "resume cv download pdf",
        icon: FileText,
        action: () => {
          if (siteConfig.resumeUrl) {
            window.open(siteConfig.resumeUrl, "_blank", "noopener,noreferrer");
          } else {
            router.push("/about#resume");
          }
        },
      },
      {
        id: "action-enquiry",
        group: "Actions",
        title: "Start a Consulting Enquiry",
        subtitle: "Go to the project & opportunity intake form",
        keywords: "contact hire consulting project email whatsapp",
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
  }, [router]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return items.slice(0, 14);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.subtitle.toLowerCase().includes(trimmed) ||
        item.keywords.toLowerCase().includes(trimmed) ||
        item.group.toLowerCase().includes(trimmed),
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<CommandItem["group"], { item: CommandItem; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIndex });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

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
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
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
                placeholder="Jump to pages, case studies, insights, or actions..."
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-ink-muted"
                aria-label="Search navigation commands"
              />
              <kbd className="hidden rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted sm:inline-block">
                ESC
              </kbd>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-medium text-foreground">No matching results</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Try searching for &ldquo;projects&rdquo;, &ldquo;AI&rdquo;, &ldquo;cloud&rdquo;, or &ldquo;theme&rdquo;.
                  </p>
                </div>
              ) : (
                grouped.map(([group, entries]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <p className="px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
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
                              "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors",
                              isSelected
                                ? "bg-brand-soft text-foreground"
                                : "text-ink-secondary hover:bg-muted/70 hover:text-foreground",
                            )}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span
                                className={cn(
                                  "flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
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
                                "size-3.5 shrink-0 transition-opacity",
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

            <div className="flex items-center justify-between border-t border-border bg-surface/50 px-4 py-2 text-[11px] text-ink-muted">
              <div className="flex items-center gap-3 font-mono">
                <span>↑↓ navigate</span>
                <span>↵ open</span>
              </div>
              <span className="font-mono">{siteConfig.monogram} · Quick Jump</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
