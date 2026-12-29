import { z } from "zod";
import { coreExpertiseAreas, siteConfig } from "@/lib/data/site";
import { projects } from "@/lib/data/projects";
import { techCategories } from "@/lib/data/technologies";

const messageSchema = z.object({
  question: z.string().trim().min(1).max(600),
});

interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

interface AssistantReply {
  answer: string;
  links: AssistantLink[];
}

function buildGroundedReply(raw: string): AssistantReply {
  const q = raw.toLowerCase();

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language")) {
    const summary = techCategories
      .map((cat) => `${cat.shortLabel}: ${cat.items.map((i) => i.name).join(", ")}`)
      .join(" · ");
    return {
      answer: `Dev works across the full stack with ~3 years of experience. ${summary}.`,
      links: [
        { label: "See Services & Expertise", href: "/expertise" },
        { label: "Browse Case Studies", href: "/projects" },
      ],
    };
  }

  if (q.includes("trip") || q.includes("map")) {
    const p = projects.find((item) => item.slug === "ai-trip-planner")!;
    return {
      answer: `${p.name}: ${p.summary}`,
      links: [{ label: "Open AI Trip Planner", href: `/projects/${p.slug}` }],
    };
  }

  if (q.includes("chatbot") || q.includes("openai") || q.includes("gemini")) {
    const p = projects.find((item) => item.slug === "ai-chatbot")!;
    return {
      answer: `${p.name}: ${p.summary} Dev also integrates AI across the AI Trip Planner and AI Service Marketplace.`,
      links: [
        { label: "Open AI Chatbot", href: `/projects/${p.slug}` },
        { label: "View All AI Work", href: "/projects" },
      ],
    };
  }

  if (q.includes("marketplace") || q.includes("stripe") || q.includes("payment") || q.includes("pwa")) {
    const p = projects.find((item) => item.slug === "ai-service-marketplace")!;
    return {
      answer: `${p.name}: ${p.summary}`,
      links: [{ label: "Open AI Service Marketplace", href: `/projects/${p.slug}` }],
    };
  }

  if (q.includes("expense") || q.includes("finance") || q.includes("tracker")) {
    const p = projects.find((item) => item.slug === "expense-tracker")!;
    return {
      answer: `${p.name}: ${p.summary}`,
      links: [{ label: "Open Expense Tracker", href: `/projects/${p.slug}` }],
    };
  }

  if (q.includes("hercules") || q.includes("car") || q.includes("dealer") || q.includes("cosmos")) {
    const p = projects.find((item) => item.slug === "hercules-car-dealership")!;
    return {
      answer: `${p.name}: ${p.summary}`,
      links: [{ label: "Open Hercules Case Study", href: `/projects/${p.slug}` }],
    };
  }

  if (q.includes("social") || q.includes("socket") || q.includes("location") || q.includes("real-time") || q.includes("realtime")) {
    const p = projects.find((item) => item.slug === "realtime-social-app")!;
    return {
      answer: `${p.name}: ${p.summary}`,
      links: [{ label: "Open Real-time Social App", href: `/projects/${p.slug}` }],
    };
  }

  if (q.includes("project") || q.includes("work") || q.includes("portfolio") || q.includes("ai")) {
    const names = projects.map((p) => p.name).join(", ");
    return {
      answer: `Dev's ${projects.length} featured projects cover AI, full-stack platforms, payments, automotive commerce, and real-time apps: ${names}.`,
      links: [{ label: "Explore All Case Studies", href: "/projects" }],
    };
  }

  if (q.includes("social") || q.includes("github") || q.includes("linkedin") || q.includes("instagram") || q.includes("twitter") || q.includes("x ")) {
    return {
      answer: "You can connect with Dev directly on GitHub (@devshah17), LinkedIn, X (@devsh17_), and Instagram (@itzzzdev_).",
      links: [
        ...(siteConfig.contacts.github ? [{ label: "GitHub", href: siteConfig.contacts.github, external: true }] : []),
        ...(siteConfig.contacts.linkedin ? [{ label: "LinkedIn", href: siteConfig.contacts.linkedin, external: true }] : []),
        ...(siteConfig.contacts.x ? [{ label: "X", href: siteConfig.contacts.x, external: true }] : []),
        ...(siteConfig.contacts.instagram ? [{ label: "Instagram", href: siteConfig.contacts.instagram, external: true }] : []),
      ],
    };
  }

  if (q.includes("resume") || q.includes("cv")) {
    return {
      answer: "Dev shares tailored copies of his latest resume directly with hiring teams, recruiters, and consulting clients.",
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

  if (q.includes("experience") || q.includes("about") || q.includes("who") || q.includes("dev") || q.includes("india")) {
    return {
      answer: `Dev Shah is a Software Engineer, Full Stack Developer, and Technology Consultant based in India with approximately 3 years of experience across ${coreExpertiseAreas.slice(0, 5).join(", ")}, and more.`,
      links: [
        { label: "Read About Dev", href: "/about" },
        { label: "Get in Touch", href: "/contact" },
      ],
    };
  }

  return {
    answer:
      "I'm Dev's portfolio guide! I can share details about his ~3 years of experience, tech stack (JavaScript, TypeScript, Python, React.js, Next.js, Node.js, MongoDB, SQL, Cosmos DB, Redis, Docker, Kubernetes, Socket.IO, OpenAI & Gemini), any of his 6 projects, or how to hire him.",
    links: [
      { label: "Selected Work", href: "/projects" },
      { label: "Contact Dev", href: "/contact" },
    ],
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = messageSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "Please ask a short question." },
      { status: 400 },
    );
  }

  // Phase 2 optional upgrade: connect OpenAI or Gemini API using the same verified profile context.
  const reply = buildGroundedReply(parsed.data.question);
  return Response.json({ ok: true, ...reply });
}
