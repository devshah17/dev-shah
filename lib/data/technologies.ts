import type { TechCategory } from "@/lib/types/portfolio";

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    shortLabel: "Frontend",
    description:
      "Component-driven interfaces, SSR/RSC rendering patterns, accessible styling, and crisp interaction choreography.",
    items: [
      {
        id: "react",
        name: "React",
        category: "frontend",
        role: "Declarative UI composition, hooks architecture, and reusable component design.",
        pairsWith: ["nextjs", "redux-toolkit", "javascript", "nodejs"],
      },
      {
        id: "nextjs",
        name: "Next.js",
        category: "frontend",
        role: "App Router, server/client boundaries, caching, metadata, and full-stack delivery.",
        pairsWith: ["react", "redux-toolkit", "mongodb", "postgresql", "openai-api"],
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "frontend",
        role: "Modern ES modules, async workflows, runtime performance, and shared full-stack logic.",
        pairsWith: ["react", "nodejs", "expressjs", "rest-apis"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        category: "frontend",
        role: "End-to-end strict typing across UI props, API schemas, and database models.",
        pairsWith: ["nextjs", "react", "nodejs", "graphql"],
      },
      {
        id: "html",
        name: "HTML",
        category: "frontend",
        role: "Semantic document structure, landmarks, forms, and screen-reader accessibility.",
        pairsWith: ["css", "react", "nextjs"],
      },
      {
        id: "css",
        name: "CSS",
        category: "frontend",
        role: "Responsive layout grids, custom properties, design tokens, and fluid typography.",
        pairsWith: ["html", "react", "nextjs"],
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    shortLabel: "Backend",
    description:
      "Service orchestration, schema validation, authentication flows, and resilient API contracts.",
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        category: "backend",
        role: "Event-driven API runtimes, server integrations, webhooks, and tooling.",
        pairsWith: ["expressjs", "rest-apis", "graphql", "mongodb", "postgresql"],
      },
      {
        id: "expressjs",
        name: "Express.js",
        category: "backend",
        role: "Focused HTTP service layers, middleware chains, and modular route design.",
        pairsWith: ["nodejs", "rest-apis", "mongodb", "mysql"],
      },
      {
        id: "rest-apis",
        name: "REST APIs",
        category: "backend",
        role: "Resource-oriented endpoints with clear status semantics and contract validation.",
        pairsWith: ["nodejs", "expressjs", "nextjs", "docker"],
      },
      {
        id: "graphql",
        name: "GraphQL",
        category: "backend",
        role: "Typed schema composition for complex client data needs and unified API gateways.",
        pairsWith: ["nodejs", "react", "typescript", "postgresql"],
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    shortLabel: "Database",
    description:
      "Relational and document persistence selected around consistency, access patterns, and operational fit.",
    items: [
      {
        id: "mongodb",
        name: "MongoDB",
        category: "database",
        role: "Flexible document modeling for CMS content, catalogs, and rapid product iteration.",
        pairsWith: ["nodejs", "expressjs", "nextjs", "azure"],
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "database",
        role: "Structured transactional tables, joins, and reporting-friendly relational data.",
        pairsWith: ["nodejs", "expressjs", "aws", "gcp"],
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        category: "database",
        role: "Strong relational integrity, advanced indexing, and structured query workloads.",
        pairsWith: ["nextjs", "nodejs", "graphql", "aws"],
      },
      {
        id: "cosmos-db",
        name: "Cosmos DB",
        category: "database",
        role: "Globally distributed multi-model NoSQL storage aligned with Azure architectures.",
        pairsWith: ["azure", "nodejs", "azure-devops"],
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    shortLabel: "Cloud",
    description:
      "Hosting, managed databases, networking, and runtime configuration across the three major cloud platforms.",
    items: [
      {
        id: "azure",
        name: "Azure",
        category: "cloud",
        role: "App hosting, identity integration, managed services, and Cosmos DB deployments.",
        pairsWith: ["azure-devops", "cosmos-db", "docker", "cicd"],
      },
      {
        id: "aws",
        name: "AWS",
        category: "cloud",
        role: "Compute, object storage, managed databases, and scalable web platform hosting.",
        pairsWith: ["docker", "postgresql", "mysql", "cicd"],
      },
      {
        id: "gcp",
        name: "Google Cloud",
        category: "cloud",
        role: "Cloud services, API ecosystems, containerized apps, and Gemini platform alignment.",
        pairsWith: ["gemini-api", "docker", "cicd", "nextjs"],
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    shortLabel: "DevOps",
    description:
      "Containerization, automated build pipelines, deployment repeatability, and release reliability.",
    items: [
      {
        id: "docker",
        name: "Docker",
        category: "devops",
        role: "Reproducible dev/prod containers, multi-stage builds, and clean runtime isolation.",
        pairsWith: ["aws", "azure", "gcp", "jenkins", "azure-devops"],
      },
      {
        id: "jenkins",
        name: "Jenkins",
        category: "devops",
        role: "Scripted build, test, and deployment automation pipelines for multi-stage releases.",
        pairsWith: ["docker", "cicd", "aws"],
      },
      {
        id: "cicd",
        name: "CI/CD",
        category: "devops",
        role: "Automated checks, preview builds, environment promotion, and safe rollbacks.",
        pairsWith: ["docker", "jenkins", "azure-devops", "nextjs"],
      },
      {
        id: "azure-devops",
        name: "Azure DevOps",
        category: "devops",
        role: "End-to-end repositories, build pipelines, release gates, and sprint coordination.",
        pairsWith: ["azure", "docker", "cicd", "cosmos-db"],
      },
    ],
  },
  {
    id: "state",
    label: "State Management",
    shortLabel: "State",
    description:
      "Predictable client state graphs separating UI concerns, cached server payloads, and async transitions.",
    items: [
      {
        id: "redux-toolkit",
        name: "Redux Toolkit",
        category: "state",
        role: "Structured slices, async thunks, and debuggable state transitions for complex apps.",
        pairsWith: ["react", "nextjs", "typescript", "rest-apis"],
      },
    ],
  },
  {
    id: "ai",
    label: "AI",
    shortLabel: "AI",
    description:
      "Applied generative AI capabilities integrated safely with schema validation, streaming UX, and clear fallbacks.",
    items: [
      {
        id: "openai-api",
        name: "OpenAI API",
        category: "ai",
        role: "Structured JSON generation, conversational assistants, and workflow automation.",
        pairsWith: ["nextjs", "nodejs", "typescript", "mongodb"],
      },
      {
        id: "gemini-api",
        name: "Gemini API",
        category: "ai",
        role: "Multimodal prompting, structured planning outputs, and fast assistant experiences.",
        pairsWith: ["nextjs", "gcp", "nodejs", "typescript"],
      },
      {
        id: "ai-integrations",
        name: "AI Integrations",
        category: "ai",
        role: "Prompt design, output validation, fallback handling, and human-friendly AI UX.",
        pairsWith: ["openai-api", "gemini-api", "react", "rest-apis"],
      },
    ],
  },
];

export const tickerTechnologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Cosmos DB",
  "GraphQL",
  "Redux Toolkit",
  "Azure",
  "AWS",
  "Google Cloud",
  "Docker",
  "Jenkins",
  "Azure DevOps",
  "OpenAI API",
  "Gemini API",
];
