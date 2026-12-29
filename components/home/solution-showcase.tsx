"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cloud, Compass, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const TRACKS = [
  {
    id: "product",
    eyebrow: "Product Delivery",
    title: "From Idea to Launched Web Platform",
    summary:
      "Ideal for founders and companies building a customer-facing application, marketplace, or internal business platform without juggling disconnected freelancers.",
    icon: Compass,
    phases: [
      {
        step: "01",
        label: "Discovery & Scope",
        detail: "Clarify users, revenue workflows, priorities, and delivery milestones.",
      },
      {
        step: "02",
        label: "Design & Foundation",
        detail: "Responsive interface design, secure database structure, and API planning.",
      },
      {
        step: "03",
        label: "Build & Review",
        detail: "Ship working features incrementally so stakeholders test early and often.",
      },
      {
        step: "04",
        label: "Launch & Handover",
        detail: "Reliable cloud deployment, final polish, and clear team documentation.",
      },
    ],
    outcomes: [
      "One accountable partner from strategy through live launch",
      "Clean, responsive experience tailored to clients and mobile users",
      "Maintainable codebase your future team can confidently grow",
    ],
    ctaLabel: "Discuss a Product Build",
  },
  {
    id: "ai",
    eyebrow: "AI & Automation",
    title: "Practical AI Woven Into Daily Operations",
    summary:
      "Turn repetitive tasks into streamlined software using OpenAI and Gemini—designed for accuracy, cost control, and effortless customer experience.",
    icon: Sparkles,
    phases: [
      {
        step: "01",
        label: "Workflow Audit",
        detail: "Identify high-impact opportunities where AI genuinely saves time.",
      },
      {
        step: "02",
        label: "Guided Experience",
        detail: "Design calm chat, planning, or triage interfaces customers understand.",
      },
      {
        step: "03",
        label: "Safety & Validation",
        detail: "Verify AI responses into predictable structures with clear fallbacks.",
      },
      {
        step: "04",
        label: "Rollout & Tuning",
        detail: "Monitor speed, quality, and API cost as real usage grows.",
      },
    ],
    outcomes: [
      "Dependable AI capabilities that work reliably beyond a demo",
      "Clear human control and graceful recovery on slow responses",
      "Direct time savings across planning, support, or lead handling",
    ],
    ctaLabel: "Explore AI Opportunities",
  },
  {
    id: "cloud",
    eyebrow: "Scale & Reliability",
    title: "Cloud Infrastructure & Modernization",
    summary:
      "Bring calm predictability to deployments, scaling, and ongoing product updates across Azure, AWS, and Google Cloud.",
    icon: Cloud,
    phases: [
      {
        step: "01",
        label: "System Review",
        detail: "Pinpoint release bottlenecks, reliability gaps, and hidden costs.",
      },
      {
        step: "02",
        label: "Clean Environments",
        detail: "Separate staging and production safely with consistent packaging.",
      },
      {
        step: "03",
        label: "Automated Delivery",
        detail: "Repeatable CI/CD workflows through Azure DevOps or Jenkins.",
      },
      {
        step: "04",
        label: "Confident Growth",
        detail: "Clear monitoring, backups, and straightforward rollback playbooks.",
      },
    ],
    outcomes: [
      "Fewer deployment surprises and smoother weekly releases",
      "Right-sized cloud footprint matched to actual business demand",
      "Stronger reliability for growing customer bases",
    ],
    ctaLabel: "Request an Architecture Review",
  },
] as const;

export function SolutionShowcase() {
  const [activeId, setActiveId] = useState<string>(TRACKS[0].id);
  const active = TRACKS.find((track) => track.id === activeId) ?? TRACKS[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2.5">
        {TRACKS.map((track) => {
          const Icon = track.icon;
          const isActive = track.id === active.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setActiveId(track.id)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "border-brand bg-brand text-brand-foreground shadow-xs"
                  : "border-border bg-card text-ink-secondary hover:border-brand-border hover:text-foreground",
              )}
            >
              <Icon className="size-4" strokeWidth={1.75} />
              <span>{track.eyebrow}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 gap-8 rounded-[28px] border border-border bg-card p-7 sm:p-10 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
              {active.eyebrow}
            </p>
            <h3 className="mt-3 font-editorial text-3xl leading-[1.12] text-foreground sm:text-4xl">
              {active.title}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.7] text-ink-secondary">
              {active.summary}
            </p>

            <ul className="mt-6 space-y-3 border-t border-border pt-6">
              {active.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-92"
            >
              {active.ctaLabel}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {active.phases.map((phase) => (
            <div
              key={phase.step}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface/65 p-5 sm:p-6"
            >
              <span className="font-editorial text-3xl italic text-brand/75">
                {phase.step}
              </span>
              <div className="mt-6">
                <h4 className="text-base font-semibold text-foreground">
                  {phase.label}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {phase.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
