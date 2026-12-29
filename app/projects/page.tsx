import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore full-stack platforms, AI workflows, commerce systems, and real-time engineering case studies filtered by category and technology.",
};

export default function ProjectsPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-60"
        />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand">
            Selected Work
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
            Projects &amp; case studies.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Filter by engineering domain or technology stack. Contribution
            summaries and external demo/repo URLs are structured transparently in{" "}
            <code className="font-mono text-xs">lib/data/projects.ts</code> so
            only verified claims go live.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <ProjectsExplorer />
        </div>
      </section>
    </div>
  );
}
