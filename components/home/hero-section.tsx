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
    <section id="home" className="relative overflow-hidden bg-paper-glow">
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-soft px-3.5 py-1.5 text-xs font-medium text-brand-ink">
                <span className="size-1.5 rounded-full bg-brand-bright animate-ds-signal" />
                {siteConfig.availability.label}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <MapPin className="size-3.5 text-brand-bright" />
                India · Working Worldwide
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <p className="font-hand text-[30px] font-semibold leading-none text-brand-ink sm:text-[34px]">
                hey there, I&apos;m Dev Shah —
              </p>

              <h1 className="mt-3 font-editorial text-[48px] font-bold leading-[1.03] tracking-[-0.032em] text-foreground sm:text-[64px] lg:text-[72px]">
                I build{" "}
                <span className="relative inline-block text-brand">
                  thoughtful software
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 -z-10 h-2.5 rounded-full bg-brand-bright/18 sm:bottom-1.5 sm:h-3.5"
                  />
                </span>{" "}
                that actually ships.
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.72] text-ink-secondary sm:text-[17px]">
                Software Engineer, Full Stack Developer &amp; Technology Consultant
                with around{" "}
                <strong className="font-semibold text-foreground">3 years</strong>{" "}
                of experience turning complex ideas into fast web apps, real-time
                platforms, cloud backends, and AI products.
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
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-semibold text-brand-foreground shadow-[0_8px_22px_-10px_rgba(200,70,26,0.55)] transition-all hover:-translate-y-0.5 hover:opacity-94 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
              <InlineResumeButton label="Request Resume" />
              <Link
                href="/projects"
                className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-medium text-foreground underline decoration-brand-border decoration-2 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand-bright"
              >
                See My Work
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2.5 border-t border-border pt-6 text-sm"
            >
              <div>
                <span className="font-semibold text-foreground">For clients:</span>{" "}
                <span className="text-ink-secondary">
                  End-to-end apps, AI &amp; consulting
                </span>
              </div>
              <div>
                <span className="font-semibold text-foreground">For teams:</span>{" "}
                <span className="text-ink-secondary">
                  Full-stack ownership &amp; architecture
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_28px_60px_-34px_rgba(35,33,31,0.2)] dark:shadow-[0_28px_60px_-34px_rgba(0,0,0,0.6)]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/hero-editorial.jpg"
                  alt="Warm sculptural composition in cream, charcoal, and coral orange representing digital product craft"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/60 bg-card/90 px-4 py-3.5 backdrop-blur-md dark:border-white/15">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-ink">
                      ~3 Years Building
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">
                      Web Apps · Real-Time · Applied AI
                    </p>
                  </div>
                  <span className="font-hand shrink-0 text-2xl font-semibold text-brand-ink">
                    dev.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Soft warm capability ribbon */}
      <div className="relative overflow-hidden border-y border-border bg-surface/65 py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent"
        />
        <div className="animate-ds-marquee items-center gap-9">
          {[...tickerTechnologies, ...tickerTechnologies].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex shrink-0 items-center gap-9 text-sm font-medium text-ink-muted"
            >
              <span className="transition-colors hover:text-foreground">
                {tech}
              </span>
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-brand-bright/65"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
