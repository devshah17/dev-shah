import type { ArchitectureBlueprint } from "@/lib/types/portfolio";

export const architectureBlueprints: ArchitectureBlueprint[] = [
  {
    id: "ai-saas",
    title: "AI Product & Structured Output Pipeline",
    subtitle: "Streaming web app with provider-agnostic LLM orchestration",
    domain: "Applied AI",
    summary:
      "Reference architecture keeping LLM integrations dependable: strict edge validation, swappable model adapters, fallback states, and durable conversation storage.",
    nodes: [
      {
        id: "client",
        label: "Next.js Client",
        tier: "edge",
        tech: "React · App Router · Tailwind",
        rationale:
          "Server-rendered shell loads instantly while small client islands handle streaming tokens and optimistic edits.",
        considerations: [
          "AbortController support for cancelled generations",
          "Strict hydration-safe state for streaming blocks",
          "Keyboard-accessible composer and retry affordances",
        ],
        x: 12,
        y: 50,
      },
      {
        id: "gateway",
        label: "API Boundary",
        tier: "compute",
        tech: "Route Handlers · Zod",
        rationale:
          "Single validation boundary normalizing requests, enforcing rate limits, and isolating secrets from client bundles.",
        considerations: [
          "Input length bounds to prevent token runaway",
          "Typed error envelopes for predictable UI fallbacks",
          "Structured correlation IDs for request tracing",
        ],
        x: 37,
        y: 50,
      },
      {
        id: "llm",
        label: "Model Orchestrator",
        tier: "intelligence",
        tech: "Claude · OpenAI · Gemini · etc.",
        rationale:
          "Provider-agnostic adapter layer shaping context windows and validating structured JSON outputs before return.",
        considerations: [
          "Schema repair pass on malformed responses",
          "Context trimming to control cost and latency",
          "Timeout and degraded-mode fallback path",
        ],
        x: 64,
        y: 26,
      },
      {
        id: "store",
        label: "Primary Store",
        tier: "data",
        tech: "MongoDB / Cosmos DB",
        rationale:
          "Flexible document persistence for threads, generated plans, and versioned prompt metadata.",
        considerations: [
          "Compound indexes on userId + updatedAt",
          "Clean separation of raw prompts vs validated payloads",
          "Pagination cursors for long session histories",
        ],
        x: 64,
        y: 74,
      },
      {
        id: "telemetry",
        label: "Ops & Delivery",
        tier: "ops",
        tech: "Docker · CI/CD · Logs",
        rationale:
          "Automated build gates and environment promotion with clear visibility into latency and external API failures.",
        considerations: [
          "Zero API keys committed or leaked to client",
          "Latency tracking per model provider",
          "Immutable build artifacts for safe rollback",
        ],
        x: 88,
        y: 50,
      },
    ],
    edges: [
      { from: "client", to: "gateway", label: "HTTPS / Stream" },
      { from: "gateway", to: "llm", label: "Validated Prompt" },
      { from: "gateway", to: "store", label: "Persist" },
      { from: "llm", to: "telemetry", label: "Metrics" },
      { from: "store", to: "telemetry", label: "Health" },
    ],
    snippet: {
      filename: "lib/ai/orchestrator.ts",
      code: `export async function generateStructured<T>(
  prompt: string,
  schema: { parse: (v: unknown) => T },
): Promise<T> {
  const raw = await callConfiguredModel(prompt);
  return schema.parse(JSON.parse(raw));
}`,
    },
  },
  {
    id: "marketplace",
    title: "Multi-Role Platform & API Topology",
    subtitle: "Full-stack platform combining REST/GraphQL APIs and hybrid storage",
    domain: "SaaS & Marketplaces",
    summary:
      "Clear domain separation across buyer portals, vendor workflows, and admin moderation—enforcing permissions and status transitions on the server.",
    nodes: [
      {
        id: "web",
        label: "Web Portals",
        tier: "edge",
        tech: "Next.js · Redux Toolkit",
        rationale:
          "Distinct route groups for public storefront, authenticated customer dashboards, and internal admin operations.",
        considerations: [
          "Role-specific layouts minimize bundle bleed",
          "Deterministic filter state reflected in URL params",
          "Optimistic state rollback on failed mutations",
        ],
        x: 12,
        y: 50,
      },
      {
        id: "api",
        label: "Domain API",
        tier: "compute",
        tech: "Node.js · Express / GraphQL",
        rationale:
          "Thin HTTP controllers delegating into typed service modules covering catalog, leads, and lifecycle rules.",
        considerations: [
          "Server-enforced RBAC checks on every mutation",
          "Allowlisted sort and filter parameters",
          "Idempotency keys for critical submissions",
        ],
        x: 38,
        y: 50,
      },
      {
        id: "sql",
        label: "Transactional DB",
        tier: "data",
        tech: "PostgreSQL / MySQL",
        rationale:
          "Relational integrity for inventory, pricing, roles, and structured reporting queries.",
        considerations: [
          "Normalized joins for multi-facet filters",
          "Explicit foreign key and status constraints",
          "Migration discipline across environments",
        ],
        x: 65,
        y: 26,
      },
      {
        id: "doc",
        label: "Content & Leads",
        tier: "data",
        tech: "MongoDB",
        rationale:
          "Document store for dynamic case studies, flexible CMS blocks, and nested enquiry notes.",
        considerations: [
          "Slug uniqueness indexes for public routes",
          "Soft-archival support for historical leads",
          "Clean DTO mapping before API responses",
        ],
        x: 65,
        y: 74,
      },
      {
        id: "cloud",
        label: "Cloud Platform",
        tier: "ops",
        tech: "Azure / AWS / GCP",
        rationale:
          "Managed runtime, object storage for assets, and repeatable deployment workflows.",
        considerations: [
          "Secret vaulting per environment",
          "Scheduled backups and restore drills",
          "CDN caching for static public pages",
        ],
        x: 88,
        y: 50,
      },
    ],
    edges: [
      { from: "web", to: "api", label: "Typed API" },
      { from: "api", to: "sql", label: "Orders / Roles" },
      { from: "api", to: "doc", label: "CMS / Leads" },
      { from: "sql", to: "cloud", label: "Managed" },
      { from: "doc", to: "cloud", label: "Managed" },
    ],
    snippet: {
      filename: "lib/auth/guard.ts",
      code: `export function assertRole(
  userRole: "admin" | "provider" | "buyer",
  allowed: ReadonlyArray<"admin" | "provider" | "buyer">,
) {
  if (!allowed.includes(userRole)) {
    throw new Error("FORBIDDEN_ROLE");
  }
}`,
    },
  },
  {
    id: "cloud-cicd",
    title: "Containerized CI/CD Cloud Delivery",
    subtitle: "Reproducible release workflow across Docker, Jenkins & Azure DevOps",
    domain: "Cloud & DevOps",
    summary:
      "Boring, repeatable release automation from pull request validation through staged cloud deployment with clear rollback paths.",
    nodes: [
      {
        id: "repo",
        label: "Git & PR Gates",
        tier: "edge",
        tech: "Typecheck · Lint · Review",
        rationale:
          "Catch schema mismatches, lint issues, and regressions automatically before code merges into the main branch.",
        considerations: [
          "Fast parallel validation steps",
          "Branch protection rules for production",
          "Clear PR checklists for env or DB changes",
        ],
        x: 12,
        y: 50,
      },
      {
        id: "build",
        label: "Pipeline Runner",
        tier: "compute",
        tech: "Azure DevOps · Jenkins",
        rationale:
          "Deterministic CI jobs compiling the app and building tagged container images with zero manual laptop steps.",
        considerations: [
          "Immutable image tags tied to commit SHA",
          "Cached dependency layers for quick rebuilds",
          "Security audit step on release branches",
        ],
        x: 38,
        y: 50,
      },
      {
        id: "docker",
        label: "Container Image",
        tier: "intelligence",
        tech: "Docker Multi-Stage",
        rationale:
          "Minimal runtime artifact guaranteeing identical execution behavior across local, staging, and production.",
        considerations: [
          "Non-root container user execution",
          "Tiny runtime layer excluding dev dependencies",
          "Healthcheck endpoint built into container",
        ],
        x: 64,
        y: 26,
      },
      {
        id: "env",
        label: "Staging Verify",
        tier: "data",
        tech: "Isolated Secrets · Smoke Test",
        rationale:
          "Pre-production mirror validating migrations, auth redirects, and critical user flows before promotion.",
        considerations: [
          "Runtime-injected secrets only",
          "Synthetic check on core API endpoints",
          "Clear promotion approval gate",
        ],
        x: 64,
        y: 74,
      },
      {
        id: "prod",
        label: "Cloud Runtime",
        tier: "ops",
        tech: "Azure · AWS · Google Cloud",
        rationale:
          "Production deployment supporting instant rollback to the prior immutable tag whenever anomalies appear.",
        considerations: [
          "Structured request & error logging",
          "Automated uptime checks",
          "Documented rollback & incident playbook",
        ],
        x: 88,
        y: 50,
      },
    ],
    edges: [
      { from: "repo", to: "build", label: "Merge" },
      { from: "build", to: "docker", label: "Build Image" },
      { from: "build", to: "env", label: "Deploy Stage" },
      { from: "docker", to: "prod", label: "Promote" },
      { from: "env", to: "prod", label: "Verified" },
    ],
    snippet: {
      filename: "Dockerfile",
      code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
CMD ["node", "server.js"]`,
    },
  },
];
