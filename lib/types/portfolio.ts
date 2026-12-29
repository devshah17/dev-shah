export type AvailabilityMode =
  | "consulting_and_roles"
  | "consulting_only"
  | "open_to_roles"
  | "booked";

export type SocialKey =
  | "email"
  | "linkedin"
  | "github"
  | "instagram"
  | "x"
  | "whatsapp"
  | "calendly";

export interface SiteConfig {
  name: string;
  monogram: string;
  role: string;
  headline: string;
  intro: string;
  location: string;
  timezone: string;
  availability: {
    mode: AvailabilityMode;
    label: string;
    detail: string;
    isAcceptingWork: boolean;
  };
  experiencePlaceholder: {
    displayValue: string;
    label: string;
    note: string;
    isVerified: boolean;
  };
  responseTimeNote: string;
  resumeUrl: string | null;
  resumeUpdatedLabel: string;
  siteUrl: string;
  contacts: {
    email: string | null;
    emailPlaceholder: string;
    linkedin: string | null;
    github: string | null;
    instagram: string | null;
    x: string | null;
    whatsapp: string | null;
    calendly: string | null;
  };
  copyrightName: string;
}

export interface ProfileStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  isPlaceholder?: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon: "layers" | "layout" | "server" | "cloud" | "sparkles" | "compass";
  tags: string[];
  deliverables: string[];
  idealFor: string[];
  outcomes: string[];
  engagementModel: string;
}

export type TechCategoryId =
  | "programming"
  | "frontend"
  | "backend"
  | "database"
  | "cloud"
  | "devops"
  | "other";

export interface TechItem {
  id: string;
  name: string;
  category: TechCategoryId;
  role: string;
  pairsWith: string[];
}

export interface TechCategory {
  id: TechCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  items: TechItem[];
}

export type ProjectCategory =
  | "AI Systems"
  | "Full Stack Platform"
  | "Commerce & Operations"
  | "Real-time App"
  | "FinTech Utility";

export type ProjectVisualTheme =
  | "trip-planner"
  | "ai-chatbot"
  | "marketplace"
  | "expense-tracker"
  | "social-app"
  | "healthcare-platform"
  | "qa-platform";

export interface ProjectArchitectureNode {
  id: string;
  label: string;
  layer: string;
  detail: string;
}

export interface ProjectChallenge {
  title: string;
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  name: string;
  category: ProjectCategory;
  industry: string;
  summary: string;
  visualTheme: ProjectVisualTheme;
  statusLabel: string;
  role: string;
  contributionSummary: string;
  isContributionEditable: boolean;
  techStack: string[];
  highlights: string[];
  problem: string;
  approach: string;
  challenges: ProjectChallenge[];
  architecture: ProjectArchitectureNode[];
  codeSnippet: {
    filename: string;
    language: string;
    code: string;
    caption: string;
  };
  links: {
    liveUrl: string | null;
    repoUrl: string | null;
  };
  featured: boolean;
}

export type InsightCategory =
  | "JavaScript & TypeScript"
  | "React & Next.js"
  | "Node.js & Backend Engineering"
  | "System Design"
  | "Cloud & DevOps"
  | "AI Engineering"
  | "Software Architecture"
  | "Engineering Experiences";

export type ArticleBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "code"; filename: string; language: string; code: string };

export interface InsightArticle {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: InsightCategory;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  status: "draft" | "published" | "scheduled";
  coverVariant: "indigo-grid" | "slate-flow" | "charcoal-node" | "mono-layers";
  author: {
    name: string;
    role: string;
  };
  seo: {
    title: string;
    description: string;
  };
  blocks: ArticleBlock[];
}

export interface ArchitectureBlueprint {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  summary: string;
  nodes: {
    id: string;
    label: string;
    tier: "edge" | "compute" | "intelligence" | "data" | "ops";
    tech: string;
    rationale: string;
    considerations: string[];
    x: number;
    y: number;
  }[];
  edges: {
    from: string;
    to: string;
    label?: string;
  }[];
  snippet: {
    filename: string;
    code: string;
  };
}

export interface TimelineMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  location?: string;
  type: "Role" | "Consulting" | "Milestone" | "Education";
  summary: string;
  highlights?: string[];
  focusAreas: string[];
  isCurrent?: boolean;
  isPlaceholder: boolean;
}

export type EnquiryStatus =
  | "new"
  | "contacted"
  | "in_discussion"
  | "converted"
  | "rejected";

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole: string;
  company: string;
  quote: string;
  featured: boolean;
}
