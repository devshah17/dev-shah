"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DsMonogram } from "@/components/brand/ds-monogram";
import { ThemeToggle } from "@/components/brand/theme-toggle";
import { useAppUI } from "@/components/providers/app-providers";
import { navItems, siteConfig } from "@/lib/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { openResume } = useAppUI();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 14);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function isNavItemActive(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200",
        scrolled
          ? "border-b border-border bg-background/92 backdrop-blur-md"
          : "border-b border-transparent bg-background/80 backdrop-blur-xs",
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${siteConfig.name} home`}
        >
          <DsMonogram />
          <div className="min-w-0">
            <span className="block font-editorial text-[20px] font-bold leading-none tracking-tight text-foreground">
              {siteConfig.name}
            </span>
            <span className="mt-1 hidden items-center gap-1.5 text-[11px] font-medium text-ink-muted sm:flex">
              <span className="inline-block size-1.5 rounded-full bg-brand animate-ds-signal" />
              Available for work
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border bg-card p-1 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.12)] lg:flex"
        >
          {navItems
            .filter((item) => item.href !== "/contact")
            .map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-colors",
                    active
                      ? "text-brand-foreground"
                      : "text-ink-secondary hover:text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-orange-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-brand"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openResume}
            className="hidden h-9 cursor-pointer items-center rounded-full px-3.5 text-[13px] font-semibold text-ink-secondary transition-colors hover:bg-surface hover:text-foreground md:inline-flex"
          >
            Resume
          </button>

          <Link
            href="/contact"
            className="hidden h-10 items-center rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-brand-foreground sm:inline-flex"
          >
            Say Hello ↗
          </Link>

          <ThemeToggle className="size-9 rounded-full" />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-surface lg:hidden"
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
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="mx-auto max-w-[1240px] space-y-4 px-5 py-6 sm:px-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-brand-foreground">
                <span className="size-1.5 shrink-0 rounded-full bg-brand-foreground animate-ds-signal" />
                <span>{siteConfig.availability.label}</span>
              </div>

              <nav aria-label="Mobile navigation" className="grid gap-1">
                {navItems.map((item) => {
                  const active = isNavItemActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors",
                        active
                          ? "bg-brand-soft text-brand-ink"
                          : "text-ink-secondary hover:bg-surface hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex gap-3 border-t border-border pt-4">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-brand px-5 text-sm font-bold text-brand-foreground"
                >
                  Say Hello ↗
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openResume();
                  }}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground"
                >
                  Resume
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
