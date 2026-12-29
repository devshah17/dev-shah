import type { ProfileStat, SiteConfig } from "@/lib/types/portfolio";
import { getPublicSiteUrl } from "@/lib/config/env";
import { projects } from "./projects";

/**
 * Source-of-truth profile configuration for Dev Shah.
 * Update live contact URLs and resume PDF path here when ready to publish.
 */
export const siteConfig: SiteConfig = {
  name: "Dev Shah",
  monogram: "DS",
  role: "Senior Software Engineer · Full-Stack Developer · Technology Consultant",
  headline: "Turning ambitious ideas into dependable software products.",
  intro:
    "Full-Stack Software Engineer with 4+ years of experience designing, building, and shipping scalable, secure web applications using React, Next.js, Node.js, TypeScript, and SQL/NoSQL databases — owning features end-to-end from architecture through CI/CD deployment.",
  location: "Ahmedabad, India",
  timezone: "IST · Working Worldwide",
  availability: {
    mode: "consulting_and_roles",
    label: "Available for new projects & senior roles",
    detail:
      "Open to product consulting engagements with startups and businesses, as well as Senior Software Engineer and Full-Stack technical leadership opportunities.",
    isAcceptingWork: true,
  },
  experiencePlaceholder: {
    displayValue: "4+ Years",
    label: "Professional experience",
    note: "4+ years of full-stack software engineering experience (Nov 2022 – Present), from Associate Software Engineer to Senior Software Engineer at Gateway Group of Companies.",
    isVerified: true,
  },
  responseTimeNote:
    "Share your project scope, target timeline, or role details—every enquiry receives a direct, thoughtful follow-up.",
  resumeUrl: null, // Drop PDF at public/resume.pdf and change to "/resume.pdf"
  resumeUpdatedLabel: "Request the latest PDF resume directly or email knshah9429@gmail.com.",
  siteUrl: getPublicSiteUrl(),
  contacts: {
    email: "knshah9429@gmail.com",
    emailPlaceholder: "knshah9429@gmail.com",
    linkedin: "https://www.linkedin.com/in/dev-shah-56ba60218",
    github: "https://github.com/devshah17",
    instagram: "https://www.instagram.com/itzzzdev_",
    x: "https://x.com/devsh17_",
    whatsapp: null, // Add "https://wa.me/91XXXXXXXXXX" when ready to publish publicly
    calendly: null, // e.g. "https://cal.com/your-handle"
  },
  copyrightName: "Dev Shah",
};

export const professionalSummaryParagraphs = [
  "Full-Stack Software Engineer with 4+ years of experience designing, building, and shipping scalable, secure web applications using React, Node.js, TypeScript, and SQL/NoSQL databases.",
  "I own features end-to-end — from architecture through deployment — across marketplace, real-time social, healthcare, Q&A, and AI-powered platforms.",
  "Alongside product engineering, I bring a strong track record in DevOps ownership and CI/CD automation with Docker, Jenkins, and Azure DevOps, paired with technical leadership and cross-functional collaboration.",
  "My interests include software architecture, scalable application development, AI integrations, cloud technologies, mentorship, and technology consulting.",
] as const;

export const profileStats: ProfileStat[] = [
  {
    id: "experience",
    value: "4+ yrs",
    label: "Software Engineering",
    detail: "Nov 2022 – Present · Gateway Group of Companies",
  },
  {
    id: "solutions",
    value: String(projects.length).padStart(2, "0"),
    label: "Featured Case Studies",
    detail: "Marketplace, social, healthcare, Q&A, finance & AI",
  },
  {
    id: "cloud",
    value: "03",
    label: "Cloud Ecosystems",
    detail: "Microsoft Azure, AWS & Google Cloud infrastructure",
  },
  {
    id: "expertise",
    value: "10",
    label: "Core Disciplines",
    detail: "From frontend architecture & real-time apps to DevOps & AI",
  },
];

export const coreExpertiseAreas = [
  "Full Stack Web Development",
  "Frontend Architecture",
  "Backend Engineering",
  "API Development & Integration",
  "Database Design",
  "Cloud Infrastructure",
  "DevOps & CI/CD",
  "AI Application Integration",
  "Real-time Application Development",
  "Technical Consulting",
] as const;

export const leadershipStrengths = [
  "Technical Leadership",
  "Cross-functional Collaboration",
  "Mentorship",
  "Stakeholder Communication",
] as const;

export const navItems = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "About", href: "/about", sectionId: "about" },
  { label: "Services", href: "/expertise", sectionId: "services" },
  { label: "Work", href: "/projects", sectionId: "work" },
  { label: "Insights", href: "/insights", sectionId: "insights" },
  { label: "Contact", href: "/contact", sectionId: "contact" },
] as const;

export const engineeringPrinciples = [
  {
    index: "01",
    title: "Complete product ownership",
    description:
      "I own features end-to-end—connecting polished interfaces with resilient APIs, well-modeled SQL/NoSQL databases, Docker containers, and CI/CD delivery.",
  },
  {
    index: "02",
    title: "Business clarity before code",
    description:
      "Every architectural choice maps back to stakeholder goals, user workflows, maintainability, and practical delivery timelines.",
  },
  {
    index: "03",
    title: "Built for real-time reliability",
    description:
      "From Stripe payments and REST APIs to Socket.IO live updates and Jenkins / Azure DevOps pipelines, systems are engineered to handle real usage calmly.",
  },
  {
    index: "04",
    title: "Practical AI & leadership",
    description:
      "Integrating modern AI tools and APIs (Claude, OpenAI, Gemini & more) thoughtfully while mentoring teammates and collaborating closely across engineering and product teams.",
  },
] as const;

export const audienceTracks = {
  businessClients: {
    eyebrow: "For Startups & Consulting Clients",
    title: "A technical partner who builds complete products",
    summary:
      "From scoping and architecture to launch and DevOps automation, I help turn business requirements into scalable web platforms, payment flows, and AI-powered tools.",
    points: [
      "End-to-end web products using React.js, Vue.js, Next.js, Node.js, and Express.js",
      "Two-sided marketplaces, Stripe payments, Google Maps API & real-time Socket.IO chat",
      "Practical AI integrations across Claude, OpenAI, Gemini & more tailored to your workflow",
      "Docker containerization and CI/CD pipelines across Azure DevOps, Jenkins & cloud",
    ],
    ctaLabel: "Start a Project Conversation",
    ctaHref: "/contact",
  },
  engineeringLeaders: {
    eyebrow: "For Recruiters & Engineering Managers",
    title: "4+ years across frontend, backend, DevOps & leadership",
    summary:
      "Proven progression from Associate Software Engineer to Senior Software Engineer at Gateway Group of Companies, delivering across marketplace, social, healthcare, and Q&A platforms.",
    points: [
      "Strong command of JavaScript, TypeScript, React.js, Vue.js, Next.js & Redux Toolkit",
      "Backend services with Node.js, Express.js, REST APIs, GraphQL & Socket.IO",
      "Data modeling across PostgreSQL, MySQL, MongoDB, Azure Cosmos DB & Redis",
      "DevOps ownership with Docker, Jenkins, Azure DevOps, CI/CD & cross-functional mentorship",
    ],
    ctaLabel: "Explore Selected Case Studies",
    ctaHref: "/projects",
  },
} as const;
