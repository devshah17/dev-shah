import type { ServiceItem } from "@/lib/types/portfolio";

export const services: ServiceItem[] = [
  {
    id: "full-stack",
    slug: "full-stack-development",
    index: "01",
    title: "Full Stack Development",
    shortTitle: "Full Stack",
    summary:
      "End-to-end web applications built with Next.js, React, Node.js, and typed data layers designed to evolve cleanly.",
    description:
      "From interactive product interfaces to relational and document persistence, I build cohesive full-stack systems with strict validation, predictable state flow, and maintainable module boundaries.",
    icon: "layers",
    tags: ["Next.js", "React", "Node.js", "TypeScript", "MongoDB", "PostgreSQL"],
    deliverables: [
      "Production web application & responsive design system",
      "Typed API layer with Zod schema validation",
      "Database modeling, indexing, and migration strategy",
      "Authentication, role guards, and deployment pipeline",
    ],
    idealFor: [
      "Startups launching a v1 product or SaaS platform",
      "Businesses modernizing legacy internal workflows",
      "Product teams needing high-leverage full-stack ownership",
    ],
    outcomes: [
      "Single coherent architecture across UI, API, and data",
      "Reduced defect surface through end-to-end type safety",
      "Clean foundation future engineers can extend quickly",
    ],
    engagementModel: "Project delivery · Embedded engineering · Technical lead",
  },
  {
    id: "frontend",
    slug: "frontend-architecture",
    index: "02",
    title: "Frontend Architecture",
    shortTitle: "Frontend",
    summary:
      "Fast, editorial, accessible component systems engineered around Core Web Vitals, clean state management, and crisp UX.",
    description:
      "Modern interfaces fail when state and styling sprawl. I architect reusable component libraries, server/client boundaries, caching strategies, and responsive layouts that stay fast as features grow.",
    icon: "layout",
    tags: ["React", "Next.js App Router", "Tailwind CSS", "Redux Toolkit", "Accessibility"],
    deliverables: [
      "Design-token system with light/dark theme fidelity",
      "Accessible UI primitives and keyboard-first interactions",
      "Client state architecture (Redux Toolkit & server cache split)",
      "Performance tuning around rendering and bundle budgets",
    ],
    idealFor: [
      "Teams scaling complex dashboards or SaaS interfaces",
      "Brands requiring flagship editorial web experiences",
      "Codebases suffering from slow renders or inconsistent UI",
    ],
    outcomes: [
      "Predictable component reuse across pages and teams",
      "WCAG-conscious navigation and responsive polish",
      "Faster page loads through intentional server/client splits",
    ],
    engagementModel: "Architecture audit · Design system build · Feature delivery",
  },
  {
    id: "backend",
    slug: "backend-api-engineering",
    index: "03",
    title: "Backend & API Engineering",
    shortTitle: "Backend & APIs",
    summary:
      "Resilient REST and GraphQL services, clean domain boundaries, secure auth flows, and multi-database data modeling.",
    description:
      "Backends should enforce invariants reliably under real load. I design explicit API contracts, background workflows, authorization layers, and MongoDB/SQL schemas built for long-term clarity.",
    icon: "server",
    tags: ["Node.js", "Express.js", "REST APIs", "GraphQL", "MySQL", "Cosmos DB"],
    deliverables: [
      "Documented REST or GraphQL API contracts",
      "Data models across MongoDB, PostgreSQL, MySQL, or Cosmos DB",
      "Input validation, rate limiting, and structured error envelopes",
      "Integration adapters for webhooks, email, and third-party APIs",
    ],
    idealFor: [
      "Multi-role platforms, marketplaces, and B2B portals",
      "Mobile/web clients needing a shared, reliable API layer",
      "Services requiring migration from ad-hoc scripts to clean APIs",
    ],
    outcomes: [
      "Explicit contracts that speed up parallel frontend delivery",
      "Safer mutations with clear validation and audit hooks",
      "Predictable query performance through deliberate indexing",
    ],
    engagementModel: "API design · Service build · Refactor & hardening",
  },
  {
    id: "cloud-devops",
    slug: "cloud-infrastructure-devops",
    index: "04",
    title: "Cloud Infrastructure & DevOps",
    shortTitle: "Cloud & DevOps",
    summary:
      "Containerized workloads, automated CI/CD pipelines, and repeatable deployments across Azure, AWS, and Google Cloud.",
    description:
      "Shipping reliably matters as much as building cleanly. I set up Dockerized environments, automated build/test/deploy pipelines, secret hygiene, and cloud topologies calibrated to team size and budget.",
    icon: "cloud",
    tags: ["Azure", "AWS", "Google Cloud", "Docker", "Jenkins", "Azure DevOps"],
    deliverables: [
      "Containerized build and runtime definitions with Docker",
      "CI/CD pipelines in Azure DevOps, Jenkins, or Git workflows",
      "Environment promotion strategy (dev, staging, production)",
      "Deployment runbooks, health checks, and rollback procedures",
    ],
    idealFor: [
      "Teams replacing fragile manual deployments",
      "Growing apps preparing for cloud portability or scaling",
      "Organizations standardizing build and release automation",
    ],
    outcomes: [
      "Consistent, repeatable releases with fewer deployment surprises",
      "Clear separation of secrets, configuration, and artifacts",
      "Right-sized cloud footprint without unnecessary sprawl",
    ],
    engagementModel: "Pipeline setup · Cloud migration · Ongoing advisory",
  },
  {
    id: "ai-integration",
    slug: "ai-integration-automation",
    index: "05",
    title: "AI Integration & Automation",
    shortTitle: "AI Systems",
    summary:
      "Practical OpenAI and Gemini workflows featuring structured outputs, conversational interfaces, and human-in-the-loop controls.",
    description:
      "Effective AI products solve concrete workflows with dependable UX. I integrate LLMs into web products using typed output schemas, prompt versioning, streaming responses, and safe fallback handling.",
    icon: "sparkles",
    tags: ["OpenAI API", "Gemini API", "Structured Outputs", "Streaming UI", "Automation"],
    deliverables: [
      "End-to-end LLM feature integration (chat, planning, triage)",
      "Zod-validated structured generation and retry pipelines",
      "Token/latency awareness with streaming response UX",
      "Guardrails, fallback states, and evaluation checklist",
    ],
    idealFor: [
      "Products adding domain-specific copilots or assistants",
      "Operations teams automating repetitive intake or drafting",
      "Founders validating AI-native SaaS workflows responsibly",
    ],
    outcomes: [
      "Predictable JSON responses safe to render in product UI",
      "Transparent failure recovery when external APIs degrade",
      "Focused AI capabilities tied directly to user tasks",
    ],
    engagementModel: "Prototype to production · Workflow automation · Feature sprint",
  },
  {
    id: "consulting",
    slug: "technical-consulting-architecture",
    index: "06",
    title: "Technical Consulting & Architecture",
    shortTitle: "Consulting",
    summary:
      "Pragmatic system design reviews, technology selection, roadmap scoping, and architecture documentation for key decisions.",
    description:
      "Good technical decisions compound early. I work with founders and engineering leads to stress-test assumptions, map trade-offs clearly, choose fit-for-purpose stacks, and align delivery plans with reality.",
    icon: "compass",
    tags: ["System Design", "Architecture Diagrams", "Tech Due Diligence", "Roadmapping"],
    deliverables: [
      "Written Architecture Decision Records (ADRs) & trade-off matrix",
      "Interactive system architecture and data-flow diagrams",
      "MVP scoping, build-vs-buy guidance, and phased roadmap",
      "Codebase review covering reliability, DX, and scaling bottlenecks",
    ],
    idealFor: [
      "Non-technical founders scoping a software platform",
      "Teams navigating major stack or database transitions",
      "Leaders seeking an independent second opinion before committing",
    ],
    outcomes: [
      "Clear technical direction before major engineering spend",
      "Documented trade-offs everyone on the team can align around",
      "Lower rework risk during early growth phases",
    ],
    engagementModel: "Advisory retainer · Discovery sprint · Architecture review",
  },
];

export const engagementProcess = [
  {
    step: "01",
    title: "Discovery & Context",
    duration: "Alignment",
    description:
      "Clarify business goals, core user workflows, constraints, existing systems, and what measurable success looks like.",
  },
  {
    step: "02",
    title: "Architecture & Scope",
    duration: "Blueprint",
    description:
      "Define system boundaries, data schemas, API contracts, cloud topology, and phased milestones before implementation starts.",
  },
  {
    step: "03",
    title: "Iterative Engineering",
    duration: "Build & Ship",
    description:
      "Deliver working vertical slices across frontend, backend, and AI/cloud layers with transparent progress and clean code reviews.",
  },
  {
    step: "04",
    title: "Hardening & Handover",
    duration: "Scale",
    description:
      "Validate edge cases, wire CI/CD and environment hygiene, document decisions, and leave the codebase ready for your team.",
  },
] as const;
