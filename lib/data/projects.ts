import type { ProjectItem } from "@/lib/types/portfolio";

/**
 * Featured case study blueprints aligned to your stated experience areas.
 * Update role, contributionSummary, and links in this file with your verified
 * details before publishing.
 */
export const projects: ProjectItem[] = [
  {
    slug: "ai-trip-planner",
    index: "01",
    name: "AI Trip Planner",
    category: "AI Systems",
    industry: "Travel & Consumer AI",
    summary:
      "Structured itinerary generation platform turning natural-language travel goals into day-by-day plans, budgets, and shareable schedules.",
    visualTheme: "trip-planner",
    statusLabel: "Case Study Blueprint",
    role: "Full Stack Engineer & Architect (editable)",
    contributionSummary:
      "Placeholder summary: replace with your exact responsibilities (UI flow, LLM prompt/schema pipeline, persistence, deployment).",
    isContributionEditable: true,
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Gemini API"],
    highlights: [
      "Natural-language preference intake mapped to typed Zod itinerary schemas",
      "Day-by-day schedule view with editable segments and budget buckets",
      "Deterministic fallback states when external LLM responses time out",
    ],
    problem:
      "Unstructured LLM text makes trip planning hard to edit, compare, or persist. Users need predictable days, timing slots, and cost categories rather than raw markdown walls.",
    approach:
      "Designed a constrained generation pipeline that parses traveler preferences (destination, duration, pace, budget tier), prompts the model for schema-aligned JSON, validates the output server-side, and stores normalized itinerary documents for instant editing.",
    challenges: [
      {
        title: "Unpredictable AI output formatting",
        challenge:
          "Free-form LLM responses occasionally drop required fields or alter date/time labels, breaking downstream UI cards.",
        solution:
          "Enforced strict schema validation with Zod, targeted repair retries, and graceful partial rendering for incomplete slots.",
      },
      {
        title: "Perceived latency during generation",
        challenge:
          "Multi-day itinerary synthesis can take several seconds before the full JSON payload arrives.",
        solution:
          "Added staged progress states reflecting each planning phase and cached reusable destination metadata.",
      },
    ],
    architecture: [
      {
        id: "client",
        label: "Planner UI",
        layer: "Next.js + React",
        detail: "Guided preference form, timeline editor, and optimistic day reordering.",
      },
      {
        id: "api",
        label: "Itinerary API",
        layer: "Route Handlers + Zod",
        detail: "Normalizes user inputs, applies rate limits, and validates AI payloads.",
      },
      {
        id: "ai",
        label: "Planning Engine",
        layer: "Gemini / OpenAI API",
        detail: "Structured prompt templates producing typed day/activity/cost objects.",
      },
      {
        id: "db",
        label: "Trip Store",
        layer: "MongoDB",
        detail: "Stores saved itineraries, preference snapshots, and shareable slugs.",
      },
    ],
    codeSnippet: {
      filename: "lib/itinerary-schema.ts",
      language: "typescript",
      caption: "Strict runtime contract preventing malformed AI output from reaching UI components.",
      code: `import { z } from "zod";

export const ActivitySchema = z.object({
  slot: z.enum(["morning", "afternoon", "evening"]),
  title: z.string().min(2),
  neighborhood: z.string(),
  estimatedMinutes: z.number().int().positive(),
  notes: z.string().max(240),
});

export const ItineraryDaySchema = z.object({
  day: z.number().int().min(1),
  theme: z.string(),
  activities: z.array(ActivitySchema).min(1),
});`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "ai-chatbot",
    index: "02",
    name: "AI Chatbot",
    category: "AI Systems",
    industry: "Conversational Interfaces",
    summary:
      "Multi-session conversational assistant built for responsive streaming replies, persistent context, and clean developer extensibility.",
    visualTheme: "ai-chatbot",
    statusLabel: "Case Study Blueprint",
    role: "Full Stack Engineer (editable)",
    contributionSummary:
      "Placeholder summary: document the exact model providers, memory strategy, and UI features you implemented.",
    isContributionEditable: true,
    techStack: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "OpenAI API"],
    highlights: [
      "Streaming token rendering with clear stop/retry controls",
      "Conversation history persistence grouped by thread and topic",
      "Provider adapter pattern separating chat UI from specific LLM APIs",
    ],
    problem:
      "Basic chat wrappers often feel fragile: long histories blow past token budgets, network hiccups erase messages, and UI components lock directly to a single provider SDK.",
    approach:
      "Separated transport, prompt orchestration, and message rendering behind a thin provider interface. Applied sliding-window context trimming and optimistic message writes so threads remain responsive and durable.",
    challenges: [
      {
        title: "Context window growth",
        challenge:
          "Extended multi-turn sessions degrade latency and increase token cost when every message is re-sent verbatim.",
        solution:
          "Kept system instructions pinned while applying token-aware trimming over older turns.",
      },
      {
        title: "Resilient stream interruption",
        challenge:
          "Users navigating away or encountering API throttling can end up with orphaned loading states.",
        solution:
          "Wired AbortController cancellation, partial output preservation, and one-click retry handlers.",
      },
    ],
    architecture: [
      {
        id: "ui",
        label: "Chat Workspace",
        layer: "React Streaming UI",
        detail: "Thread sidebar, accessible composer, markdown-safe message blocks.",
      },
      {
        id: "svc",
        label: "Orchestrator",
        layer: "Node.js / Express API",
        detail: "Context window shaping, request validation, and streaming SSE transport.",
      },
      {
        id: "provider",
        label: "LLM Adapter",
        layer: "OpenAI / Gemini",
        detail: "Swappable interface normalizing completions, errors, and abort signals.",
      },
      {
        id: "store",
        label: "Thread Storage",
        layer: "MongoDB",
        detail: "Indexed conversations and message documents for fast sidebar hydration.",
      },
    ],
    codeSnippet: {
      filename: "lib/context-window.ts",
      language: "typescript",
      caption: "Bounded turn selector preserving the system prompt and most recent dialogue.",
      code: `export interface ChatTurn {
  role: "system" | "user" | "assistant";
  content: string;
}

export function trimContext(turns: ChatTurn[], maxRecent = 12): ChatTurn[] {
  const system = turns.filter((turn) => turn.role === "system");
  const dialogue = turns.filter((turn) => turn.role !== "system");
  return [...system, ...dialogue.slice(-maxRecent)];
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "ai-service-marketplace",
    index: "03",
    name: "AI Service Marketplace",
    category: "Full Stack Platform",
    industry: "B2B & Service Marketplaces",
    summary:
      "Multi-role marketplace platform combining structured service discovery, AI-assisted matching, and end-to-end request workflows.",
    visualTheme: "marketplace",
    statusLabel: "Case Study Blueprint",
    role: "Full Stack Architect (editable)",
    contributionSummary:
      "Placeholder summary: clarify your ownership across provider onboarding, search/matching logic, APIs, and admin moderation.",
    isContributionEditable: true,
    techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Redux Toolkit", "OpenAI API"],
    highlights: [
      "Role-aware journeys for buyers, service providers, and platform admins",
      "Structured listing filters paired with natural-language intent classification",
      "Centralized booking/request lifecycle with explicit status transitions",
    ],
    problem:
      "Service buyers rarely know exact marketplace taxonomy terms. Static keyword search fails to map business problems to qualified service listings.",
    approach:
      "Combined classic deterministic filtering (category, budget band, timeline) with an AI intake layer that translates free-text project briefs into structured filter facets—keeping search explainable and fast.",
    challenges: [
      {
        title: "Multi-role state separation",
        challenge:
          "Sharing routes and dashboards across buyers, vendors, and admins risks privilege leaks and tangled UI state.",
        solution:
          "Enforced explicit role checks on every API mutation and separated client slices by domain boundary.",
      },
      {
        title: "Matching explainability",
        challenge:
          "Opaque AI rankings erode trust when buyers cannot see why a provider appears first.",
        solution:
          "Mapped AI extraction into visible filter chips users can inspect, refine, or clear immediately.",
      },
    ],
    architecture: [
      {
        id: "portal",
        label: "Role Portals",
        layer: "Next.js + Redux Toolkit",
        detail: "Discovery storefront, vendor workspace, and enquiry lifecycle tracker.",
      },
      {
        id: "match",
        label: "Intent Classifier",
        layer: "OpenAI API + Rules",
        detail: "Converts free-text needs into validated marketplace filter facets.",
      },
      {
        id: "api",
        label: "Core API",
        layer: "Node.js REST / GraphQL",
        detail: "Listing CRUD, role authorization, and request status state machine.",
      },
      {
        id: "data",
        label: "Catalog DB",
        layer: "MongoDB",
        detail: "Indexed service profiles, provider metadata, and engagement logs.",
      },
    ],
    codeSnippet: {
      filename: "lib/marketplace-state.ts",
      language: "typescript",
      caption: "Explicit request status transitions prevent invalid lifecycle updates.",
      code: `export type RequestStatus =
  | "submitted"
  | "shortlisted"
  | "in_discussion"
  | "accepted"
  | "closed";

export const ALLOWED_TRANSITIONS: Record<RequestStatus, RequestStatus[]> = {
  submitted: ["shortlisted", "closed"],
  shortlisted: ["in_discussion", "closed"],
  in_discussion: ["accepted", "closed"],
  accepted: ["closed"],
  closed: [],
};`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "expense-tracker",
    index: "04",
    name: "Expense Tracker",
    category: "FinTech Utility",
    industry: "Personal Finance",
    summary:
      "Clean personal finance workspace for categorizing transactions, tracking recurring budgets, and reviewing spending trends clearly.",
    visualTheme: "expense-tracker",
    statusLabel: "Case Study Blueprint",
    role: "Full Stack Developer (editable)",
    contributionSummary:
      "Placeholder summary: specify your stack, auth flow, aggregation queries, and reporting visualizations.",
    isContributionEditable: true,
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"],
    highlights: [
      "Fast transaction entry with category tagging and recurring rules",
      "Monthly category aggregation separating fixed vs variable spend",
      "Filterable ledger designed for clarity across desktop and mobile",
    ],
    problem:
      "Spreadsheet budgets break down quickly on mobile, while bloated finance apps bury daily spending clarity behind upsells and clutter.",
    approach:
      "Built a focused ledger around low-friction entry, server-side category rollups, and predictable Redux Toolkit slices so summaries stay consistent after every create, edit, or delete.",
    challenges: [
      {
        title: "Rounding and currency consistency",
        challenge:
          "Floating-point math causes subtle penny drift across monthly totals and category percentages.",
        solution:
          "Normalized transaction amounts to integer minor units before persisting or aggregating.",
      },
      {
        title: "Keeping charts synchronized with ledger edits",
        challenge:
          "Stale client summaries erode user confidence immediately after modifying an expense.",
        solution:
          "Unified mutations through normalized state updates backed by deterministic server aggregations.",
      },
    ],
    architecture: [
      {
        id: "ui",
        label: "Ledger & Trends UI",
        layer: "React + Redux Toolkit",
        detail: "Quick-add drawer, filterable transaction table, and category summaries.",
      },
      {
        id: "api",
        label: "Finance API",
        layer: "Express.js + Node.js",
        detail: "Validation, integer-unit conversion, and monthly rollup endpoints.",
      },
      {
        id: "db",
        label: "Transaction Store",
        layer: "MongoDB",
        detail: "Compound indexes on user, date range, and category for quick queries.",
      },
    ],
    codeSnippet: {
      filename: "lib/money.ts",
      language: "typescript",
      caption: "Integer minor-unit helpers keep ledger rollups free of floating-point drift.",
      code: `export function toMinorUnits(amount: number): number {
  return Math.round(amount * 100);
}

export function sumMinorUnits(items: { amountMinor: number }[]): number {
  return items.reduce((total, item) => total + item.amountMinor, 0);
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "hercules-car-dealership",
    index: "05",
    name: "Hercules Car Dealership Platform",
    category: "Commerce & Operations",
    industry: "Automotive Retail",
    summary:
      "Digital dealership showroom and inventory platform supporting vehicle discovery, rich specification filtering, and buyer enquiries.",
    visualTheme: "car-dealership",
    statusLabel: "Case Study Blueprint",
    role: "Full Stack Engineer (editable)",
    contributionSummary:
      "Placeholder summary: update with your specific modules (inventory CMS, search/filters, lead capture, cloud hosting).",
    isContributionEditable: true,
    techStack: ["Next.js", "React", "Node.js", "SQL", "REST APIs", "Cloud Hosting"],
    highlights: [
      "Structured vehicle catalog supporting multi-facet make/model/year/price filters",
      "High-clarity detail pages built for comparing specs and scheduling enquiries",
      "Lead capture flow routing vehicle-specific enquiries to dealership staff",
    ],
    problem:
      "Car buyers compare multiple trims, fuel types, and pricing brackets before reaching out. Slow, cluttered dealership catalogs lose high-intent enquiries early.",
    approach:
      "Modeled inventory attributes cleanly in relational tables to power fast compound filtering, paired with editorial vehicle detail pages and contextual enquiry forms pre-tagged with stock metadata.",
    challenges: [
      {
        title: "Multi-facet inventory queries",
        challenge:
          "Combining optional filters (brand, fuel, transmission, year range, price band) cleanly without fragile query concatenation.",
        solution:
          "Built parameterized query builders with explicit sort allowlists and indexed filter columns.",
      },
      {
        title: "Media-heavy showroom responsiveness",
        challenge:
          "Vehicle galleries can slow first paint on mobile networks if loaded eagerly.",
        solution:
          "Prioritized primary hero imagery, lazy-loaded secondary frames, and preserved fixed aspect ratios to prevent layout shift.",
      },
    ],
    architecture: [
      {
        id: "showroom",
        label: "Showroom Frontend",
        layer: "Next.js + React",
        detail: "Searchable catalog grid, comparison specs, and enquiry drawers.",
      },
      {
        id: "api",
        label: "Inventory & Leads API",
        layer: "Node.js REST API",
        detail: "Faceted search endpoints, stock validation, and lead routing.",
      },
      {
        id: "sql",
        label: "Inventory DB",
        layer: "MySQL / PostgreSQL",
        detail: "Normalized vehicle trims, availability status, and customer enquiries.",
      },
    ],
    codeSnippet: {
      filename: "lib/inventory-filter.ts",
      language: "typescript",
      caption: "Allowlisted filter builder keeping dynamic catalog queries predictable and safe.",
      code: `export interface VehicleFilter {
  make?: string;
  fuelType?: "petrol" | "diesel" | "hybrid" | "electric";
  minYear?: number;
  maxPrice?: number;
  sort?: "newest" | "price_asc" | "price_desc";
}

export const SORT_MAP = {
  newest: { column: "year", dir: "DESC" },
  price_asc: { column: "price", dir: "ASC" },
  price_desc: { column: "price", dir: "DESC" },
} as const;`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "realtime-social-app",
    index: "06",
    name: "Real-time Social Application",
    category: "Real-time App",
    industry: "Social & Community",
    summary:
      "Interactive social platform featuring live feed updates, user profiles, engagement interactions, and instant notifications.",
    visualTheme: "social-app",
    statusLabel: "Case Study Blueprint",
    role: "Full Stack Engineer (editable)",
    contributionSummary:
      "Placeholder summary: specify your real-time transport (WebSockets/SSE), feed pagination strategy, and auth/storage setup.",
    isContributionEditable: true,
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Redux Toolkit", "Docker"],
    highlights: [
      "Optimistic UI updates for likes, comments, and thread responses",
      "Cursor-based feed pagination avoiding duplicate items on new posts",
      "Decoupled event fan-out for live notifications and presence cues",
    ],
    problem:
      "Social feeds break subtly under concurrent activity: offset pagination skips or repeats posts when new content arrives, and naive polling wastes bandwidth.",
    approach:
      "Adopted cursor-based pagination tied to immutable timestamps, paired with optimistic Redux state updates and event-driven notification delivery so interactions feel immediate while staying consistent.",
    challenges: [
      {
        title: "Feed pagination drift",
        challenge:
          "Offset-based queries duplicate posts whenever new entries arrive mid-scroll.",
        solution:
          "Switched to compound (createdAt, _id) cursors for stable, deterministic infinite scroll.",
      },
      {
        title: "Optimistic rollback on failure",
        challenge:
          "Instant engagement toggles can drift out of sync with the database if a request fails.",
        solution:
          "Tracked request IDs in state slices and reverted cleanly on non-2xx responses with user feedback.",
      },
    ],
    architecture: [
      {
        id: "client",
        label: "Feed & Social UI",
        layer: "React + Redux Toolkit",
        detail: "Virtualized feed cards, composer, notifications drawer, and profiles.",
      },
      {
        id: "realtime",
        label: "Event Layer",
        layer: "Node.js + Realtime",
        detail: "Scoped event broadcast for comments, likes, and live alerts.",
      },
      {
        id: "db",
        label: "Social Graph Store",
        layer: "MongoDB",
        detail: "Posts, reactions, relationships, and cursor-indexed timelines.",
      },
      {
        id: "ops",
        label: "Runtime Packaging",
        layer: "Docker + CI/CD",
        detail: "Reproducible containerized deployment across staging and prod.",
      },
    ],
    codeSnippet: {
      filename: "lib/feed-cursor.ts",
      language: "typescript",
      caption: "Compound cursor predicate keeps timeline pages duplicate-free under live writes.",
      code: `export function buildCursorFilter(cursor?: { createdAt: string; id: string }) {
  if (!cursor) return {};
  const timestamp = new Date(cursor.createdAt);
  return {
    $or: [
      { createdAt: { $lt: timestamp } },
      { createdAt: timestamp, _id: { $lt: cursor.id } },
    ],
  };
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((project) => project.category))),
] as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
