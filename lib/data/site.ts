import type { ProfileStat, SiteConfig } from "@/lib/types/portfolio";
import { projects } from "./projects";

/**
 * Source-of-truth profile configuration for Dev Shah.
 * Update live contact URLs and resume PDF path here when ready to publish.
 */
export const siteConfig: SiteConfig = {
  name: "Dev Shah",
  monogram: "DS",
  role: "Software Engineer · Full Stack Developer · Technology Consultant",
  headline: "Turning ambitious ideas into dependable software products.",
  intro:
    "Software Engineer and Full Stack Developer with ~3 years of experience building scalable web applications, backend systems, real-time features, payment integrations, cloud-integrated platforms, and AI-powered digital products.",
  location: "India",
  timezone: "IST · Working Worldwide",
  availability: {
    mode: "consulting_and_roles",
    label: "Available for new projects & senior roles",
    detail:
      "Open to product consulting engagements with startups and businesses, as well as full-time Software Engineer and Full Stack Developer opportunities.",
    isAcceptingWork: true,
  },
  experiencePlaceholder: {
    displayValue: "~3 Years",
    label: "Professional experience",
    note: "Approximately 3 years of software engineering and full-stack product development experience.",
    isVerified: true,
  },
  responseTimeNote:
    "Share your project scope, target timeline, or role details—every enquiry receives a direct, thoughtful follow-up.",
  resumeUrl: null, // Drop PDF at public/resume.pdf and change to "/resume.pdf"
  resumeUpdatedLabel: "Request the latest PDF resume directly or attach public/resume.pdf.",
  siteUrl: "https://example.com",
  contacts: {
    email: null, // e.g. "dev@yourdomain.com"
    emailPlaceholder: "",
    linkedin: "https://www.linkedin.com/in/dev-shah-56ba60218",
    github: "https://github.com/devshah17",
    instagram: "https://www.instagram.com/itzzzdev_",
    x: "https://x.com/devsh17_",
    whatsapp: null, // e.g. "https://wa.me/91XXXXXXXXXX"
    calendly: null, // e.g. "https://cal.com/your-handle"
  },
  copyrightName: "Dev Shah",
};

export const professionalSummaryParagraphs = [
  "I am a Software Engineer and Full Stack Developer specializing in building scalable web applications, backend systems, cloud-integrated platforms, and AI-powered digital products.",
  "My primary expertise is in the JavaScript ecosystem, including React.js, Next.js, Node.js, Express.js, MongoDB, and SQL/NoSQL databases.",
  "I have experience building end-to-end applications, integrating third-party APIs, developing real-time functionality, implementing payment integrations, and working with cloud infrastructure and CI/CD pipelines.",
  "My interests include software architecture, scalable application development, AI integrations, cloud technologies, and technology consulting.",
] as const;

export const profileStats: ProfileStat[] = [
  {
    id: "experience",
    value: "~3 yrs",
    label: "Software Engineering",
    detail: "End-to-end full-stack delivery across web, API & cloud",
  },
  {
    id: "solutions",
    value: String(projects.length).padStart(2, "0"),
    label: "Featured Case Studies",
    detail: "AI products, PWA marketplace, finance, automotive & real-time",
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
      "I build complete software products end to end—connecting polished interfaces with resilient APIs, well-modeled databases, and cloud delivery.",
  },
  {
    index: "02",
    title: "Business clarity before code",
    description:
      "Every architectural choice maps back to business goals, user workflows, maintainability, and practical delivery timelines.",
  },
  {
    index: "03",
    title: "Built for real-time reliability",
    description:
      "From Stripe payments and third-party APIs to Socket.IO updates and CI/CD pipelines, systems are engineered to handle real usage calmly.",
  },
  {
    index: "04",
    title: "Practical AI, measurable value",
    description:
      "Integrating OpenAI and Google Gemini thoughtfully with structured workflows, clear UX, and dependable fallbacks.",
  },
] as const;

export const audienceTracks = {
  businessClients: {
    eyebrow: "For Startups & Consulting Clients",
    title: "A technical partner who builds complete products",
    summary:
      "From scoping and architecture to launch and iteration, I help turn business requirements into scalable web platforms, payment flows, and AI-powered tools.",
    points: [
      "End-to-end web products using React.js, Next.js, Node.js, and Express.js",
      "Third-party APIs, Google Cloud Maps, Stripe payments & real-time chat",
      "Practical OpenAI & Google Gemini integrations tailored to your workflow",
      "Cloud deployment and CI/CD pipelines across Azure, AWS, and Google Cloud",
    ],
    ctaLabel: "Start a Project Conversation",
    ctaHref: "/contact",
  },
  engineeringLeaders: {
    eyebrow: "For Recruiters & Engineering Managers",
    title: "Full-stack depth across frontend, backend & cloud",
    summary:
      "Approximately 3 years of hands-on engineering across the JavaScript ecosystem, Python, SQL/NoSQL data stores, real-time systems, and modern DevOps workflows.",
    points: [
      "Strong command of JavaScript, TypeScript, React.js, Next.js & Redux Toolkit",
      "Backend services with Node.js, Express.js, REST APIs, GraphQL & Socket.IO",
      "Data modeling across MongoDB, PostgreSQL, MySQL, Azure Cosmos DB & Redis",
      "Containerized delivery with Docker, Kubernetes, Jenkins & Azure DevOps",
    ],
    ctaLabel: "Explore Selected Case Studies",
    ctaHref: "/projects",
  },
} as const;
