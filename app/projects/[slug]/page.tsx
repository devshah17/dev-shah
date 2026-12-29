import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe,
} from "lucide-react";
import {
  getDbProjectBySlug,
  getDbProjects,
} from "@/lib/server/portfolio-data";
import { ProjectCover } from "@/components/shared/project-cover";

export async function generateStaticParams() {
  const projects = await getDbProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getDbProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default function ProjectDetailPage(
  props: PageProps<"/projects/[slug]">,
) {
  return (
    <div className="w-full">
      <Suspense fallback={<ProjectDetailSkeleton />}>
        <ProjectDetailContent params={props.params} />
      </Suspense>
    </div>
  );
}

function ProjectDetailSkeleton() {
  return (
    <section className="border-b border-border bg-paper-glow py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          All Selected Work
        </Link>
        <div className="mt-7 max-w-2xl animate-pulse space-y-4">
          <div className="h-4 w-40 rounded-full bg-surface" />
          <div className="h-14 w-3/4 rounded-2xl bg-surface" />
          <div className="h-6 w-full rounded-xl bg-surface" />
        </div>
        <div className="mt-10 aspect-[16/9] animate-pulse rounded-[28px] border border-border bg-surface sm:aspect-[21/9]" />
      </div>
    </section>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: PageProps<"/projects/[slug]">["params"];
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getDbProjectBySlug(slug),
    getDbProjects(),
  ]);
  if (!project) {
    notFound();
  }

  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <>
      <section className="border-b border-border bg-paper-glow py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            All Selected Work
          </Link>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className="text-brand">{project.category}</span>
                <span className="text-ink-muted">·</span>
                <span className="text-ink-muted">{project.industry}</span>
              </div>
              <h1 className="mt-3 font-editorial text-5xl leading-[1.04] text-foreground sm:text-6xl">
                {project.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {project.links.liveUrl ? (
                <a
                  href={project.links.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-brand-foreground hover:opacity-92"
                >
                  <ExternalLink className="size-4" />
                  Visit Live Site
                </a>
              ) : null}
              {project.links.repoUrl ? (
                <a
                  href={project.links.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground hover:bg-surface"
                >
                  <Globe className="size-4" />
                  View Source
                </a>
              ) : null}
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-92"
              >
                Discuss a Similar Build
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_24px_50px_-32px_rgba(20,20,19,0.2)]">
            <ProjectCover
              theme={project.visualTheme}
              className="border-b-0 sm:aspect-[21/9]"
            />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              <div className="rounded-[24px] border border-brand-border/80 bg-brand-soft/60 p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  My Role · {project.role}
                </p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-foreground">
                  {project.contributionSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-[24px] border border-border bg-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    The Challenge
                  </p>
                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-[24px] border border-border bg-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    The Approach
                  </p>
                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  How It&apos;s Built
                </p>
                <h2 className="mt-2 font-editorial text-3xl text-foreground sm:text-4xl">
                  Solution architecture at a glance
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.architecture.map((node, index) => (
                    <div
                      key={node.id}
                      className="rounded-2xl border border-border bg-surface/65 p-6"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-editorial text-xl italic text-brass">
                          0{index + 1}
                        </span>
                        <span className="rounded-full bg-card px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                          {node.layer}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-foreground">
                        {node.label}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  Problems Solved
                </p>
                <div className="mt-5 space-y-5">
                  {project.challenges.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[24px] border border-border bg-card p-7"
                    >
                      <h3 className="font-editorial text-2xl text-foreground">
                        {item.title}
                      </h3>
                      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            Obstacle
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                            {item.challenge}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                            Resolution
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                            {item.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6 rounded-[24px] border border-border bg-card p-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Technologies Used
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Key Highlights
                  </p>
                  <ul className="mt-4 space-y-3">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border pt-6">
                  <Link
                    href="/contact"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-92"
                  >
                    Ask About This Project
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-5 border-t border-border pt-10 sm:grid-cols-2">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-[22px] border border-border bg-card p-6 transition-colors hover:border-brand-border"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <ArrowLeft className="size-3.5" />
                Previous Case Study
              </span>
              <p className="mt-2 font-editorial text-2xl text-foreground transition-colors group-hover:text-brand">
                {prevProject.name}
              </p>
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-[22px] border border-border bg-card p-6 text-right transition-colors hover:border-brand-border"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                Next Case Study
                <ArrowRight className="size-3.5" />
              </span>
              <p className="mt-2 font-editorial text-2xl text-foreground transition-colors group-hover:text-brand">
                {nextProject.name}
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
