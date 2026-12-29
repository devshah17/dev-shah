import type { ProfileStat, SiteConfig } from "@/lib/types/portfolio";
import { techCategories } from "./technologies";
import { projects } from "./projects";

const totalTechnologies = techCategories.reduce(
  (sum, category) => sum + category.items.length,
  0,
);
const cloudCount =
  techCategories.find((category) => category.id === "cloud")?.items.length ?? 0;

/**
 * Single source of truth for site identity, availability, contact channels,
 * and resume configuration. Update placeholders here before launching publicly.
 */
export const siteConfig: SiteConfig = {
  name: "DEV SHAH",
  monogram: "DS",
  role: "Software Engineer · Technology Consultant",
  headline:
    "Engineering scalable digital products and turning complex ideas into impactful software.",
  intro:
    "Full-stack engineering and technical architecture for teams shipping durable web platforms, cloud systems, and applied AI workflows.",
  location: "India",
  timezone: "IST (UTC+5:30)",
  availability: {
    mode: "consulting_and_roles",
    label: "Available for consulting / opportunities",
    detail:
      "Open to senior full-stack engineering roles and select architecture or product-delivery engagements.",
    isAcceptingWork: true,
  },
  experiencePlaceholder: {
    displayValue: "Configure",
    label: "Years of experience",
    note: "Replace with your verified experience count in lib/data/site.ts.",
    isVerified: false,
  },
  responseTimeNote:
    "Set a realistic response-time commitment in lib/data/site.ts before publishing.",
  resumeUrl: null,
  resumeUpdatedLabel: "Attach public/resume.pdf to enable direct downloads",
  siteUrl: "https://example.com",
  contacts: {
    email: null,
    emailPlaceholder: "hello@yourdomain.com (configure in lib/data/site.ts)",
    linkedin: null,
    github: null,
    whatsapp: null,
    calendly: null,
  },
  copyrightName: "Dev Shah",
};

/**
 * Only show verified numbers or counts computed directly from this repository.
 * Editable fields are explicitly marked so nothing unverified is implied.
 */
export const profileStats: ProfileStat[] = [
  {
    id: "experience",
    value: "— yrs",
    label: "Years of Experience",
    detail: "Placeholder · update with verified tenure in lib/data/site.ts",
    isPlaceholder: true,
  },
  {
    id: "case-studies",
    value: String(projects.length).padStart(2, "0"),
    label: "Featured Architectures",
    detail: "End-to-end case study blueprints documented on this site",
  },
  {
    id: "technologies",
    value: String(totalTechnologies),
    label: "Core Technologies",
    detail: `Across ${techCategories.length} structured engineering domains`,
  },
  {
    id: "cloud",
    value: String(cloudCount).padStart(2, "0"),
    label: "Cloud Ecosystems",
    detail: "Azure, AWS, and Google Cloud Platform",
  },
  {
    id: "domains",
    value: "05",
    label: "Focus Domains",
    detail: "AI systems, SaaS platforms, commerce, fintech, and real-time apps",
  },
];

export const navItems = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "About", href: "/about", sectionId: "about" },
  { label: "Expertise", href: "/expertise", sectionId: "expertise" },
  { label: "Projects", href: "/projects", sectionId: "projects" },
  { label: "Insights", href: "/insights", sectionId: "insights" },
  { label: "Contact", href: "/contact", sectionId: "contact" },
] as const;

export const engineeringPrinciples = [
  {
    index: "01",
    title: "Architecture before implementation",
    description:
      "Translate business constraints into clear system boundaries, data models, and failure-handling paths before writing feature code.",
  },
  {
    index: "02",
    title: "Full-stack ownership, not hand-off silos",
    description:
      "Design cohesive vertical slices from accessible UI primitives through API contracts, persistence layers, and deployment pipelines.",
  },
  {
    index: "03",
    title: "Pragmatic, measurable reliability",
    description:
      "Prefer simple, observable architectures over premature complexity—using typed contracts, validation boundaries, and predictable CI/CD.",
  },
  {
    index: "04",
    title: "AI as disciplined product infrastructure",
    description:
      "Wrap LLM integrations in structured schemas, deterministic fallbacks, cost controls, and clear user feedback loops.",
  },
] as const;

export const audienceTracks = {
  engineeringLeaders: {
    eyebrow: "For Recruiters & Engineering Leaders",
    title: "Senior-minded Full Stack execution",
    summary:
      "Comfortable owning product features end to end inside collaborative teams—bridging frontend architecture, backend APIs, databases, and cloud delivery.",
    points: [
      "Strong command of React, Next.js App Router, TypeScript, and Node.js",
      "Schema and query modeling across MongoDB, SQL, and Cosmos DB",
      "Production hygiene: Docker, CI/CD pipelines, code clarity, and observability",
      "Able to break ambiguous requirements into shippable engineering milestones",
    ],
    ctaLabel: "Review Case Studies",
    ctaHref: "/projects",
  },
  businessClients: {
    eyebrow: "For Founders & Business Owners",
    title: "Technology consulting from idea to launch",
    summary:
      "Partner directly with an engineer who thinks about commercial goals, maintainability, and speed to market—not just tickets and frameworks.",
    points: [
      "Technical discovery, scoping, and architecture blueprints before build",
      "End-to-end web platforms, internal tools, and customer-facing products",
      "Practical AI integrations that automate workflows without fragile hacks",
      "Clean handover with documentation, cloud deployment, and team enablement",
    ],
    ctaLabel: "Start a Project Enquiry",
    ctaHref: "/contact",
  },
} as const;
