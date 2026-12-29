import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectToDatabase } from "@/lib/db/mongodb";
import {
  BlogPostModel,
  ProjectModel,
  SiteSettingsModel,
  TestimonialModel,
} from "@/lib/models";
import { siteConfig as baseSiteConfig } from "@/lib/data/site";
import type {
  AvailabilityMode,
  InsightArticle,
  ProjectItem,
  SiteConfig,
  TestimonialItem,
} from "@/lib/types/portfolio";

export const CACHE_TAGS = {
  projects: "projects",
  insights: "insights",
  testimonials: "testimonials",
  siteSettings: "site-settings",
} as const;

const AVAILABILITY_DETAIL: Record<AvailabilityMode, string> = {
  consulting_and_roles:
    "Open to product consulting engagements with startups and businesses, as well as Senior Software Engineer and Full-Stack technical leadership opportunities.",
  consulting_only:
    "Currently open to product consulting, architecture reviews, and end-to-end builds with startups and businesses.",
  open_to_roles:
    "Currently exploring Senior Software Engineer and Full-Stack technical leadership roles.",
  booked:
    "Currently booked with active engagements — feel free to reach out for future availability.",
};

function mapProjectDoc(doc: {
  slug: string;
  index: string;
  name: string;
  category: ProjectItem["category"];
  industry: string;
  summary: string;
  visualTheme: ProjectItem["visualTheme"];
  statusLabel: string;
  role: string;
  contributionSummary: string;
  techStack: string[];
  highlights: string[];
  problem: string;
  approach: string;
  challenges: ProjectItem["challenges"];
  architecture: ProjectItem["architecture"];
  codeSnippet: ProjectItem["codeSnippet"];
  liveUrl?: string | null;
  repoUrl?: string | null;
  featured: boolean;
}): ProjectItem {
  return {
    slug: doc.slug,
    index: doc.index,
    name: doc.name,
    category: doc.category,
    industry: doc.industry,
    summary: doc.summary,
    visualTheme: doc.visualTheme,
    statusLabel: doc.statusLabel,
    role: doc.role,
    contributionSummary: doc.contributionSummary,
    isContributionEditable: true,
    techStack: doc.techStack ?? [],
    highlights: doc.highlights ?? [],
    problem: doc.problem,
    approach: doc.approach,
    challenges: doc.challenges ?? [],
    architecture: doc.architecture ?? [],
    codeSnippet: doc.codeSnippet,
    links: {
      liveUrl: doc.liveUrl ?? null,
      repoUrl: doc.repoUrl ?? null,
    },
    featured: Boolean(doc.featured),
  };
}

function mapInsightDoc(doc: {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: InsightArticle["category"];
  tags: string[];
  publishedAt?: Date | string | null;
  readingTime: string;
  featured: boolean;
  status: InsightArticle["status"];
  coverVariant: InsightArticle["coverVariant"];
  authorName: string;
  authorRole: string;
  seoTitle: string;
  seoDescription: string;
  blocks: InsightArticle["blocks"];
}): InsightArticle {
  let publishedAt = "";
  if (doc.publishedAt instanceof Date) {
    publishedAt = doc.publishedAt.toISOString().slice(0, 10);
  } else if (typeof doc.publishedAt === "string") {
    publishedAt = doc.publishedAt.slice(0, 10);
  }

  return {
    slug: doc.slug,
    title: doc.title,
    subtitle: doc.subtitle,
    excerpt: doc.excerpt,
    category: doc.category,
    tags: doc.tags ?? [],
    publishedAt,
    readingTime: doc.readingTime,
    featured: Boolean(doc.featured),
    status: doc.status,
    coverVariant: doc.coverVariant,
    author: {
      name: doc.authorName,
      role: doc.authorRole,
    },
    seo: {
      title: doc.seoTitle,
      description: doc.seoDescription,
    },
    blocks: Array.isArray(doc.blocks) ? doc.blocks : [],
  };
}

export async function getDbProjects(): Promise<ProjectItem[]> {
  "use cache";
  cacheTag(CACHE_TAGS.projects);
  cacheLife("days");

  await connectToDatabase();
  const docs = await ProjectModel.find({ published: true })
    .sort({ order: 1, index: 1 })
    .lean();

  return docs.map(mapProjectDoc);
}

export async function getDbProjectBySlug(
  slug: string,
): Promise<ProjectItem | null> {
  "use cache";
  cacheTag(CACHE_TAGS.projects);
  cacheLife("days");

  await connectToDatabase();
  const doc = await ProjectModel.findOne({ slug, published: true }).lean();
  return doc ? mapProjectDoc(doc) : null;
}

export async function getDbInsights(): Promise<InsightArticle[]> {
  "use cache";
  cacheTag(CACHE_TAGS.insights);
  cacheLife("days");

  await connectToDatabase();
  const docs = await BlogPostModel.find({ status: "published" })
    .sort({ publishedAt: -1, createdAt: -1 })
    .lean();

  return docs.map(mapInsightDoc);
}

export async function getDbInsightBySlug(
  slug: string,
): Promise<InsightArticle | null> {
  "use cache";
  cacheTag(CACHE_TAGS.insights);
  cacheLife("days");

  await connectToDatabase();
  const doc = await BlogPostModel.findOne({
    slug,
    status: "published",
  }).lean();
  return doc ? mapInsightDoc(doc) : null;
}

export async function getDbTestimonials(): Promise<TestimonialItem[]> {
  "use cache";
  cacheTag(CACHE_TAGS.testimonials);
  cacheLife("days");

  await connectToDatabase();
  const docs = await TestimonialModel.find({ published: true })
    .sort({ featured: -1, createdAt: -1 })
    .lean();

  return docs.map((doc) => ({
    id: String(doc._id),
    authorName: doc.authorName,
    authorRole: doc.authorRole,
    company: doc.company,
    quote: doc.quote,
    featured: Boolean(doc.featured),
  }));
}

export async function getDbSiteConfig(): Promise<SiteConfig> {
  "use cache";
  cacheTag(CACHE_TAGS.siteSettings);
  cacheLife("days");

  await connectToDatabase();
  const doc = await SiteSettingsModel.findOne({ key: "primary" }).lean();
  if (!doc) {
    return baseSiteConfig;
  }

  return {
    ...baseSiteConfig,
    name: doc.name,
    role: doc.role,
    headline: doc.headline,
    location: doc.location,
    availability: {
      mode: doc.availabilityMode,
      label: doc.availabilityLabel,
      detail: AVAILABILITY_DETAIL[doc.availabilityMode] ?? baseSiteConfig.availability.detail,
      isAcceptingWork: doc.availabilityMode !== "booked",
    },
    experiencePlaceholder: {
      ...baseSiteConfig.experiencePlaceholder,
      displayValue: doc.experienceDisplayValue,
    },
    contacts: {
      ...baseSiteConfig.contacts,
      email: doc.email ?? null,
      linkedin: doc.linkedin ?? null,
      github: doc.github ?? null,
      instagram: doc.instagram ?? null,
      x: doc.x ?? null,
      whatsapp: doc.whatsapp ?? null,
      calendly: doc.calendly ?? null,
    },
    copyrightName: doc.name,
  };
}
