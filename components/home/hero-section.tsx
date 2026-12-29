"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import type { SiteConfig } from "@/lib/types/portfolio";
import { tickerTechnologies } from "@/lib/data/technologies";
import {
  BookMeetButton,
  InlineResumeButton,
} from "@/components/layout/footer-actions";
import { Hero3DStage } from "@/components/home/hero-3d-stage";

export function HeroSection({
  siteConfig,
  projectCount,
}: {
  siteConfig: SiteConfig;
  projectCount: number;
}) {
  return (
    <section id="home" className="relative overflow-x-clip bg-paper-glow">
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-soft px-3.5 py-1.5 text-xs font-medium text-brand-ink">
                <span className="size-1.5 shrink-0 rounded-full bg-brand animate-ds-signal" />
                <span>{siteConfig.availability.label}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <MapPin className="size-3.5 text-brand-bright" />
                {siteConfig.location} · Working Worldwide
              </span>
            </div>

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
                <span className="relative isolate inline-block text-brand">
                  thoughtful software
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 -z-10 h-2.5 rounded-full bg-brand-bright/18 sm:bottom-1.5 sm:h-3.5"
                  />
                </span>{" "}
                that actually ships.
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.72] text-ink-secondary sm:text-[17px]">
                Senior Software Engineer, Full-Stack Developer &amp; Technology Consultant
                with{" "}
                <strong className="font-semibold text-foreground">4+ years</strong>{" "}
                of experience building thoughtful software that actually ships —
                scalable web apps, real-time platforms, DevOps pipelines, and AI
                products owned end-to-end.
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
                className="btn-brand-shiny inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
              {siteConfig.contacts.calendly ? (
                <BookMeetButton label="Book 30-min Meet" variant="secondary" />
              ) : (
                <InlineResumeButton label="Request Resume" />
              )}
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
                <span className="font-semibold text-foreground">Currently:</span>{" "}
                <span className="text-ink-secondary">
                  Senior Software Engineer, Gateway Group
                </span>
              </div>
              <div>
                <span className="font-semibold text-foreground">Shipped across:</span>{" "}
                <span className="text-ink-secondary">
                  Marketplaces, healthcare &amp; AI
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <Hero3DStage
              projectCount={projectCount}
              experienceValue={siteConfig.experiencePlaceholder.displayValue}
            />
          </motion.div>
        </div>
      </div>

      {/* Clean capability ribbon — crisp flat edge, zero heavy fade */}
      <div className="relative overflow-hidden border-y border-border bg-surface py-4">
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
