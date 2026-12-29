import type { InsightArticle, InsightCategory } from "@/lib/types/portfolio";

export const insightCategories: InsightCategory[] = [
  "Software Architecture",
  "AI Engineering",
  "System Design",
  "Cloud & DevOps",
  "React & Next.js",
  "Node.js & Backend Engineering",
  "JavaScript & TypeScript",
  "Engineering Experiences",
];

export const insights: InsightArticle[] = [
  {
    slug: "five-architecture-questions-before-building-v1",
    title: "Five Questions Every Founder Should Answer Before Building v1",
    subtitle:
      "How a brief clarity session saves weeks of costly rework and aligns product vision with realistic engineering delivery.",
    excerpt:
      "Before writing a single line of software, clarifying core workflows, user roles, integrations, and maintenance ownership sets every launch up for calm momentum.",
    category: "Software Architecture",
    tags: ["Product Strategy", "Architecture", "Founders"],
    publishedAt: "2026-12-12",
    readingTime: "5 min read",
    featured: true,
    status: "published",
    coverVariant: "indigo-grid",
    author: {
      name: "Dev Shah",
      role: "Software Engineer & Technology Consultant",
    },
    seo: {
      title: "Five Questions Before Building Software v1",
      description:
        "A practical discovery checklist helping founders and leaders turn product ideas into durable software roadmaps.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Jumping directly into development feels productive in week one—yet unexamined assumptions about customer workflows, user permissions, or external dependencies almost always resurface later as expensive detours.",
      },
      {
        type: "heading",
        id: "start-with-the-core-journey",
        text: "Start with the single workflow that matters most",
      },
      {
        type: "list",
        items: [
          "What single task must feel effortless for your customer on day one?",
          "Who needs access—customers, staff, partners, or admins—and what can each role change?",
          "Which third-party services (payments, email, AI, booking) sit on the critical path?",
          "Where will the platform live, and how will backups and updates stay safe?",
          "Who will operate and grow the codebase six months after launch?",
        ],
      },
      {
        type: "callout",
        title: "Practical takeaway",
        text: "Two crisp pages of alignment before kickoff prevent months of unnecessary complexity—giving both founders and engineers a shared definition of success.",
      },
    ],
  },
  {
    slug: "structured-outputs-for-production-ai-features",
    title: "Turning AI Demos Into Dependable Customer-Facing Products",
    subtitle:
      "Why reliable validation, thoughtful loading states, and clear fallbacks matter more than chasing the newest prompt trick.",
    excerpt:
      "How thoughtful product engineering transforms AI integrations (Claude, OpenAI, Gemini & more) from fragile experiments into features your customers genuinely trust.",
    category: "AI Engineering",
    tags: ["AI Strategy", "Claude", "OpenAI", "Gemini", "Product UX"],
    publishedAt: "2026-11-28",
    readingTime: "6 min read",
    featured: false,
    status: "published",
    coverVariant: "charcoal-node",
    author: {
      name: "Dev Shah",
      role: "Software Engineer & Technology Consultant",
    },
    seo: {
      title: "Building Dependable AI Product Features",
      description:
        "Practical patterns that turn generative AI demos into trustworthy customer-facing workflows.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Impressive AI prototypes take an afternoon. Dependable AI products—the kind paying customers trust every day—require structured contracts, calm progress feedback, and honest fallback flows whenever an external model slows down.",
      },
      {
        type: "heading",
        id: "treat-ai-as-product-infrastructure",
        text: "Design around real user confidence",
      },
      {
        type: "list",
        items: [
          "Validate every AI response into a predictable structure before showing it to users.",
          "Show clear step-by-step progress rather than leaving customers guessing behind a spinner.",
          "Always preserve user edits and offer effortless one-click retries.",
        ],
      },
      {
        type: "code",
        filename: "validate-response.ts",
        language: "typescript",
        code: `import { z } from "zod";

const ActionSummarySchema = z.object({
  headline: z.string().min(4).max(120),
  steps: z.array(z.string().min(2)).min(1).max(6),
});`,
      },
    ],
  },
  {
    slug: "choosing-sql-vs-mongodb-for-product-teams",
    title: "Choosing the Right Database for a Growing Business Platform",
    subtitle:
      "A clear, jargon-free guide to weighing PostgreSQL, MySQL, MongoDB, and Cosmos DB around your real product needs.",
    excerpt:
      "Match data storage to how your business actually reads, filters, and reports information—not industry hype or guesswork.",
    category: "System Design",
    tags: ["System Design", "SQL", "MongoDB", "Cloud"],
    publishedAt: "2026-11-06",
    readingTime: "7 min read",
    featured: false,
    status: "published",
    coverVariant: "slate-flow",
    author: {
      name: "Dev Shah",
      role: "Software Engineer & Technology Consultant",
    },
    seo: {
      title: "SQL vs MongoDB vs Cosmos DB for Product Teams",
      description:
        "How to evaluate relational and document databases around business consistency, reporting, and growth.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Picking the right database rarely comes down to which logo is trendier. It becomes straightforward as soon as you examine the five screens and reports your customers rely on most.",
      },
      {
        type: "heading",
        id: "when-relational-wins",
        text: "Where relational databases excel",
      },
      {
        type: "paragraph",
        text: "Financial ledgers, vehicle inventories, booking systems, and detailed analytics benefit greatly from PostgreSQL or MySQL guarantees, structured filtering, and reliable cross-table reporting.",
      },
      {
        type: "heading",
        id: "when-document-stores-fit",
        text: "Where flexible document stores shine",
      },
      {
        type: "paragraph",
        text: "Editorial content, evolving service catalogs, and AI conversation threads map naturally into MongoDB or Cosmos DB—letting product teams iterate quickly without brittle migrations.",
      },
    ],
  },
  {
    slug: "architecting-nextjs-app-router-for-scale",
    title: "Keeping Modern Web Platforms Fast as Your Product Grows",
    subtitle:
      "Thoughtful rendering boundaries and lean client bundles directly shape customer satisfaction and search visibility.",
    excerpt:
      "Practical engineering discipline behind snappy React and Next.js experiences that convert visitors on both fast laptops and mobile networks.",
    category: "React & Next.js",
    tags: ["Next.js", "React", "Performance", "UX"],
    publishedAt: "2026-10-19",
    readingTime: "6 min read",
    featured: false,
    status: "published",
    coverVariant: "mono-layers",
    author: {
      name: "Dev Shah",
      role: "Software Engineer & Technology Consultant",
    },
    seo: {
      title: "Keeping Modern Next.js Platforms Fast",
      description:
        "How clean server and client boundaries sustain speed, SEO, and smooth interaction as web products expand.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Speed is a product feature. Visitors judge credibility within seconds, and heavy client-side pages erode both conversion rates and search rankings as features accumulate.",
      },
      {
        type: "callout",
        title: "Core habit",
        text: "Keep content, navigation, and metadata lightweight on the server, reserving interactive JavaScript strictly for the controls customers actually tap, filter, or submit.",
      },
    ],
  },
  {
    slug: "pragmatic-cicd-for-small-engineering-teams",
    title: "Calm Software Releases: Why Delivery Discipline Wins Trust",
    subtitle:
      "Repeatable deployments across Docker, Jenkins, and Azure DevOps let teams ship improvements weekly without stressful late nights.",
    excerpt:
      "How lean automation and clean staging checks help small product teams move faster while protecting customer reliability.",
    category: "Cloud & DevOps",
    tags: ["Cloud", "DevOps", "Docker", "Reliability"],
    publishedAt: "2026-10-02",
    readingTime: "5 min read",
    featured: false,
    status: "published",
    coverVariant: "indigo-grid",
    author: {
      name: "Dev Shah",
      role: "Software Engineer & Technology Consultant",
    },
    seo: {
      title: "Calm Software Releases with Pragmatic DevOps",
      description:
        "Building repeatable container builds, staging checks, and safe rollbacks without unnecessary cloud sprawl.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "A great launch is only the starting line. Businesses win trust by shipping steady improvements cleanly—without manual guesswork or risky Friday rollouts.",
      },
      {
        type: "list",
        items: [
          "Automated quality checks on every proposed change.",
          "Identical packaged environments across staging and production.",
          "Safe secret separation and straightforward rollback paths.",
        ],
      },
    ],
  },
  {
    slug: "designing-apis-that-survive-product-pivots",
    title: "Designing Software Foundations That Adapt When Strategy Shifts",
    subtitle:
      "Clear boundaries inside Node.js services keep new features affordable as customer feedback reshapes your roadmap.",
    excerpt:
      "Why clean separation of business rules and integrations helps growing companies pivot swiftly without rewriting everything from scratch.",
    category: "Node.js & Backend Engineering",
    tags: ["Node.js", "Backend", "Strategy", "Scalability"],
    publishedAt: "2026-09-14",
    readingTime: "6 min read",
    featured: false,
    status: "published",
    coverVariant: "slate-flow",
    author: {
      name: "Dev Shah",
      role: "Software Engineer & Technology Consultant",
    },
    seo: {
      title: "Building Flexible API Foundations",
      description:
        "Separating core business rules from external integrations so products adapt smoothly over time.",
    },
    blocks: [
      {
        type: "paragraph",
        text: "Every successful product evolves based on real customer feedback. Organizing core business rules cleanly makes those refinements quick and affordable—instead of fragile and slow.",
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
