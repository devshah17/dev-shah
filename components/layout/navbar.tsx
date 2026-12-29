"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DsMonogram } from "@/components/brand/ds-monogram";
import { ThemeToggle } from "@/components/brand/theme-toggle";
import { useAppUI } from "@/components/providers/app-providers";
import { navItems, siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { openCommandPalette, openResume } = useAppUI();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const sectionIds = navItems.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  function isNavItemActive(href: string, sectionId: string): boolean {
    if (pathname === "/") {
      return activeSection === sectionId;
    }
    if (href === "/") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-background/70 backdrop-blur-xs",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
            aria-label={`${siteConfig.name} home`}
          >
            <DsMonogram className="group-hover:border-brand-border" />
            <div className="hidden min-w-0 sm:block">
              <span className="block font-heading text-sm font-semibold leading-none tracking-tight text-foreground">
                {siteConfig.name}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[10px] leading-none text-ink-muted">
                <span className="inline-block size-1.5 rounded-full bg-emerald-500 animate-ds-signal" />
                <span className="truncate">Consulting &amp; roles</span>
              </span>
            </div>
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border bg-card/80 p-1 lg:flex"
        >
          {navItems.map((item) => {
            const active = isNavItemActive(item.href, item.sectionId);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                  active
                    ? "text-foreground"
                    : "text-ink-muted hover:text-foreground",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-surface shadow-[inset_0_0_0_1px_var(--border)]"
                  />
                ) : null}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="hidden h-8 cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-2.5 text-xs text-ink-muted transition-colors hover:border-foreground/25 hover:text-foreground md:inline-flex"
          >
            <Search className="size-3.5" strokeWidth={1.75} />
            <span className="hidden xl:inline">Search</span>
            <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono text-[10px] leading-none">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={openResume}
            className="hidden h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            <Download className="size-3.5" strokeWidth={1.75} />
            Resume
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted lg:hidden"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="mx-auto max-w-[1240px] space-y-4 px-4 py-5 sm:px-6">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-surface/70 px-3 py-2 text-xs text-ink-secondary">
                <span className="size-1.5 shrink-0 rounded-full bg-emerald-500 animate-ds-signal" />
                <span>{siteConfig.availability.label}</span>
              </div>

              <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1">
                {navItems.map((item) => {
                  const active = isNavItemActive(item.href, item.sectionId);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-brand-soft text-brand"
                          : "text-ink-secondary hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span className="size-1.5 rounded-full bg-brand" />
                      ) : null}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openResume();
                  }}
                  className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
                >
                  <Download className="size-4" />
                  Resume
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCommandPalette();
                  }}
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground"
                >
                  <Search className="size-4" />
                  Quick Jump
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
