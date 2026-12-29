"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Cpu, Database, Globe, Server, ShieldCheck } from "lucide-react";
import { architectureBlueprints } from "@/lib/data/architectures";
import { CodeBlock } from "@/components/shared/code-block";
import { cn } from "@/lib/utils";

const TIER_ICON = {
  edge: Globe,
  compute: Server,
  intelligence: Cpu,
  data: Database,
  ops: ShieldCheck,
} as const;

export function ArchitectureShowcase() {
  const [blueprintId, setBlueprintId] = useState(architectureBlueprints[0].id);
  const blueprint =
    architectureBlueprints.find((item) => item.id === blueprintId) ??
    architectureBlueprints[0];
  const [selectedNodeId, setSelectedNodeId] = useState(blueprint.nodes[0].id);

  const activeNode =
    blueprint.nodes.find((node) => node.id === selectedNodeId) ?? blueprint.nodes[0];

  function handleSelectBlueprint(id: string) {
    setBlueprintId(id);
    const next = architectureBlueprints.find((item) => item.id === id);
    if (next?.nodes[0]) {
      setSelectedNodeId(next.nodes[0].id);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {architectureBlueprints.map((item) => {
          const active = item.id === blueprint.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectBlueprint(item.id)}
              className={cn(
                "cursor-pointer rounded-xl border px-4 py-2.5 text-left transition-all",
                active
                  ? "border-brand-border bg-brand-soft text-foreground shadow-[0_0_0_1px_var(--brand-border)]"
                  : "border-border bg-card text-ink-secondary hover:border-foreground/25 hover:text-foreground",
              )}
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-brand">
                {item.domain}
              </span>
              <span className="mt-0.5 block text-xs font-medium text-foreground">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {blueprint.title}
                </h3>
                <p className="text-xs text-ink-muted">{blueprint.subtitle}</p>
              </div>
              <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] text-ink-muted">
                Click any node
              </span>
            </div>

            {/* Interactive Diagram Canvas */}
            <div className="relative hidden aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-surface/65 sm:block">
              <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" />
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 size-full"
                aria-hidden="true"
              >
                {blueprint.edges.map((edge) => {
                  const from = blueprint.nodes.find((n) => n.id === edge.from);
                  const to = blueprint.nodes.find((n) => n.id === edge.to);
                  if (!from || !to) return null;
                  const highlighted =
                    edge.from === activeNode.id || edge.to === activeNode.id;
                  return (
                    <line
                      key={`${edge.from}-${edge.to}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={highlighted ? "var(--brand)" : "var(--border)"}
                      strokeWidth={highlighted ? 0.8 : 0.55}
                      strokeDasharray={highlighted ? undefined : "1.8 1.5"}
                    />
                  );
                })}
              </svg>

              {blueprint.nodes.map((node) => {
                const Icon = TIER_ICON[node.tier];
                const isActive = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                    }}
                    className={cn(
                      "absolute w-[124px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl border p-2.5 text-left transition-all md:w-[138px]",
                      isActive
                        ? "z-20 border-brand bg-background shadow-[0_10px_25px_-12px_rgba(79,70,229,0.45)] ring-2 ring-brand/25"
                        : "z-10 border-border bg-card/95 hover:border-foreground/30",
                    )}
                  >
                    <div className="flex items-center gap-1.5">
                      <Icon
                        className={cn(
                          "size-3.5 shrink-0",
                          isActive ? "text-brand" : "text-ink-muted",
                        )}
                      />
                      <span className="truncate text-[11px] font-semibold text-foreground">
                        {node.label}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-mono text-[9.5px] text-ink-muted">
                      {node.tech}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Mobile stacked node selector */}
            <div className="grid grid-cols-1 gap-2 sm:hidden">
              {blueprint.nodes.map((node, index) => {
                const Icon = TIER_ICON[node.tier];
                const isActive = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left",
                      isActive
                        ? "border-brand bg-brand-soft"
                        : "border-border bg-surface/60",
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-ink-muted">
                        0{index + 1}
                      </span>
                      <Icon className="size-4 text-brand" />
                      <span className="text-sm font-medium text-foreground">
                        {node.label}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {node.tier}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              {blueprint.summary}
            </p>
          </div>

          <CodeBlock
            filename={blueprint.snippet.filename}
            language={blueprint.snippet.filename === "Dockerfile" ? "dockerfile" : "typescript"}
            code={blueprint.snippet.code}
            caption="Illustrative pattern excerpt matching the selected topology."
          />
        </div>

        <motion.aside
          key={`${blueprint.id}-${activeNode.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="flex flex-col justify-between rounded-2xl border border-border bg-surface/70 p-6 lg:col-span-5"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand">
              Selected Node · {activeNode.tier}
            </p>
            <h4 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-foreground">
              {activeNode.label}
            </h4>
            <p className="mt-1.5 inline-flex rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-ink-secondary">
              {activeNode.tech}
            </p>

            <div className="mt-6 border-t border-border pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Design rationale
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {activeNode.rationale}
              </p>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Engineering considerations
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeNode.considerations.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-4">
            <p className="text-xs text-ink-muted">
              Switch blueprints above or click individual nodes to inspect
              trade-offs across application, data, and deployment layers.
            </p>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
