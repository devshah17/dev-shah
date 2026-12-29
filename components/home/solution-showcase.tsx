"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cloud, Compass, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const TRACKS = [
  {
    id: "product",
    eyebrow: "Product Builds",
    title: "From Idea to Launched Web Platform",
    summary:
      "For founders and businesses building a full web app, PWA marketplace, or customer platform without juggling disconnected freelancers.",
    icon: Compass,
    phases: [
      { step: "01", label: "Listen & Scope", detail: "Align on goals, users, timeline, and what matters most in v1." },
      { step: "02", label: "Plan the Stack", detail: "UI flow, API contracts, database design, and integrations." },
      { step: "03", label: "Build in Slices", detail: "Working progress shipped early so you can test and steer." },
      { step: "04", label: "Launch & Support", detail: "Smooth cloud rollout, final polish, and clean handover." },
    ],
    outcomes: [
      "One accountable builder across frontend, backend & cloud",
      "Fast, mobile-ready screens tailored to real customers",
      "Maintainable code your future team can grow easily",
    ],
    ctaLabel: "Pitch Me Your Idea",
  },
  {
    id: "ai",
    eyebrow: "AI & Real-Time",
    title: "Smart Workflows & Live Experiences",
    summary:
      "Practical OpenAI & Gemini integrations, Stripe payments, Google Cloud Maps, and real-time Socket.IO features built for real users.",
    icon: Sparkles,
    phases: [
      { step: "01", label: "Find the Win", detail: "Spot workflows where AI or live updates save real effort." },
      { step: "02", label: "Shape the UX", detail: "Calm chat, planning, or live views people trust immediately." },
      { step: "03", label: "Wire Guardrails", detail: "Clean validation, fast reconnects, and sensible fallbacks." },
      { step: "04", label: "Tune & Scale", detail: "Watch latency, reliability, and API cost as usage climbs." },
    ],
    outcomes: [
      "Features that hold up cleanly past the demo stage",
      "Reliable payments, live notifications & location updates",
      "Predictable costs and honest fallback handling",
    ],
    ctaLabel: "Talk AI & Real-Time",
  },
  {
    id: "cloud",
    eyebrow: "Cloud & Delivery",
    title: "Shipping Calmly Without Breakage",
    summary:
      "Dockerized builds, Kubernetes readiness, and automated CI/CD across Microsoft Azure, AWS, and Google Cloud.",
    icon: Cloud,
    phases: [
      { step: "01", label: "Audit", detail: "Find release bottlenecks, config risks, and hidden costs." },
      { step: "02", label: "Package Cleanly", detail: "Consistent containers across local, staging & prod." },
      { step: "03", label: "Automate CI/CD", detail: "Repeatable Jenkins or Azure DevOps pipelines." },
      { step: "04", label: "Grow Steadily", detail: "Backups, safe rollbacks, and clearer visibility." },
    ],
    outcomes: [
      "Faster, less stressful weekly product releases",
      "Right-sized cloud footprint matched to real traffic",
      "Repeatable setup any engineer can understand",
    ],
    ctaLabel: "Ask About Cloud Setup",
  },
] as const;

export function SolutionShowcase() {
  const [activeId, setActiveId] = useState<string>(TRACKS[0].id);
  const active = TRACKS.find((track) => track.id === activeId) ?? TRACKS[0];

  return (
    <div className="space-y-7">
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
                "inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-5 py-2 text-sm font-bold transition-all",
                isActive
                  ? "border-foreground bg-brand text-brand-foreground shadow-[3px_3px_0_0_var(--foreground)] dark:border-[#F6F2EA]"
                  : "border-border bg-card text-ink-secondary hover:border-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-4" strokeWidth={2} />
              <span>{track.eyebrow}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 gap-8 rounded-[28px] border border-border bg-card p-7 sm:p-10 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="font-hand text-2xl font-semibold text-brand-ink">
              {active.eyebrow.toLowerCase()}
            </p>
            <h3 className="mt-1 font-editorial text-3xl font-bold leading-[1.08] text-foreground sm:text-4xl">
              {active.title}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.7] text-ink-secondary">
              {active.summary}
            </p>

            <ul className="mt-6 space-y-3 border-t border-border pt-6">
              {active.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm font-medium text-ink-secondary"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-ink" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-foreground bg-brand px-6 text-sm font-bold text-brand-foreground shadow-[3px_3px_0_0_var(--foreground)] transition-all hover:-translate-y-0.5 dark:border-[#F6F2EA]"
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
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface/65 p-6"
            >
              <span className="font-editorial text-3xl font-bold text-brand">
                {phase.step}
              </span>
              <div className="mt-6">
                <h4 className="text-base font-bold text-foreground">
                  {phase.label}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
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
