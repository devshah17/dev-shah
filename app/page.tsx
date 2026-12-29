import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail } from "lucide-react";
import { HeroSection } from "@/components/home/hero-section";
import { TechStackMap } from "@/components/home/tech-stack-map";
import { ArchitectureShowcase } from "@/components/home/architecture-showcase";
import { DsMonogram } from "@/components/brand/ds-monogram";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { ServiceIcon } from "@/components/shared/service-icon";
import { ProjectCover } from "@/components/shared/project-cover";
import { ArticleCover } from "@/components/shared/article-cover";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { InlineResumeButton } from "@/components/layout/footer-actions";
import {
  audienceTracks,
  engineeringPrinciples,
  profileStats,
  siteConfig,
} from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { projects } from "@/lib/data/projects";
import { insights } from "@/lib/data/insights";
import { cn, formatDisplayDate } from "@/lib/utils";

export default function HomePage() {
  const featuredArticle =
    insights.find((article) => article.featured) ?? insights[0];
  const latestArticles = insights
    .filter((article) => article.slug !== featuredArticle.slug)
    .slice(0, 2);

  return (
    <div className="w-full">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Verified Profile Snapshot / Metrics Strip */}
      <section
        aria-label="Profile snapshot"
        className="border-b border-border bg-card/50"
      >
        <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {profileStats.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col justify-between border-l border-border pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4 lg:first:border-l-0 lg:first:pl-0"
              >
                <div>
                  <p
                    className={cn(
                      "font-heading text-3xl font-semibold tracking-tight tabular-nums sm:text-[34px]",
                      stat.isPlaceholder ? "text-ink-muted" : "text-foreground",
                    )}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {stat.label}
                  </p>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-ink-muted">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Snapshot & Dual-Audience Positioning */}
      <section id="about" className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                  01 · About &amp; Positioning
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl">
                  Built for engineering depth and business clarity.
                </h2>

                <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface/65 p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-card shadow-xs">
                      <DsMonogram variant="bare" className="h-7 text-foreground" />
                    </div>
                    <div>
                      <p className="font-heading text-lg font-semibold text-foreground">
                        {siteConfig.name}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {siteConfig.location} · {siteConfig.timezone}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                    More than shipping isolated tickets: translating product
                    requirements into resilient architecture, writing clean
                    full-stack code, and guiding technical decisions from zero to
                    production.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
                    >
                      Explore journey &amp; philosophy
                      <ArrowRight className="size-3.5" />
                    </Link>
                    <InlineResumeButton variant="link" label="Resume" />
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {[
                    audienceTracks.engineeringLeaders,
                    audienceTracks.businessClients,
                  ].map((track) => (
                    <div
                      key={track.eyebrow}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-border/80"
                    >
                      <div>
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-brand">
                          {track.eyebrow}
                        </p>
                        <h3 className="mt-2.5 font-heading text-lg font-semibold text-foreground">
                          {track.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {track.summary}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {track.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                            >
                              <Check className="mt-0.5 size-3.5 shrink-0 text-brand" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        href={track.ctaHref}
                        className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-brand"
                      >
                        {track.ctaLabel}
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface/50 p-5 sm:grid-cols-2">
                  {engineeringPrinciples.slice(0, 2).map((principle) => (
                    <div key={principle.index}>
                      <span className="font-mono text-[10px] text-ink-muted">
                        PRINCIPLE {principle.index}
                      </span>
                      <p className="mt-1 font-heading text-sm font-semibold text-foreground">
                        {principle.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {principle.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Expertise & Services */}
      <section
        id="expertise"
        className="border-b border-border bg-surface/35 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                  02 · Expertise &amp; Services
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl">
                  Capabilities spanning product delivery and architecture.
                </h2>
              </div>
              <Link
                href="/expertise"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-foreground"
              >
                Full services overview
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.04}>
                <Link
                  href={`/expertise#${service.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-border hover:shadow-[0_14px_34px_-22px_rgba(79,70,229,0.35)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors group-hover:border-brand-border group-hover:bg-brand-soft group-hover:text-brand">
                        <ServiceIcon icon={service.icon} className="size-5" />
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-surface/75 px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors group-hover:text-brand">
                      Learn more
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Technology Stack */}
      <section className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                03 · Technology Stack
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl">
                Organized by engineering layer, not a wall of logos.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Explore each category and select a technology to see how tools
                pair together across frontend, backend, data, cloud, and AI.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <TechStackMap />
          </div>
        </div>
      </section>

      {/* 6. Featured Projects / Case Studies */}
      <section
        id="projects"
        className="border-b border-border bg-surface/35 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                  04 · Selected Work &amp; Case Studies
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl">
                  Product architectures &amp; engineering blueprints.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Contributions and external links are kept explicitly editable
                  in <code className="font-mono text-xs">lib/data/projects.ts</code> so
                  every published claim stays verified and transparent.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
              >
                Filter all projects ({projects.length})
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <ScrollReveal key={project.slug} delay={idx * 0.04}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-border hover:shadow-[0_18px_40px_-26px_rgba(15,23,42,0.28)]">
                  <Link href={`/projects/${project.slug}`} className="block">
                    <ProjectCover theme={project.visualTheme} index={project.index} />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-brand">
                          {project.category}
                        </span>
                        <span className="text-[11px] text-ink-muted">
                          {project.industry}
                        </span>
                      </div>

                      <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-foreground">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="transition-colors group-hover:text-brand"
                        >
                          {project.name}
                        </Link>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-border pt-3.5">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors group-hover:text-brand"
                        >
                          Read case study
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                        <span className="font-mono text-[10px] text-ink-muted">
                          {project.links.liveUrl ? "Live available" : "Links editable"}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Interactive System Architecture Showcase */}
      <section className="border-b border-border py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                05 · Architecture Showcase
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl">
                How I reason about systems before writing code.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Switch between three reference architectures and inspect each
                node&apos;s rationale, trade-offs, and implementation pattern.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <ArchitectureShowcase />
          </div>
        </div>
      </section>

      {/* 8. Insights / Engineering Journal */}
      <section
        id="insights"
        className="border-b border-border bg-surface/35 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                  06 · Insights &amp; Journal
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl">
                  Notes on engineering, architecture, and applied AI.
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
              >
                Browse all articles
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Featured Article */}
            <ScrollReveal className="lg:col-span-7">
              <Link
                href={`/insights/${featuredArticle.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-brand-border"
              >
                <ArticleCover
                  variant={featuredArticle.coverVariant}
                  category={featuredArticle.category}
                  readingTime={featuredArticle.readingTime}
                />
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                      <span className="text-brand">Featured</span>
                      <span>·</span>
                      <time dateTime={featuredArticle.publishedAt}>
                        {formatDisplayDate(featuredArticle.publishedAt)}
                      </time>
                    </div>
                    <h3 className="mt-3 font-heading text-2xl font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-[26px]">
                      {featuredArticle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {featuredArticle.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-xs font-medium text-ink-secondary">
                      By {featuredArticle.author.name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground group-hover:text-brand">
                      Read article
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>

            {/* Latest + Newsletter */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {latestArticles.map((article, idx) => (
                <ScrollReveal key={article.slug} delay={0.05 + idx * 0.05}>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group block rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brand-border"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-ink-muted">
                      <span className="text-brand">{article.category}</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-brand">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {article.excerpt}
                    </p>
                    <div className="mt-3.5 flex items-center justify-between text-[11px] text-ink-muted">
                      <time dateTime={article.publishedAt}>
                        {formatDisplayDate(article.publishedAt)}
                      </time>
                      <span className="font-medium text-foreground group-hover:text-brand">
                        Read →
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}

              <ScrollReveal delay={0.14}>
                <div className="rounded-2xl border border-brand-border/75 bg-brand-soft/55 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand">
                    Engineering Newsletter
                  </p>
                  <h3 className="mt-1.5 font-heading text-base font-semibold text-foreground">
                    Occasional deep dives, zero noise.
                  </h3>
                  <div className="mt-3.5">
                    <NewsletterForm source="home" compact />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Consulting Enquiry CTA Band */}
      <section id="contact" className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12 lg:p-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-50"
              />
              <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
                    07 · Contact &amp; Consulting
                  </p>
                  <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
                    Let&apos;s build something together.
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                    Hiring for a senior full-stack engineering role, or planning
                    a new platform, architecture review, or AI integration? Share
                    your goals and timeline to start a conversation.
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                  <Link
                    href="/contact"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 lg:w-auto"
                  >
                    <Mail className="size-4" />
                    Start a Project Enquiry
                    <ArrowRight className="size-4" />
                  </Link>
                  <InlineResumeButton
                    label="View / Download Resume"
                    className="h-11 w-full lg:w-auto"
                  />
                  <p className="text-center text-xs text-ink-muted lg:text-right">
                    {siteConfig.availability.label}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
