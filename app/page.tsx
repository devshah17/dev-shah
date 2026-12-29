import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { HeroSection } from "@/components/home/hero-section";
import { PersonalBento } from "@/components/home/personal-bento";
import { CareerTimeline } from "@/components/about/career-timeline";
import { TechStackMap } from "@/components/home/tech-stack-map";
import { SolutionShowcase } from "@/components/home/solution-showcase";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TiltCard } from "@/components/shared/tilt-card";
import { ServiceIcon } from "@/components/shared/service-icon";
import { ProjectCover } from "@/components/shared/project-cover";
import { ArticleCover } from "@/components/shared/article-cover";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import {
  BookMeetButton,
  InlineResumeButton,
} from "@/components/layout/footer-actions";
import { TestimonialsSection } from "@/components/shared/testimonials-section";
import { coreExpertiseAreas } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import {
  getDbInsights,
  getDbProjects,
  getDbSiteConfig,
  getDbTestimonials,
} from "@/lib/server/portfolio-data";
import { formatDisplayDate } from "@/lib/utils";

export default async function HomePage() {
  const [siteConfig, projects, insights, testimonials] = await Promise.all([
    getDbSiteConfig(),
    getDbProjects(),
    getDbInsights(),
    getDbTestimonials(),
  ]);

  const featuredArticle =
    insights.find((article) => article.featured) ?? insights[0] ?? null;
  const latestArticles = featuredArticle
    ? insights
        .filter((article) => article.slug !== featuredArticle.slug)
        .slice(0, 2)
    : [];

  const profileStats = [
    {
      id: "experience",
      value: siteConfig.experiencePlaceholder.displayValue,
      label: "Software Engineering",
      detail: "Nov 2022 – Present · Gateway Group of Companies",
    },
    {
      id: "solutions",
      value: String(projects.length).padStart(2, "0"),
      label: "Featured Case Studies",
      detail: "Marketplace, social, healthcare, Q&A, finance & AI",
    },
    {
      id: "cloud",
      value: "03",
      label: "Cloud Ecosystems",
      detail: "Microsoft Azure, AWS & Google Cloud infrastructure",
    },
    {
      id: "expertise",
      value: String(coreExpertiseAreas.length).padStart(2, "0"),
      label: "Core Disciplines",
      detail: "From frontend architecture & real-time apps to DevOps & AI",
    },
  ];

  return (
    <div className="w-full">
      {/* 1. Refined New-Age Hero + Soft Ribbon */}
      <HeroSection siteConfig={siteConfig} projectCount={projects.length} />

      {/* 2. Quick Stats Strip */}
      <section aria-label="Snapshot" className="border-b border-border bg-card/75">
        <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {profileStats.map((stat) => (
              <div
                key={stat.id}
                className="border-l-2 border-brand-border pl-5"
              >
                <p className="font-editorial text-4xl font-bold leading-none text-foreground sm:text-[42px]">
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

      {/* 3. Selected Work */}
      <section id="work" className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-hand text-3xl font-semibold leading-none text-brand-ink">
                  things I&apos;ve built
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl">
                  Selected work &amp; real-world{" "}
                  <span className="text-brand">case studies.</span>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                  From two-sided AI marketplaces, healthcare, and Q&amp;A platforms
                  to finance tools, AI assistants, and real-time Socket.IO apps.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-brand-border decoration-2 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand-bright"
              >
                Explore all work ({projects.length})
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <ScrollReveal key={project.slug} delay={idx * 0.04}>
                <TiltCard maxTilt={4.5} className="rounded-[24px]">
                  <article className="shadow-soft group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card transition-colors duration-300 hover:border-brand-border">
                    <ProjectCover theme={project.visualTheme} />

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-medium text-brand-ink">
                            {project.category}
                          </span>
                          <span className="text-ink-muted">{project.industry}</span>
                        </div>

                        <h3 className="mt-3 font-editorial text-2xl font-bold leading-tight text-foreground">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-colors after:absolute after:inset-0 group-hover:text-brand-ink"
                          >
                            {project.name}
                          </Link>
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand-ink">
                          Read Case Study
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                        <span className="text-xs font-medium text-ink-muted">
                          {project.statusLabel}
                        </span>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Personal Touch — Human Side & Online Presence */}
      <section id="about" className="border-b border-border bg-surface/55 py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-hand text-3xl font-semibold leading-none text-brand-ink">
                  not just a résumé
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl">
                  A little more about <span className="text-brand">me.</span>
                </h2>
              </div>
              <Link
                href="/about"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-brand-border decoration-2 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand-bright"
              >
                Full story &amp; background
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <PersonalBento siteConfig={siteConfig} />
          </ScrollReveal>
        </div>
      </section>

      {/* 4b. Professional Journey Timeline */}
      <section id="journey" className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="font-hand text-3xl font-semibold leading-none text-brand-ink">
                  the journey so far
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl">
                  4+ years of <span className="text-brand">building &amp; leading.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  From Associate Software Engineer to Senior Software Engineer at
                  Gateway Group of Companies—shipping end-to-end web products,
                  DevOps automation, and collaborative engineering.
                </p>
                <Link
                  href="/about"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-brand-border decoration-2 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand-bright"
                >
                  Read full profile
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-8" delay={0.05}>
              <CareerTimeline />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. Services */}
      <section id="services" className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-hand text-3xl font-semibold leading-none text-brand-ink">
                  how I can help
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl">
                  Full-product craft, <span className="text-brand">zero fluff.</span>
                </h2>
              </div>
              <Link
                href="/expertise"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-brand-border decoration-2 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand-bright"
              >
                All 10 expertise areas
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.04}>
                <TiltCard maxTilt={4} className="rounded-[24px]">
                  <article className="shadow-soft group relative flex h-full flex-col justify-between rounded-[24px] border border-border bg-card p-7 transition-colors duration-300 hover:border-brand-border">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-brand-ink transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                          <ServiceIcon icon={service.icon} className="size-5" />
                        </span>
                        <span className="font-editorial text-2xl font-bold text-ink-muted/40 group-hover:text-brand-bright">
                          {service.index}
                        </span>
                      </div>

                      <p className="mt-6 font-editorial text-2xl font-bold leading-tight text-foreground">
                        <Link
                          href={`/expertise#${service.id}`}
                          className="transition-colors after:absolute after:inset-0 group-hover:text-brand-ink"
                        >
                          {service.title}
                        </Link>
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand-ink">
                        Learn more
                        <ArrowUpRight className="size-4" />
                      </span>
                      <span className="text-xs text-ink-muted">
                        {service.tags[0]} · {service.tags[1]}
                      </span>
                    </div>
                  </article>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Work Flow */}
      <section className="border-b border-border bg-surface/55 py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="font-hand text-3xl font-semibold leading-none text-brand-ink">
                how we&apos;ll work together
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl">
                Pick a track, <span className="text-brand">see the playbook.</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <SolutionShowcase />
          </div>
        </div>
      </section>

      {/* 7. Technical Skills Map */}
      <section className="border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="font-hand text-3xl font-semibold leading-none text-brand-ink">
                the toolbox
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl">
                Technologies I reach for <span className="text-brand">every day.</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                Core tools and platforms I use across full-stack, cloud,
                real-time, and AI projects.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10">
            <TechStackMap />
          </div>
        </div>
      </section>

      {/* 8. Insights */}
      <section
        id="insights"
        className="border-b border-border bg-surface/55 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-hand text-3xl font-semibold leading-none text-brand-ink">
                  writing &amp; field notes
                </p>
                <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] text-foreground sm:text-5xl">
                  Thoughts on building <span className="text-brand">smart software.</span>
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-brand-border decoration-2 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand-bright"
              >
                Read all insights
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
            {featuredArticle ? (
              <ScrollReveal className="lg:col-span-7">
                <article className="shadow-soft group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card transition-all hover:border-brand-border">
                  <ArticleCover
                    variant={featuredArticle.coverVariant}
                    category={featuredArticle.category}
                    readingTime={featuredArticle.readingTime}
                  />
                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                    <div>
                      <p className="text-xs font-medium text-ink-muted">
                        <span className="font-semibold text-brand-ink">Featured</span>{" "}
                        ·{" "}
                        <time dateTime={featuredArticle.publishedAt}>
                          {formatDisplayDate(featuredArticle.publishedAt)}
                        </time>
                      </p>
                      <p className="mt-3 font-editorial text-3xl font-bold leading-[1.12] text-foreground transition-colors group-hover:text-brand-ink">
                        <Link
                          href={`/insights/${featuredArticle.slug}`}
                          className="after:absolute after:inset-0"
                        >
                          {featuredArticle.title}
                        </Link>
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {featuredArticle.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="text-xs font-medium text-ink-secondary">
                        By {featuredArticle.author.name}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-brand-ink">
                        Read article
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ) : null}

            <div className={featuredArticle ? "flex flex-col gap-5 lg:col-span-5" : "flex flex-col gap-5 lg:col-span-12"}>
              {latestArticles.map((article, idx) => (
                <ScrollReveal key={article.slug} delay={0.05 + idx * 0.05}>
                  <article className="shadow-soft group relative block rounded-[22px] border border-border bg-card p-6 transition-all hover:border-brand-border">
                    <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                      <span className="font-semibold text-brand-ink">
                        {article.category}
                      </span>
                      <span>{article.readingTime}</span>
                    </div>
                    <p className="mt-2 font-editorial text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-brand-ink">
                      <Link
                        href={`/insights/${article.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {article.title}
                      </Link>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {article.excerpt}
                    </p>
                  </article>
                </ScrollReveal>
              ))}

              <ScrollReveal delay={0.14}>
                <div className="rounded-[22px] border border-brand-border bg-brand-soft/80 p-6">
                  <p className="font-hand text-2xl font-semibold text-brand-ink">
                    join the mailing list
                  </p>
                  <p className="mt-1 font-editorial text-xl font-bold text-foreground">
                    Practical essays, once in a while.
                  </p>
                  <div className="mt-4">
                    <NewsletterForm source="home" compact />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 8b. Testimonials (rendered only when published in MongoDB) */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 9. Refined Warm Peach-Cream Closing CTA */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="shadow-soft relative overflow-hidden rounded-[32px] border border-brand-border bg-brand-soft px-8 py-14 sm:px-14 sm:py-20">
              <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="font-hand text-3xl font-semibold text-brand-ink">
                    don&apos;t be a stranger —
                  </p>
                  <h2 className="mt-2 font-editorial text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
                    Got an idea to build or a great team to join?
                  </h2>
                  <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-ink-secondary">
                    Drop me a line—whether you&apos;re a startup founder, business
                    owner, recruiter, or fellow builder. I&apos;d genuinely love to
                    hear what you&apos;re working on.
                  </p>
                </div>

                <div className="flex flex-col gap-3.5 lg:col-span-4 lg:items-end">
                  <Link
                    href="/contact"
                    className="btn-brand-shiny inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition-all hover:-translate-y-0.5 lg:w-auto"
                  >
                    <Mail className="size-4" />
                    Let&apos;s Talk
                    <ArrowRight className="size-4" />
                  </Link>
                  {siteConfig.contacts.calendly ? (
                    <BookMeetButton
                      label="Book a 30-min Meet"
                      variant="secondary"
                      className="h-12 w-full bg-card/90 lg:w-auto"
                    />
                  ) : null}
                  <InlineResumeButton
                    label="Request Resume"
                    className="h-12 w-full bg-card/90 lg:w-auto"
                  />
                  <p className="text-center text-xs font-medium text-ink-muted lg:text-right">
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
