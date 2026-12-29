import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail } from "lucide-react";
import { HeroSection } from "@/components/home/hero-section";
import { TechStackMap } from "@/components/home/tech-stack-map";
import { SolutionShowcase } from "@/components/home/solution-showcase";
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
import { formatDisplayDate } from "@/lib/utils";

export default function HomePage() {
  const featuredArticle =
    insights.find((article) => article.featured) ?? insights[0];
  const latestArticles = insights
    .filter((article) => article.slug !== featuredArticle.slug)
    .slice(0, 2);

  return (
    <div className="w-full">
      {/* 1. Editorial Hero */}
      <HeroSection />

      {/* 2. Value Highlights Strip */}
      <section aria-label="Practice highlights" className="border-b border-border bg-card/70">
        <div className="mx-auto max-w-[1220px] px-5 py-12 sm:px-8">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {profileStats.map((stat) => (
              <div
                key={stat.id}
                className="border-l border-border pl-5 first:border-l-0 first:pl-0"
              >
                <p className="font-editorial text-4xl leading-none text-foreground sm:text-[42px]">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Selected Work — Lead with proof so clients & recruiters see work fast */}
      <section id="work" className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  Selected Work
                </p>
                <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                  Digital products built for <em className="italic text-brand">clarity and scale.</em>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                  A curated showcase spanning applied AI tools, service platforms,
                  commerce storefronts, finance utilities, and live communities.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-border transition-colors hover:text-brand hover:decoration-brand"
              >
                View all work ({projects.length})
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <ScrollReveal key={project.slug} delay={idx * 0.04}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-border hover:shadow-[0_24px_48px_-28px_rgba(20,83,74,0.22)]">
                  <Link href={`/projects/${project.slug}`} className="block">
                    <ProjectCover theme={project.visualTheme} />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-brand">
                          {project.category}
                        </span>
                        <span className="text-ink-muted">{project.industry}</span>
                      </div>

                      <h3 className="mt-2.5 font-editorial text-[28px] leading-[1.15] text-foreground">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="transition-colors group-hover:text-brand"
                        >
                          {project.name}
                        </Link>
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand"
                      >
                        Read Case Study
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                        {project.statusLabel}
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services & Expertise */}
      <section
        id="services"
        className="border-b border-border bg-surface/50 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  How I Can Help
                </p>
                <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                  Services designed around <em className="italic text-brand">real business outcomes.</em>
                </h2>
              </div>
              <Link
                href="/expertise"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-border transition-colors hover:text-brand hover:decoration-brand"
              >
                Explore all services
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.04}>
                <Link
                  href={`/expertise#${service.id}`}
                  className="group flex h-full flex-col justify-between rounded-[24px] border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-border hover:shadow-[0_20px_44px_-28px_rgba(20,83,74,0.2)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                        <ServiceIcon icon={service.icon} className="size-5" />
                      </span>
                      <span className="font-editorial text-2xl italic text-ink-muted/65">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-editorial text-[27px] leading-[1.16] text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand">
                      Learn more
                      <ArrowUpRight className="size-4" />
                    </span>
                    <span className="text-xs text-ink-muted">
                      {service.tags[0]} · {service.tags[1]}
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dual Audience: Clients & Hiring Leaders */}
      <section id="about" className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                Two Ways to Partner
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                Built to serve both <em className="italic text-brand">ambitious clients</em> and engineering teams.
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              audienceTracks.businessClients,
              audienceTracks.engineeringLeaders,
            ].map((track, idx) => (
              <ScrollReveal key={track.eyebrow} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-[28px] border border-border bg-card p-8 sm:p-10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                      {track.eyebrow}
                    </p>
                    <h3 className="mt-3 font-editorial text-3xl leading-[1.14] text-foreground">
                      {track.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                      {track.summary}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-border pt-6">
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
                  <div className="mt-8">
                    <Link
                      href={track.ctaHref}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface/65 px-6 text-sm font-medium text-foreground transition-colors hover:border-brand hover:bg-brand hover:text-brand-foreground"
                    >
                      {track.ctaLabel}
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringPrinciples.map((principle) => (
              <div
                key={principle.index}
                className="rounded-2xl border border-border bg-surface/45 p-5"
              >
                <span className="font-editorial text-xl italic text-brass">
                  {principle.index}
                </span>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {principle.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Engagement & Delivery Showcase */}
      <section className="border-b border-border bg-surface/50 py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                How Work Happens
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                A calm, structured path from <em className="italic text-brand">first call to launch.</em>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Choose the type of engagement below to see how projects move
                from early goals to dependable software.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <SolutionShowcase />
          </div>
        </div>
      </section>

      {/* 7. Technology Capabilities */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                Technical Depth
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                Modern tools chosen for <em className="italic text-brand">long-term reliability.</em>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Select any capability to explore how technologies work together
                across web applications, APIs, cloud platforms, and applied AI.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <TechStackMap />
          </div>
        </div>
      </section>

      {/* 8. Insights / Journal */}
      <section
        id="insights"
        className="border-b border-border bg-surface/50 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  Journal &amp; Thinking
                </p>
                <h2 className="mt-3 font-editorial text-4xl leading-[1.08] text-foreground sm:text-5xl">
                  Perspectives on product, <em className="italic text-brand">architecture &amp; AI.</em>
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-border transition-colors hover:text-brand hover:decoration-brand"
              >
                Read all insights
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-7">
              <Link
                href={`/insights/${featuredArticle.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-card transition-all hover:border-brand-border"
              >
                <ArticleCover
                  variant={featuredArticle.coverVariant}
                  category={featuredArticle.category}
                  readingTime={featuredArticle.readingTime}
                />
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      <span className="font-semibold text-brand">Featured</span> ·{" "}
                      <time dateTime={featuredArticle.publishedAt}>
                        {formatDisplayDate(featuredArticle.publishedAt)}
                      </time>
                    </p>
                    <h3 className="mt-3 font-editorial text-3xl leading-[1.15] text-foreground transition-colors group-hover:text-brand">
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
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-brand">
                      Read article
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>

            <div className="flex flex-col gap-5 lg:col-span-5">
              {latestArticles.map((article, idx) => (
                <ScrollReveal key={article.slug} delay={0.05 + idx * 0.05}>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group block rounded-[22px] border border-border bg-card p-6 transition-colors hover:border-brand-border"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                      <span className="font-semibold text-brand">
                        {article.category}
                      </span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="mt-2 font-editorial text-[24px] leading-[1.2] text-foreground transition-colors group-hover:text-brand">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {article.excerpt}
                    </p>
                  </Link>
                </ScrollReveal>
              ))}

              <ScrollReveal delay={0.14}>
                <div className="rounded-[22px] border border-brand-border/80 bg-brand-soft/70 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    Newsletter
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl text-foreground">
                    Practical insights, delivered occasionally.
                  </h3>
                  <div className="mt-4">
                    <NewsletterForm source="home" compact />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Warm Closing Consulting & Recruiting Banner */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[32px] bg-[#14332E] px-8 py-14 text-[#FAF8F4] sm:px-14 sm:py-20 dark:bg-[#192825]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#4FA899]/18 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-10 size-72 rounded-full bg-[#D4B483]/15 blur-3xl"
              />

              <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B483]">
                    Let&apos;s Connect
                  </p>
                  <h2 className="mt-3 font-editorial text-4xl leading-[1.06] sm:text-6xl">
                    Ready to build your next product or <em className="italic text-[#A4D8CE]">strengthen your team?</em>
                  </h2>
                  <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-[#D7E0DC]">
                    Whether you&apos;re a founder scoping a new platform, a business
                    automating workflows with AI, or a recruiter hiring for a
                    senior full-stack role—I&apos;d love to hear from you.
                  </p>
                </div>

                <div className="flex flex-col gap-3.5 lg:col-span-4 lg:items-end">
                  <Link
                    href="/contact"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-7 text-sm font-semibold text-[#14332E] transition-all hover:bg-white lg:w-auto"
                  >
                    <Mail className="size-4" />
                    Start a Conversation
                    <ArrowRight className="size-4" />
                  </Link>
                  <InlineResumeButton
                    label="Request Resume"
                    className="h-12 w-full border-white/25 bg-white/10 text-[#FAF8F4] hover:border-white/45 hover:bg-white/15 lg:w-auto"
                  />
                  <p className="text-center text-xs text-[#B9C9C3] lg:text-right">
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
