import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore AI products, custom web platforms, digital storefronts, and real-time software engineered for businesses and growing teams.",
};

export default function ProjectsPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-border bg-paper-glow py-16 sm:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
            Selected Work
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-5xl leading-[1.04] text-foreground sm:text-6xl">
            Products &amp; platforms crafted for{" "}
            <em className="italic text-brand">real-world impact.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-secondary">
            Browse case studies across applied AI, full-stack web products,
            automotive commerce, finance utilities, and live social experiences.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <ProjectsExplorer />
        </div>
      </section>
    </div>
  );
}
