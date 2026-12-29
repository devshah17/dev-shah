import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { getDbProjects } from "@/lib/server/portfolio-data";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore AI products, custom web platforms, digital storefronts, and real-time software engineered for businesses and growing teams.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getDbProjects();
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border bg-paper-glow py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <p className="font-hand text-3xl font-semibold text-brand-ink">
            selected work
          </p>
          <h1 className="mt-2 max-w-3xl font-editorial text-5xl font-bold leading-[1.02] text-foreground sm:text-6xl">
            Products &amp; platforms crafted for{" "}
            <span className="text-brand">real-world impact.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-secondary">
            Browse case studies across applied AI, full-stack web products,
            healthcare, finance utilities, Q&amp;A platforms, and live social experiences.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>
    </div>
  );
}
