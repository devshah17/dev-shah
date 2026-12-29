"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { tickerTechnologies } from "@/lib/data/technologies";
import { InlineResumeButton } from "@/components/layout/footer-actions";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border bg-paper-glow"
    >
      <div className="mx-auto max-w-[1220px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-border/80 bg-brand-soft px-3.5 py-1.5 text-xs font-medium text-brand">
                <span className="size-1.5 rounded-full bg-brand animate-ds-signal" />
                {siteConfig.availability.label}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <MapPin className="size-3.5 text-brass" />
                {siteConfig.location} · Working Worldwide
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                {siteConfig.role}
              </p>

              <h1 className="mt-4 font-editorial text-[52px] leading-[1.03] text-foreground sm:text-[68px] lg:text-[78px]">
                Turning ambitious ideas into{" "}
                <em className="italic text-brand">dependable software</em>{" "}
                products.
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-ink-secondary sm:text-[17px]">
                {siteConfig.intro}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-medium text-brand-foreground shadow-sm transition-all hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
              <InlineResumeButton label="Request Resume" />
              <Link
                href="/projects"
                className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-medium text-foreground underline underline-offset-4 decoration-border transition-colors hover:text-brand hover:decoration-brand"
              >
                Explore Selected Work
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-2"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  For Clients &amp; Founders
                </p>
                <p className="mt-1.5 text-sm leading-snug text-ink-secondary">
                  Custom web platforms, AI automation &amp; product advisory
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  For Hiring Teams
                </p>
                <p className="mt-1.5 text-sm leading-snug text-ink-secondary">
                  Full-stack ownership across product, backend &amp; cloud
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-border bg-surface shadow-[0_28px_60px_-34px_rgba(20,20,19,0.22)] dark:shadow-[0_28px_60px_-34px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/hero-editorial.jpg"
                  alt="Architectural composition representing calm software craft and structured consulting"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 rounded-2xl border border-white/25 bg-background/88 px-4 py-3.5 backdrop-blur-md dark:border-white/15">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand">
                      Practice Focus
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">
                      Web Platforms · Cloud · Applied AI
                    </p>
                  </div>
                  <span className="shrink-0 font-editorial text-xl italic text-brass">
                    DS
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle capability ribbon */}
      <div className="relative overflow-hidden border-t border-border bg-surface/55 py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent"
        />
        <div className="animate-ds-marquee items-center gap-10">
          {[...tickerTechnologies, ...tickerTechnologies].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex shrink-0 items-center gap-10 text-sm font-medium text-ink-muted"
            >
              <span className="transition-colors hover:text-foreground">
                {tech}
              </span>
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-brass/70"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
