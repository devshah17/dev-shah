"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { tickerTechnologies } from "@/lib/data/technologies";
import { InlineResumeButton } from "@/components/layout/footer-actions";
import { HeroArchitectureVisual } from "./hero-architecture-visual";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-[360px] w-[360px] rounded-full bg-brand/[0.06] blur-3xl dark:bg-brand/[0.11]"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-ink-secondary shadow-[0_1px_0_rgba(0,0,0,0.02)]">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-ds-signal" />
                {siteConfig.availability.label}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                <MapPin className="size-3.5 text-brand" />
                {siteConfig.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                {siteConfig.role}
              </p>
              <h1 className="mt-3 font-heading text-5xl font-semibold leading-[1.01] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[72px]">
                {siteConfig.name}
              </h1>
              <p className="mt-5 max-w-2xl font-heading text-xl font-normal leading-[1.35] tracking-[-0.015em] text-foreground/90 sm:text-2xl">
                &ldquo;{siteConfig.headline}&rdquo;
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                {siteConfig.intro}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Let&apos;s Work Together
                <ArrowRight className="size-4" />
              </Link>
              <InlineResumeButton label="Download Resume" />
              <Link
                href="/projects"
                className="inline-flex h-11 items-center gap-1.5 px-2 text-sm font-medium text-ink-secondary transition-colors hover:text-foreground"
              >
                View My Work
                <ArrowUpRight className="size-4 text-brand" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-xs text-ink-muted"
            >
              <span>
                <strong className="font-medium text-foreground">Focus:</strong>{" "}
                Full Stack · Architecture · AI
              </span>
              <span>
                <strong className="font-medium text-foreground">Experience:</strong>{" "}
                <span className="font-mono">{siteConfig.experiencePlaceholder.displayValue}</span>
              </span>
              <span className="hidden sm:inline font-mono text-[11px]">
                Press ⌘K to quick-jump
              </span>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <HeroArchitectureVisual />
          </div>
        </div>
      </div>

      {/* Technology ticker */}
      <div className="relative overflow-hidden border-t border-border bg-surface/55 py-3.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent"
        />
        <div className="animate-ds-marquee items-center gap-8">
          {[...tickerTechnologies, ...tickerTechnologies].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex shrink-0 items-center gap-8 font-mono text-xs tracking-wide text-ink-muted"
            >
              <span className="hover:text-foreground transition-colors">{tech}</span>
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-brand/55"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
