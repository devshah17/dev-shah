import mongoose, { Schema, type Model } from "mongoose";
import type {
  ArticleBlock,
  AvailabilityMode,
  EnquiryStatus,
  InsightCategory,
  ProjectArchitectureNode,
  ProjectCategory,
  ProjectChallenge,
  ProjectVisualTheme,
} from "@/lib/types/portfolio";

export interface IProjectDoc {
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
  liveUrl?: string | null;
  repoUrl?: string | null;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProjectDoc>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    index: { type: String, required: true },
    name: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "AI Systems",
        "Full Stack Platform",
        "Commerce & Operations",
        "Real-time App",
        "FinTech Utility",
      ],
    },
    industry: { type: String, required: true },
    summary: { type: String, required: true },
    visualTheme: {
      type: String,
      required: true,
      enum: [
        "trip-planner",
        "ai-chatbot",
        "marketplace",
        "expense-tracker",
        "social-app",
        "healthcare-platform",
        "qa-platform",
      ],
    },
    statusLabel: { type: String, default: "Case study" },
    role: { type: String, required: true },
    contributionSummary: { type: String, required: true },
    techStack: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    problem: { type: String, required: true },
    approach: { type: String, required: true },
    challenges: {
      type: [
        new Schema<ProjectChallenge>(
          {
            title: { type: String, required: true },
            challenge: { type: String, required: true },
            solution: { type: String, required: true },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
    architecture: {
      type: [
        new Schema<ProjectArchitectureNode>(
          {
            id: { type: String, required: true },
            label: { type: String, required: true },
            layer: { type: String, required: true },
            detail: { type: String, required: true },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
    codeSnippet: {
      filename: { type: String, required: true },
      language: { type: String, required: true },
      code: { type: String, required: true },
      caption: { type: String, required: true },
    },
    liveUrl: { type: String, default: null },
    repoUrl: { type: String, default: null },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export interface IBlogPostDoc {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: InsightCategory;
  tags: string[];
  publishedAt?: Date | null;
  scheduledFor?: Date | null;
  readingTime: string;
  featured: boolean;
  status: "draft" | "published" | "scheduled";
  coverImage?: string | null;
  coverVariant: "indigo-grid" | "slate-flow" | "charcoal-node" | "mono-layers";
  authorName: string;
  authorRole: string;
  seoTitle: string;
  seoDescription: string;
  contentMarkdown?: string;
  blocks: ArticleBlock[];
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPostDoc>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    excerpt: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "JavaScript & TypeScript",
        "React & Next.js",
        "Node.js & Backend Engineering",
        "System Design",
        "Cloud & DevOps",
        "AI Engineering",
        "Software Architecture",
        "Engineering Experiences",
      ],
    },
    tags: { type: [String], default: [] },
    publishedAt: { type: Date, default: null },
    scheduledFor: { type: Date, default: null },
    readingTime: { type: String, required: true },
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["draft", "published", "scheduled"],
      default: "draft",
      index: true,
    },
    coverImage: { type: String, default: null },
    coverVariant: {
      type: String,
      enum: ["indigo-grid", "slate-flow", "charcoal-node", "mono-layers"],
      default: "indigo-grid",
    },
    authorName: { type: String, default: "Dev Shah" },
    authorRole: { type: String, default: "Software Engineer & Technology Consultant" },
    seoTitle: { type: String, required: true },
    seoDescription: { type: String, required: true },
    contentMarkdown: { type: String, default: "" },
    blocks: { type: Schema.Types.Mixed, default: [] },
  },
  { timestamps: true },
);

export interface IEnquiryDoc {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiryDoc>(
  {
    name: { type: String, required: true },
    company: { type: String, default: "" },
    email: { type: String, required: true, index: true },
    phone: { type: String, default: "" },
    service: { type: String, required: true },
    budget: { type: String, required: true },
    timeline: { type: String, required: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "contacted", "in_discussion", "converted", "rejected"],
      default: "new",
      index: true,
    },
    internalNotes: { type: String, default: "" },
  },
  { timestamps: true },
);

export interface ISubscriberDoc {
  email: string;
  source: "home" | "insights" | "footer" | "article";
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SubscriberSchema = new Schema<ISubscriberDoc>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    source: {
      type: String,
      enum: ["home", "insights", "footer", "article"],
      default: "insights",
    },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export interface IResumeVersionDoc {
  versionLabel: string;
  fileUrl: string;
  fileName: string;
  fileSizeBytes?: number;
  downloads: number;
  isActive: boolean;
  uploadedAt: Date;
}

const ResumeVersionSchema = new Schema<IResumeVersionDoc>(
  {
    versionLabel: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileName: { type: String, required: true },
    fileSizeBytes: { type: Number },
    downloads: { type: Number, default: 0 },
    isActive: { type: Boolean, default: false, index: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export interface ITestimonialDoc {
  authorName: string;
  authorRole: string;
  company: string;
  quote: string;
  featured: boolean;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonialDoc>(
  {
    authorName: { type: String, required: true },
    authorRole: { type: String, required: true },
    company: { type: String, required: true },
    quote: { type: String, required: true },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export interface ISiteSettingsDoc {
  key: string;
  name: string;
  role: string;
  headline: string;
  location: string;
  availabilityMode: AvailabilityMode;
  availabilityLabel: string;
  experienceDisplayValue: string;
  email?: string | null;
  linkedin?: string | null;
  github?: string | null;
  instagram?: string | null;
  x?: string | null;
  whatsapp?: string | null;
  calendly?: string | null;
  seoTitle?: string;
  seoDescription?: string;
  ogImageUrl?: string | null;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettingsDoc>(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    name: { type: String, default: "DEV SHAH" },
    role: { type: String, default: "Software Engineer · Technology Consultant" },
    headline: { type: String, required: true },
    location: { type: String, default: "India" },
    availabilityMode: {
      type: String,
      enum: ["consulting_and_roles", "consulting_only", "open_to_roles", "booked"],
      default: "consulting_and_roles",
    },
    availabilityLabel: {
      type: String,
      default: "Available for consulting / opportunities",
    },
    experienceDisplayValue: { type: String, default: "—" },
    email: { type: String, default: null },
    linkedin: { type: String, default: null },
    github: { type: String, default: null },
    instagram: { type: String, default: null },
    x: { type: String, default: null },
    whatsapp: { type: String, default: null },
    calendly: { type: String, default: null },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    ogImageUrl: { type: String, default: null },
  },
  { timestamps: true },
);

export interface ISkillCategoryDoc {
  categoryId: string;
  label: string;
  shortLabel: string;
  description: string;
  order: number;
  items: {
    id: string;
    name: string;
    role: string;
    pairsWith: string[];
    featured: boolean;
    visible: boolean;
  }[];
  updatedAt: Date;
}

const SkillCategorySchema = new Schema<ISkillCategoryDoc>(
  {
    categoryId: { type: String, required: true, unique: true, index: true },
    label: { type: String, required: true },
    shortLabel: { type: String, required: true },
    description: { type: String, default: "" },
    order: { type: Number, default: 0 },
    items: {
      type: [
        new Schema(
          {
            id: { type: String, required: true },
            name: { type: String, required: true },
            role: { type: String, required: true },
            pairsWith: { type: [String], default: [] },
            featured: { type: Boolean, default: true },
            visible: { type: Boolean, default: true },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
  },
  { timestamps: true },
);

function getModel<T>(name: string, schema: Schema<T>): Model<T> {
  return (mongoose.models[name] as Model<T> | undefined) ?? mongoose.model<T>(name, schema);
}

export const ProjectModel = getModel<IProjectDoc>("Project", ProjectSchema);
export const BlogPostModel = getModel<IBlogPostDoc>("BlogPost", BlogPostSchema);
export const EnquiryModel = getModel<IEnquiryDoc>("Enquiry", EnquirySchema);
export const SubscriberModel = getModel<ISubscriberDoc>("Subscriber", SubscriberSchema);
export const ResumeVersionModel = getModel<IResumeVersionDoc>("ResumeVersion", ResumeVersionSchema);
export const TestimonialModel = getModel<ITestimonialDoc>("Testimonial", TestimonialSchema);
export const SiteSettingsModel = getModel<ISiteSettingsDoc>("SiteSettings", SiteSettingsSchema);
export const SkillCategoryModel = getModel<ISkillCategoryDoc>(
  "SkillCategory",
  SkillCategorySchema,
);
