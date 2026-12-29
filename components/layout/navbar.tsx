"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DsMonogram } from "@/components/brand/ds-monogram";
import { ThemeToggle } from "@/components/brand/theme-toggle";
import { useUIStore } from "@/lib/stores";
import { navItems } from "@/lib/data/site";
import type { SiteConfig } from "@/lib/types/portfolio";
import { cn } from "@/lib/utils";

export function Navbar({ siteConfig }: { siteConfig: SiteConfig }) {
  const pathname = usePathname();
  const openResume = useUIStore((s) => s.openResume);
  const mobileOpen = useUIStore((s) => s.isMobileMenuOpen);
  const setMobileOpen = useUIStore((s) => s.setMobileMenuOpen);
  const toggleMobileMenu = useUIStore((s) => s.toggleMobileMenu);
  const [scrolled, setScrolled] = useState(false);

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
        "sticky top-0 z-40 w-full bg-background transition-[border-color,box-shadow] duration-200",
        scrolled
          ? "border-b border-border shadow-[0_1px_12px_-6px_rgba(0,0,0,0.12)]"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${siteConfig.name} home`}
        >
          <DsMonogram />
          <div className="min-w-0">
            <span className="block font-editorial text-[19px] font-bold leading-none tracking-tight text-foreground">
              {siteConfig.name}
            </span>
            <span className="mt-1 hidden items-center gap-1.5 text-[11px] font-medium text-ink-muted sm:flex">
              <span className="inline-block size-1.5 rounded-full bg-brand-bright animate-ds-signal" />
              Available for work
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border bg-card/85 p-1 shadow-[0_1px_2px_rgba(35,33,31,0.03)] lg:flex"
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
                    "relative rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors",
                    active
                      ? "text-brand-ink"
                      : "text-ink-secondary hover:text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-soft-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 -z-10 rounded-full bg-brand-soft"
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
            className="hidden h-9 cursor-pointer items-center rounded-full px-3.5 text-[13px] font-medium text-ink-secondary transition-colors hover:bg-surface hover:text-foreground md:inline-flex"
          >
            Resume
          </button>

          <Link
            href="/contact"
            className="btn-brand-shiny hidden h-10 items-center rounded-full px-5 text-[13px] font-semibold transition-all hover:-translate-y-0.5 sm:inline-flex"
          >
            Say Hello
          </Link>

          <ThemeToggle />

          <button
            type="button"
            onClick={toggleMobileMenu}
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
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-soft px-4 py-1.5 text-xs font-medium text-brand-ink">
                <span className="size-1.5 shrink-0 rounded-full bg-brand-bright animate-ds-signal" />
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
                        "rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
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
                  className="btn-brand-shiny inline-flex h-11 flex-1 items-center justify-center rounded-full px-5 text-sm font-semibold"
                >
                  Say Hello
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openResume();
                  }}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground"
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
