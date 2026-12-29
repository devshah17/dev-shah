import type { InsightArticle, InsightCategory } from "@/lib/types/portfolio";

export const insightCategories: InsightCategory[] = [
  "JavaScript & TypeScript",
  "React & Next.js",
  "Node.js & Backend Engineering",
  "System Design",
  "Cloud & DevOps",
  "AI Engineering",
  "Software Architecture",
  "Engineering Experiences",
];

/**
 * Starter editorial articles demonstrating the Insights publishing format.
 * Replace or manage dynamically via the Phase 2 Blog CMS (/admin/blogs).
 */
export const insights: InsightArticle[] = [
  {
    slug: "architecting-nextjs-app-router-for-scale",
    title: "Designing Clean Server and Client Boundaries in the Next.js App Router",
    subtitle:
      "A practical mental model for keeping bundles lean, caching intentional, and interactive UI crisp without fighting the framework.",
    excerpt:
      "How to decide where 'use client' belongs, structure typed data loaders, and combine static shells with focused streaming boundaries.",
    category: "React & Next.js",
    tags: ["Next.js", "React", "TypeScript", "Architecture"],
    publishedAt: "2026-12-12",
    readingTime: "7 min read",
    featured: true,
    status: "published",
    coverVariant: "indigo-grid",
    author: {
      name: "Dev Shah",
      role: "Software Engineer · Technology Consultant",
    },
    seo: {
      title: "Server and Client Boundaries in Next.js App Router",
      description:
        "Practical patterns for React Server Components, caching, and bundle discipline in Next.js App Router applications.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Teams adopting the App Router often treat 'use client' as a quick escape hatch when a hook error appears. Placed too high in the tree, it silently pulls data-formatting utilities, icons, and entire layout branches into the browser bundle.",
      },
      {
        type: "heading",
        id: "push-interactivity-to-the-leaves",
        text: "Push interactivity to the leaves",
      },
      {
        type: "paragraph",
        text: "Start every route as a Server Component. Keep layouts, editorial copy, SEO metadata, and data fetching on the server. Extract only the interactive control—a filter bar, theme toggle, modal trigger, or command palette—into a focused Client Component.",
      },
      {
        type: "callout",
        title: "Rule of thumb",
        text: "If a component only renders props and links, it belongs on the server. Pass serialized props down and keep state local to the smallest interactive wrapper.",
      },
      {
        type: "heading",
        id: "design-explicit-data-contracts",
        text: "Keep data access behind domain modules",
      },
      {
        type: "list",
        items: [
          "Return plain serializable objects from data loaders rather than raw ORM documents.",
          "Co-locate Zod schemas with API route handlers so client forms and server validation share one contract.",
          "Wrap genuinely request-specific data in focused Suspense boundaries so static shells paint immediately.",
        ],
      },
      {
        type: "code",
        filename: "lib/data/get-project.ts",
        language: "typescript",
        code: `import { cache } from "react";
import { projects } from "@/lib/data/projects";

export const getProject = cache(async (slug: string) => {
  return projects.find((project) => project.slug === slug) ?? null;
});`,
      },
      {
        type: "heading",
        id: "closing-note",
        text: "Clarity compounds across releases",
      },
      {
        type: "paragraph",
        text: "Good App Router architecture is rarely flashy. By keeping data boundaries typed, interactive islands small, and caching explicit, pages stay fast and new engineers can trace where code executes in seconds.",
      },
    ],
  },
  {
    slug: "structured-outputs-for-production-ai-features",
    title: "Making LLM Integrations Reliable with Structured Output Contracts",
    subtitle:
      "Why product interfaces should validate AI responses at the boundary rather than trusting raw prose.",
    excerpt:
      "Patterns for pairing OpenAI and Gemini APIs with runtime schemas, graceful fallbacks, and latency-aware UX.",
    category: "AI Engineering",
    tags: ["AI Engineering", "OpenAI API", "Gemini API", "Zod"],
    publishedAt: "2026-11-28",
    readingTime: "6 min read",
    featured: false,
    status: "published",
    coverVariant: "charcoal-node",
    author: {
      name: "Dev Shah",
      role: "Software Engineer · Technology Consultant",
    },
    seo: {
      title: "Structured Outputs for Reliable AI Features",
      description:
        "How runtime schema validation and clean fallback UX turn generative AI demos into dependable product features.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "A prompt that works in a notebook is only half the engineering job. Once real users enter messy text, rate limits trigger, or a model omits an optional key, fragile string parsing turns straight into broken screens.",
      },
      {
        type: "heading",
        id: "treat-llms-as-untrusted-io",
        text: "Treat model output like any external API",
      },
      {
        type: "paragraph",
        text: "Every external HTTP payload deserves runtime validation, and LLM output is no exception. Define an explicit Zod schema representing the UI state you actually know how to render, validate immediately on the server, and log schema mismatches separately from transport failures.",
      },
      {
        type: "code",
        filename: "lib/validate-ai-response.ts",
        language: "typescript",
        code: `import { z } from "zod";

const ActionSummarySchema = z.object({
  headline: z.string().min(4).max(120),
  steps: z.array(z.string().min(2)).min(1).max(6),
  confidence: z.enum(["high", "medium", "low"]),
});

export function parseSummary(raw: unknown) {
  return ActionSummarySchema.safeParse(raw);
}`,
      },
      {
        type: "heading",
        id: "design-honest-fallback-states",
        text: "Design honest fallback states",
      },
      {
        type: "list",
        items: [
          "Show progressive stages while waiting rather than a blank frozen button.",
          "Offer one-click retry with preserved user input if an API times out.",
          "Always keep critical user edits reversible and separate from generated drafts.",
        ],
      },
    ],
  },
  {
    slug: "choosing-sql-vs-mongodb-for-product-teams",
    title: "Choosing Between PostgreSQL, MySQL, MongoDB, and Cosmos DB",
    subtitle:
      "Match database semantics to actual access patterns rather than hype or habit.",
    excerpt:
      "A concise trade-off guide covering relational integrity, document flexibility, and operational overhead when scoping new platforms.",
    category: "System Design",
    tags: ["MongoDB", "PostgreSQL", "MySQL", "Cosmos DB"],
    publishedAt: "2026-11-06",
    readingTime: "8 min read",
    featured: false,
    status: "published",
    coverVariant: "slate-flow",
    author: {
      name: "Dev Shah",
      role: "Software Engineer · Technology Consultant",
    },
    seo: {
      title: "SQL vs MongoDB vs Cosmos DB: Practical Trade-offs",
      description:
        "How to evaluate relational and document databases based on consistency needs, query shapes, and team workflow.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Database debates often collapse into slogans. In consulting engagements, the right answer usually falls out quickly once you map the real queries, transactional boundaries, and how frequently the data shape changes.",
      },
      {
        type: "heading",
        id: "when-relational-wins",
        text: "When relational databases shine",
      },
      {
        type: "paragraph",
        text: "Financial ledgers, vehicle inventories with complex multi-facet filters, and strongly normalized reporting platforms benefit enormously from PostgreSQL or MySQL foreign keys, constraints, and predictable joins.",
      },
      {
        type: "heading",
        id: "when-document-stores-fit",
        text: "When document databases are the right fit",
      },
      {
        type: "paragraph",
        text: "CMS content blocks, evolving product configurations, AI session transcripts, and self-contained aggregate documents fit naturally inside MongoDB or Cosmos DB—especially when reads fetch an entire entity by slug or ID.",
      },
      {
        type: "callout",
        title: "Architecture check",
        text: "Before finalizing a schema, write down the top five queries your app will execute on every page load. Optimize modeling and indexes for those reads first.",
      },
    ],
  },
  {
    slug: "pragmatic-cicd-for-small-engineering-teams",
    title: "Pragmatic CI/CD Pipelines That Teams Actually Maintain",
    subtitle:
      "Fast feedback, reproducible Docker builds, and clean promotion stages without over-engineering infrastructure.",
    excerpt:
      "A blueprint for pairing Docker with Azure DevOps or Jenkins so deployments stay boring, auditable, and easy to roll back.",
    category: "Cloud & DevOps",
    tags: ["Docker", "CI/CD", "Azure DevOps", "Jenkins"],
    publishedAt: "2026-10-19",
    readingTime: "5 min read",
    featured: false,
    status: "published",
    coverVariant: "mono-layers",
    author: {
      name: "Dev Shah",
      role: "Software Engineer · Technology Consultant",
    },
    seo: {
      title: "Pragmatic CI/CD Pipelines for Product Teams",
      description:
        "How to structure Docker builds, automated quality gates, and environment promotion cleanly.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "The best deployment pipeline is the one your team trusts on a Friday afternoon—and understands completely when something fails at 9 AM. Complexity for its own sake slows down shipping.",
      },
      {
        type: "heading",
        id: "four-essential-gates",
        text: "Start with four essential gates",
      },
      {
        type: "list",
        items: [
          "Type checking and lint validation on every pull request.",
          "Deterministic production build inside a pinned Docker image or runtime.",
          "Isolated environment variables injected per stage, never baked into images.",
          "A documented, repeatable rollback path pointing at the prior immutable artifact.",
        ],
      },
      {
        type: "paragraph",
        text: "Once those four steps are rock solid across Azure DevOps, Jenkins, or managed cloud pipelines, you can layer canary checks, smoke tests, and telemetry alerts as traffic genuinely demands them.",
      },
    ],
  },
  {
    slug: "designing-apis-that-survive-product-pivots",
    title: "Designing Node.js API Contracts That Survive Product Pivots",
    subtitle:
      "Explicit envelopes, validation layers, and backward-compatible evolution across REST and GraphQL.",
    excerpt:
      "How disciplined boundaries inside Express and Node.js services prevent small feature changes from rippling unpredictably.",
    category: "Node.js & Backend Engineering",
    tags: ["Node.js", "Express.js", "REST APIs", "GraphQL"],
    publishedAt: "2026-10-02",
    readingTime: "6 min read",
    featured: false,
    status: "published",
    coverVariant: "indigo-grid",
    author: {
      name: "Dev Shah",
      role: "Software Engineer · Technology Consultant",
    },
    seo: {
      title: "Designing Resilient Node.js API Contracts",
      description:
        "Practical patterns for validation, error envelopes, and clean domain layering in Node.js backends.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Early-stage products change shape constantly. Putting business logic straight inside route handlers makes every tweak risky because HTTP parsing, validation, and database queries become tangled together.",
      },
      {
        type: "heading",
        id: "separate-transport-from-domain",
        text: "Separate HTTP transport from domain services",
      },
      {
        type: "paragraph",
        text: "Let route handlers parse parameters, verify authentication, validate input schemas, and map errors to HTTP codes. Keep actual business rules inside plain TypeScript service functions that are easy to test and reuse across REST, GraphQL, or background jobs.",
      },
      {
        type: "code",
        filename: "lib/api-envelope.ts",
        language: "typescript",
        code: `export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: string; message: string; fields?: Record<string, string> } };`,
      },
    ],
  },
  {
    slug: "software-architecture-notes-for-founders",
    title: "Five Architecture Questions Worth Answering Before Writing v1",
    subtitle:
      "A checklist for founders and technical leads turning product concepts into durable software roadmaps.",
    excerpt:
      "Reduce expensive rework by clarifying domain invariants, integration boundaries, security posture, and handover goals up front.",
    category: "Software Architecture",
    tags: ["Software Architecture", "Consulting", "System Design"],
    publishedAt: "2026-09-14",
    readingTime: "5 min read",
    featured: false,
    status: "published",
    coverVariant: "slate-flow",
    author: {
      name: "Dev Shah",
      role: "Software Engineer · Technology Consultant",
    },
    seo: {
      title: "Five Architecture Questions Before Building v1",
      description:
        "A pragmatic discovery checklist for founders and engineering leaders planning new web platforms.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Jumping directly into code feels productive in week one, but unexamined assumptions about user roles, data ownership, or external APIs almost always resurface as expensive rewrites later.",
      },
      {
        type: "list",
        items: [
          "What is the single core workflow that must be rock-solid on day one?",
          "Who can see, edit, and delete each record—and do multiple tenant roles exist?",
          "Which third-party dependencies (payments, AI, email, storage) can fail or throttle?",
          "Where will the application run, and how will secrets and backups be managed?",
          "Who will maintain this codebase six months after launch?",
        ],
      },
      {
        type: "callout",
        title: "Consulting takeaway",
        text: "Answering those five questions on two clean pages saves weeks of speculative complexity during implementation.",
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insights.find((article) => article.slug === slug);
}

export function getRelatedInsights(
  currentSlug: string,
  category: InsightCategory,
  limit = 2,
): InsightArticle[] {
  const sameCategory = insights.filter(
    (item) => item.slug !== currentSlug && item.category === category,
  );
  const others = insights.filter(
    (item) => item.slug !== currentSlug && item.category !== category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
