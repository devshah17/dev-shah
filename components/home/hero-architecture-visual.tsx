"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cloud, Cpu, Database, Layers, Server } from "lucide-react";
import { cn } from "@/lib/utils";

const LAYERS = [
  {
    id: "interface",
    index: "01",
    label: "Interface Layer",
    stack: "React · Next.js · TypeScript",
    note: "Accessible component systems, RSC boundaries, caching, and editorial UX.",
    icon: Layers,
  },
  {
    id: "services",
    index: "02",
    label: "Services & APIs",
    stack: "Node.js · Express · REST · GraphQL",
    note: "Typed contracts, Zod validation, RBAC guards, and resilient error envelopes.",
    icon: Server,
  },
  {
    id: "ai",
    index: "03",
    label: "Applied AI",
    stack: "OpenAI API · Gemini API",
    note: "Structured generation, streaming responses, prompt shaping, and fallbacks.",
    icon: Cpu,
  },
  {
    id: "data",
    index: "04",
    label: "Data & Cloud",
    stack: "MongoDB · SQL · Azure · AWS · GCP",
    note: "Relational & document schemas, Docker containers, and CI/CD pipelines.",
    icon: Database,
  },
] as const;

export function HeroArchitectureVisual() {
  const [activeId, setActiveId] = useState<string>("interface");
  const activeLayer = LAYERS.find((layer) => layer.id === activeId) ?? LAYERS[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card/90 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.18)] backdrop-blur-xs dark:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.65)]"
    >
      <div className="flex items-center justify-between border-b border-border bg-surface/60 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
          <span className="size-2 rounded-full bg-brand" />
          <span>system.topology</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-ink-muted">
          <Cloud className="size-3 text-brand" />
          interactive
        </span>
      </div>

      <div className="relative p-4 sm:p-5">
        <div className="pointer-events-none absolute inset-0 bg-arch-dots opacity-40" />

        <div className="relative space-y-2.5">
          {LAYERS.map((layer, idx) => {
            const Icon = layer.icon;
            const isActive = layer.id === activeId;
            return (
              <div key={layer.id} className="relative">
                {idx > 0 ? (
                  <div
                    aria-hidden="true"
                    className="mx-auto -mt-1.5 mb-1 h-2.5 w-px bg-border"
                  />
                ) : null}
                <button
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  onMouseEnter={() => setActiveId(layer.id)}
                  className={cn(
                    "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all",
                    isActive
                      ? "border-brand-border bg-brand-soft/80 shadow-[0_0_0_1px_var(--brand-border)]"
                      : "border-border bg-background/90 hover:border-foreground/20 hover:bg-surface/80",
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isActive
                          ? "border-brand-border bg-background text-brand"
                          : "border-border bg-surface text-ink-muted group-hover:text-foreground",
                      )}
                    >
                      <Icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-ink-muted">
                          {layer.index}
                        </span>
                        <span className="truncate font-heading text-sm font-medium text-foreground">
                          {layer.label}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-ink-muted">
                        {layer.stack}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "size-2 shrink-0 rounded-full transition-colors",
                      isActive ? "bg-brand" : "bg-border",
                    )}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="relative mt-4 rounded-xl border border-border bg-surface/75 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand">
              Layer {activeLayer.index} focus
            </span>
            <span className="font-mono text-[10px] text-ink-muted">
              end-to-end ownership
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
            {activeLayer.note}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
