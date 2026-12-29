import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Info,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/lib/data/projects";
import { ProjectCover } from "@/components/shared/project-cover";
import { CodeBlock } from "@/components/shared/code-block";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectDetailPage(
  props: PageProps<"/projects/[slug]">,
) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="w-full">
      <section className="border-b border-border py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            All projects
          </Link>

          <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="text-brand">CASE {project.index}</span>
                <span className="text-ink-muted">·</span>
                <span className="uppercase tracking-wider text-ink-muted">
                  {project.category}
                </span>
                <span className="text-ink-muted">·</span>
                <span className="text-ink-muted">{project.industry}</span>
              </div>
              <h1 className="mt-3 font-heading text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {project.links.liveUrl ? (
                <a
                  href={project.links.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  <ExternalLink className="size-3.5" />
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-dashed border-border bg-surface/60 px-4 text-xs text-ink-muted">
                  Live URL editable
                </span>
              )}
              {project.links.repoUrl ? (
                <a
                  href={project.links.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground hover:bg-muted"
                >
                  <GitBranch className="size-3.5" />
                  Repository
                </a>
              ) : (
                <span className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-dashed border-border bg-surface/60 px-4 text-xs text-ink-muted">
                  Repo URL editable
                </span>
              )}
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card">
            <ProjectCover
              theme={project.visualTheme}
              index={project.index}
              className="border-b-0 sm:aspect-[21/9]"
            />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              {/* Contribution Transparency Callout */}
              <div className="rounded-2xl border border-brand-border/80 bg-brand-soft/55 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 size-4 shrink-0 text-brand" />
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
                      Role &amp; Contribution · {project.role}
                    </p>
                    <p className="text-sm leading-relaxed text-foreground">
                      {project.contributionSummary}
                    </p>
                  </div>
                </div>
              </div>

              {/* Problem & Approach */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    01 · Problem Context
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                    02 · Engineering Approach
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {project.approach}
                  </p>
                </div>
              </div>

              {/* Architecture Flow */}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
                  03 · System Architecture
                </p>
                <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-foreground">
                  Component flow across layers
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.architecture.map((node, index) => (
                    <div
                      key={node.id}
                      className="rounded-2xl border border-border bg-surface/65 p-5"
                    >
                      <div className="flex items-center justify-between font-mono text-[10.5px]">
                        <span className="text-brand">
                          NODE {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-ink-muted">{node.layer}</span>
                      </div>
                      <h3 className="mt-2 font-heading text-base font-semibold text-foreground">
                        {node.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenges Solved */}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
                  04 · Key Challenges Solved
                </p>
                <div className="mt-5 space-y-4">
                  {project.challenges.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-border bg-card p-6"
                    >
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                            Challenge
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                            {item.challenge}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-brand">
                            Solution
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

              {/* Implementation Snippet */}
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand">
                  05 · Implementation Excerpt
                </p>
                <div className="mt-4">
                  <CodeBlock
                    filename={project.codeSnippet.filename}
                    language={project.codeSnippet.language}
                    code={project.codeSnippet.code}
                    caption={project.codeSnippet.caption}
                  />
                </div>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Technology Stack
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-border pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Key Highlights
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                        >
                          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-border pt-5">
                    <Link
                      href="/contact"
                      className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Build something similar
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Prev / Next navigation */}
          <div className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brand-border"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                <ArrowLeft className="size-3.5" />
                Previous Case Study
              </span>
              <p className="mt-2 font-heading text-lg font-semibold text-foreground transition-colors group-hover:text-brand">
                {prevProject.name}
              </p>
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-2xl border border-border bg-card p-5 text-right transition-colors hover:border-brand-border"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                Next Case Study
                <ArrowRight className="size-3.5" />
              </span>
              <p className="mt-2 font-heading text-lg font-semibold text-foreground transition-colors group-hover:text-brand">
                {nextProject.name}
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
