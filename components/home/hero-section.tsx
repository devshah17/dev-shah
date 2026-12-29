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
      className="relative overflow-hidden bg-paper-glow"
    >
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-[2px_2px_0_0_var(--brand)]">
                <span className="size-2 rounded-full bg-brand animate-ds-signal" />
                {siteConfig.availability.label}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                <MapPin className="size-3.5 text-brand-ink" />
                India · Working Worldwide
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <p className="font-hand text-3xl font-semibold leading-none text-brand-ink sm:text-[34px]">
                hey there, I&apos;m Dev Shah —
              </p>

              <h1 className="mt-3 font-editorial text-[52px] font-bold leading-[0.98] tracking-[-0.035em] text-foreground sm:text-[68px] lg:text-[78px]">
                I build{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-brand">bold software</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 -z-0 h-3 rounded-sm bg-brand/20 sm:bottom-1.5 sm:h-4"
                  />
                </span>{" "}
                that actually ships.
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-ink-secondary sm:text-[17.5px]">
                Software Engineer, Full Stack Developer &amp; Technology Consultant
                — about <strong className="font-semibold text-foreground">3 years</strong> into turning messy ideas into fast web apps, real-time tools, cloud backends, and AI products people enjoy using.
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
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-foreground bg-brand px-7 text-sm font-bold text-brand-foreground shadow-[4px_4px_0_0_var(--foreground)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--foreground)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_var(--foreground)] dark:border-brand dark:shadow-[4px_4px_0_0_#f6f2ea]"
              >
                Start a Project
                <ArrowRight className="size-4" />
              </Link>
              <InlineResumeButton
                label="Request Resume"
                className="border-2 border-border bg-card font-semibold hover:border-foreground"
              />
              <Link
                href="/projects"
                className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand-ink"
              >
                See My Work
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border pt-6 text-sm"
            >
              <div>
                <span className="font-bold text-foreground">For clients:</span>{" "}
                <span className="text-ink-secondary">
                  End-to-end apps, AI &amp; consulting
                </span>
              </div>
              <div>
                <span className="font-bold text-foreground">For teams:</span>{" "}
                <span className="text-ink-secondary">
                  Full-stack ownership &amp; architecture
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            {/* Playful agency sticker badge */}
            <div className="pointer-events-none absolute -left-3 -top-4 z-20 -rotate-6 rounded-full border-2 border-foreground bg-brand px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-foreground shadow-[3px_3px_0_0_var(--foreground)] sm:-left-6 dark:border-[#F6F2EA] dark:shadow-[3px_3px_0_0_#F6F2EA]">
              ~3 Yrs Shipping
            </div>

            <div className="relative overflow-hidden rounded-[28px] border-2 border-foreground/90 bg-card shadow-[10px_10px_0_0_var(--brand)] dark:border-[#F6F2EA]/80">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/hero-editorial.jpg"
                  alt="Bold sculptural composition in black, cream, and signal orange representing modern digital product craft"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-foreground/15 bg-card/94 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-brand-ink">
                      Currently Crafting
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      Web Apps · Real-Time · Applied AI
                    </p>
                  </div>
                  <span className="font-hand shrink-0 text-2xl font-bold text-brand-ink">
                    dev.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* High-contrast agency ticker band */}
      <div className="relative overflow-hidden border-y border-foreground/10 bg-ink-block py-4 text-ink-block-foreground">
        <div className="animate-ds-marquee items-center gap-10">
          {[...tickerTechnologies, ...tickerTechnologies].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex shrink-0 items-center gap-10 font-editorial text-sm font-semibold uppercase tracking-[0.08em] text-[#F6F2EA]"
            >
              <span>{tech}</span>
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-brand"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
