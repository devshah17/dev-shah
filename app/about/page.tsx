import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { CareerTimeline } from "@/components/about/career-timeline";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { InlineResumeButton } from "@/components/layout/footer-actions";
import {
  audienceTracks,
  engineeringPrinciples,
  professionalSummaryParagraphs,
  siteConfig,
} from "@/lib/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Dev Shah — Software Engineer, Full Stack Developer, and Technology Consultant with approximately 3 years of experience building scalable web, cloud, and AI products.",
};

export default function AboutPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border bg-paper-glow py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                About {siteConfig.name} · ~3 Years Experience
              </p>
              <h1 className="mt-3 font-editorial text-5xl leading-[1.04] text-foreground sm:text-6xl">
                Building complete software{" "}
                <em className="italic text-brand">from concept to cloud.</em>
              </h1>
              <div className="mt-6 max-w-2xl space-y-4 text-[15.5px] leading-[1.75] text-ink-secondary">
                {professionalSummaryParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-medium text-ink-muted">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-border/80 bg-brand-soft px-3.5 py-1.5 text-brand">
                  <span className="size-1.5 rounded-full bg-brand animate-ds-signal" />
                  {siteConfig.availability.label}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-brass" />
                  {siteConfig.location} · {siteConfig.timezone}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border border-border bg-surface shadow-[0_24px_50px_-30px_rgba(20,20,19,0.2)]">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/images/hero-editorial.jpg"
                    alt="Minimal architectural still life representing structured engineering and calm consulting"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                Working Philosophy
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                Four principles that guide <em className="italic text-brand">every engagement.</em>
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {engineeringPrinciples.map((principle, idx) => (
              <ScrollReveal key={principle.index} delay={idx * 0.05}>
                <div className="h-full rounded-[24px] border border-border bg-card p-7 sm:p-8">
                  <span className="font-editorial text-2xl italic text-brass">
                    {principle.index}
                  </span>
                  <h3 className="mt-3 font-editorial text-[28px] leading-tight text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {principle.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface/50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                Areas of Practice
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                Experience across product, <em className="italic text-brand">systems &amp; cloud.</em>
              </h2>
              <p className="mt-3 text-sm text-ink-secondary">
                Select any pillar below to read more about my focus and core capabilities.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 max-w-3xl">
            <CareerTimeline />
          </div>
        </div>
      </section>

      <section id="resume" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              audienceTracks.businessClients,
              audienceTracks.engineeringLeaders,
            ].map((track) => (
              <div
                key={track.eyebrow}
                className="flex flex-col justify-between rounded-[28px] border border-border bg-card p-8"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    {track.eyebrow}
                  </p>
                  <h3 className="mt-2.5 font-editorial text-3xl text-foreground">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {track.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    {track.ctaLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-brand-border/80 bg-brand-soft/65 p-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                For Recruiters &amp; Teams
              </p>
              <h3 className="mt-1.5 font-editorial text-3xl text-foreground">
                Looking for my full resume?
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Reach out for a tailored PDF resume or to arrange an introductory call.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <InlineResumeButton label="Request Resume" variant="primary" />
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-surface"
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
