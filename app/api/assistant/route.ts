import { assistantQuestionSchema } from "@/lib/validation/schemas";
import {
  checkRateLimit,
  getClientIdentifier,
  noStoreJson,
  readJsonWithLimit,
} from "@/lib/server/api-helpers";
import { coreExpertiseAreas } from "@/lib/data/site";
import { getDbProjects, getDbSiteConfig } from "@/lib/server/portfolio-data";
import { techCategories } from "@/lib/data/technologies";
import { timelineMilestones } from "@/lib/data/timeline";
import type { ProjectItem, SiteConfig } from "@/lib/types/portfolio";

const RATE_LIMIT_MAX = 30;
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_BODY_BYTES = 4 * 1024; // 4 KB

interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

interface AssistantReply {
  answer: string;
  links: AssistantLink[];
}

function buildGroundedReply(
  raw: string,
  projects: ProjectItem[],
  siteConfig: SiteConfig,
): AssistantReply {
  const q = raw.toLowerCase();

  if (
    q.includes("timeline") ||
    q.includes("career") ||
    q.includes("journey") ||
    q.includes("company") ||
    q.includes("gateway") ||
    q.includes("senior") ||
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("mbit")
  ) {
    const roles = timelineMilestones
      .map((m) => `${m.title} at ${m.organization} (${m.period})`)
      .join(" · ");
    return {
      answer: `Dev's journey (4+ years of experience): ${roles}.`,
      links: [
        { label: "View Career Timeline", href: "/about#journey" },
        { label: "Get in Touch", href: "/contact" },
      ],
    };
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language")) {
    const summary = techCategories
      .map((cat) => `${cat.shortLabel}: ${cat.items.map((i) => i.name).join(", ")}`)
      .join(" · ");
    return {
      answer: `Dev works across the full stack with 4+ years of experience. ${summary}.`,
      links: [
        { label: "See Services & Expertise", href: "/expertise" },
        { label: "Browse Case Studies", href: "/projects" },
      ],
    };
  }

  if (q.includes("trip") || q.includes("map")) {
    const p = projects.find((item) => item.slug === "ai-trip-planner");
    if (p) {
      return {
        answer: `${p.name}: ${p.summary}`,
        links: [{ label: "Open AI Trip Planner", href: `/projects/${p.slug}` }],
      };
    }
  }

  if (q.includes("chatbot") || q.includes("openai") || q.includes("gemini") || q.includes("claude")) {
    const p = projects.find((item) => item.slug === "ai-chatbot");
    if (p) {
      return {
        answer: `${p.name}: ${p.summary} Dev works across modern AI tools like Claude, OpenAI, Gemini, and more.`,
        links: [
          { label: "Open AI Chat Bot", href: `/projects/${p.slug}` },
          { label: "View All Projects", href: "/projects" },
        ],
      };
    }
  }

  if (q.includes("marketplace") || q.includes("stripe") || q.includes("payment") || q.includes("pwa")) {
    const p = projects.find((item) => item.slug === "ai-service-marketplace");
    if (p) {
      return {
        answer: `${p.name}: ${p.summary}`,
        links: [{ label: "Open AI Service Marketplace", href: `/projects/${p.slug}` }],
      };
    }
  }

  if (q.includes("expense") || q.includes("finance") || q.includes("tracker") || q.includes("split")) {
    const p = projects.find((item) => item.slug === "expense-tracker");
    if (p) {
      return {
        answer: `${p.name}: ${p.summary}`,
        links: [{ label: "Open Expense Tracker", href: `/projects/${p.slug}` }],
      };
    }
  }

  if (q.includes("healthcare") || q.includes("vue") || q.includes("ant design")) {
    const p = projects.find((item) => item.slug === "healthcare-platform");
    if (p) {
      return {
        answer: `${p.name}: ${p.summary}`,
        links: [{ label: "Open Healthcare Platform", href: `/projects/${p.slug}` }],
      };
    }
  }

  if (q.includes("q&a") || q.includes("qa ") || q.includes("question") || q.includes("bootstrap")) {
    const p = projects.find((item) => item.slug === "qa-web-application");
    if (p) {
      return {
        answer: `${p.name}: ${p.summary}`,
        links: [{ label: "Open Q&A Web Application", href: `/projects/${p.slug}` }],
      };
    }
  }

  if (q.includes("social") || q.includes("socket") || q.includes("location") || q.includes("real-time") || q.includes("realtime")) {
    const p = projects.find((item) => item.slug === "realtime-social-app");
    if (p) {
      return {
        answer: `${p.name}: ${p.summary}`,
        links: [{ label: "Open Real-time Social App", href: `/projects/${p.slug}` }],
      };
    }
  }

  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("portfolio") ||
    /\bai\b/.test(q)
  ) {
    const names = projects.map((p) => p.name).join(", ");
    return {
      answer: `Dev's ${projects.length} featured projects cover marketplaces, real-time social, healthcare, Q&A, finance, and AI: ${names}.`,
      links: [{ label: "Explore All Case Studies", href: "/projects" }],
    };
  }

  if (
    q.includes("email") ||
    q.includes("github") ||
    q.includes("linkedin") ||
    q.includes("instagram") ||
    q.includes("twitter") ||
    q.includes("x ")
  ) {
    return {
      answer: `You can reach Dev at ${siteConfig.contacts.email ?? "the Contact page"}, or connect on GitHub (@devshah17), LinkedIn, X (@devsh17_), and Instagram (@itzzzdev_).`,
      links: [
        ...(siteConfig.contacts.email
          ? [{ label: "Email Dev", href: `mailto:${siteConfig.contacts.email}`, external: true }]
          : []),
        ...(siteConfig.contacts.github ? [{ label: "GitHub", href: siteConfig.contacts.github, external: true }] : []),
        ...(siteConfig.contacts.linkedin ? [{ label: "LinkedIn", href: siteConfig.contacts.linkedin, external: true }] : []),
        ...(siteConfig.contacts.x ? [{ label: "X", href: siteConfig.contacts.x, external: true }] : []),
        ...(siteConfig.contacts.instagram ? [{ label: "Instagram", href: siteConfig.contacts.instagram, external: true }] : []),
      ],
    };
  }

  if (q.includes("resume") || q.includes("cv")) {
    return {
      answer: `Dev shares his latest resume PDF directly—reach out via Contact or email ${siteConfig.contacts.email ?? "him"}.`,
      links: [{ label: "Request Resume", href: "/contact" }],
    };
  }

  if (
    q.includes("hire") ||
    q.includes("contact") ||
    q.includes("available") ||
    q.includes("open") ||
    q.includes("consult") ||
    q.includes("role") ||
    q.includes("job")
  ) {
    return {
      answer: `${siteConfig.availability.label}. ${siteConfig.availability.detail}`,
      links: [
        { label: "Start a Conversation", href: "/contact" },
        ...(siteConfig.contacts.linkedin
          ? [{ label: "LinkedIn", href: siteConfig.contacts.linkedin, external: true }]
          : []),
      ],
    };
  }

  if (q.includes("experience") || q.includes("about") || q.includes("who") || q.includes("dev") || q.includes("india") || q.includes("ahmedabad")) {
    return {
      answer: `Dev Shah is a Senior Software Engineer, Full-Stack Developer, and Technology Consultant based in ${siteConfig.location} with 4+ years of experience (Nov 2022 – Present at Gateway Group of Companies) across ${coreExpertiseAreas.slice(0, 5).join(", ")}, and more.`,
      links: [
        { label: "Read About Dev", href: "/about" },
        { label: "Career Timeline", href: "/about#journey" },
      ],
    };
  }

  return {
    answer: `I'm Dev's portfolio guide! I can share details about his 4+ years at Gateway Group of Companies (Senior Software Engineer, Dec 2026 – Present), tech stack, any of his ${projects.length} projects, education at MBIT, or how to get in touch.`,
    links: [
      { label: "Selected Work", href: "/projects" },
      { label: "Career Timeline", href: "/about#journey" },
    ],
  };
}

export async function POST(request: Request) {
  const clientId = getClientIdentifier(request);
  const limit = checkRateLimit(`assistant:${clientId}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS);
  if (!limit.allowed) {
    return noStoreJson(
      {
        ok: false,
        error: "You're asking pretty quickly! Give it a few seconds and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJsonWithLimit(request, MAX_BODY_BYTES);
  if (!body.ok) {
    return noStoreJson({ ok: false, error: body.error }, body.status);
  }

  const parsed = assistantQuestionSchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please ask a short question.",
      },
      400,
    );
  }

  const [projects, siteConfig] = await Promise.all([
    getDbProjects(),
    getDbSiteConfig(),
  ]);
  const reply = buildGroundedReply(parsed.data.question, projects, siteConfig);
  return noStoreJson({ ok: true, ...reply });
}
