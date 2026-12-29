import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Info, MapPin } from "lucide-react";
import { DsMonogram } from "@/components/brand/ds-monogram";
import { CareerTimeline } from "@/components/about/career-timeline";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { InlineResumeButton } from "@/components/layout/footer-actions";
import {
  audienceTracks,
  engineeringPrinciples,
  siteConfig,
} from "@/lib/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering philosophy, career journey, and dual-audience focus across full-stack software engineering and technology consulting.",
};

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-60"
        />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                About · {siteConfig.name}
              </p>
              <h1 className="mt-3 font-heading text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
                Turning ambiguous requirements into clean, scalable software.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                I work across the full lifecycle of digital products—from
                technical discovery and architecture design through full-stack
                engineering, cloud delivery, and applied AI integrations.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-ds-signal" />
                  {siteConfig.availability.label}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <MapPin className="size-3.5 text-brand" />
                  {siteConfig.location} · {siteConfig.timezone}
                </span>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 text-center shadow-xs">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-arch-dots opacity-45"
                />
                <div className="relative flex flex-col items-center">
                  <div className="flex size-28 items-center justify-center rounded-2xl border border-border bg-surface shadow-inner">
                    <DsMonogram variant="bare" className="h-11 text-foreground" />
                  </div>
                  <p className="mt-5 font-heading text-xl font-semibold tracking-tight text-foreground">
                    {siteConfig.name}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">{siteConfig.role}</p>
                  <p className="mt-4 rounded-lg border border-border bg-background/80 px-3 py-2 text-[11px] leading-snug text-ink-muted">
                    Portrait slot: replace with your verified headshot in{" "}
                    <code className="font-mono">public/</code> when ready.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-b border-border py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                Engineering Philosophy
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                What shapes my engineering approach.
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {engineeringPrinciples.map((principle, idx) => (
              <ScrollReveal key={principle.index} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 sm:p-7">
                  <span className="font-mono text-xs text-brand">
                    {principle.index}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {principle.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Career Journey Timeline */}
      <section className="border-b border-border bg-surface/35 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                  Career Journey
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Interactive timeline.
                </h2>
                <p className="mt-2 text-sm text-ink-secondary">
                  Select any milestone to expand its focus areas and summary.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-300">
                <Info className="size-3.5 shrink-0" />
                <span>
                  Edit verified dates &amp; roles in{" "}
                  <code className="font-mono">lib/data/timeline.ts</code>
                </span>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-10 max-w-3xl">
            <CareerTimeline />
          </div>
        </div>
      </section>

      {/* Dual Audience + Resume */}
      <section id="resume" className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              audienceTracks.engineeringLeaders,
              audienceTracks.businessClients,
            ].map((track) => (
              <div
                key={track.eyebrow}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                    {track.eyebrow}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-foreground">
                    {track.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {track.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {track.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <Link
                    href={track.ctaHref}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand"
                  >
                    {track.ctaLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface/65 p-7 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                Curriculum Vitae
              </p>
              <h3 className="mt-1.5 font-heading text-xl font-semibold text-foreground">
                Ready to share my resume directly?
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                {siteConfig.resumeUpdatedLabel}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <InlineResumeButton label="Open Resume Summary" variant="primary" />
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
