import type { ServiceItem } from "@/lib/types/portfolio";

export const services: ServiceItem[] = [
  {
    id: "full-stack",
    slug: "full-stack-development",
    index: "01",
    title: "Custom Web Platforms",
    shortTitle: "Web Platforms",
    summary:
      "Flagship web applications, SaaS products, and internal portals designed, built, and launched end to end.",
    description:
      "I take products from initial concept to launch—uniting refined user experience, dependable backend logic, database design, and cloud deployment under one accountable partner.",
    icon: "layers",
    tags: ["Next.js", "React", "Node.js", "MongoDB", "SQL"],
    deliverables: [
      "Customer-facing web application tailored to your brand",
      "Secure user accounts, roles, and admin workflows",
      "Scalable database design and dependable backend APIs",
      "Production hosting, deployment setup, and launch handover",
    ],
    idealFor: [
      "Founders turning a validated idea into a market-ready product",
      "Businesses replacing spreadsheets or fragmented tools",
      "Teams needing a reliable lead to ship a major release",
    ],
    outcomes: [
      "Faster time to market with zero hand-off friction",
      "Cohesive experience across desktop, tablet, and mobile",
      "Clean foundation future engineers can extend effortlessly",
    ],
    engagementModel: "Fixed-scope build · Retainer · Embedded senior engineer",
  },
  {
    id: "frontend",
    slug: "frontend-architecture",
    index: "02",
    title: "Product UI & Frontend Systems",
    shortTitle: "Product UI",
    summary:
      "Fast, responsive, conversion-focused interfaces and reusable design systems that elevate customer trust.",
    description:
      "First impressions win clients and keep users engaged. I craft accessible, high-speed interfaces that feel effortless across every screen while staying modular behind the scenes.",
    icon: "layout",
    tags: ["React", "Next.js", "TypeScript", "Design Systems", "Redux Toolkit"],
    deliverables: [
      "Bespoke responsive UI aligned to your visual identity",
      "Reusable component library for faster future updates",
      "Smooth interactions, mobile polish, and accessibility care",
      "Core Web Vitals and loading-speed optimization",
    ],
    idealFor: [
      "Brands upgrading a dated or template-looking web presence",
      "SaaS products simplifying dense dashboards and workflows",
      "Teams standardizing UI consistency across multiple apps",
    ],
    outcomes: [
      "Higher customer trust and clearer conversion journeys",
      "Consistent visual quality on phones, tablets, and desktops",
      "Snappy load times that support SEO and retention",
    ],
    engagementModel: "Redesign sprint · Design system · Feature delivery",
  },
  {
    id: "backend",
    slug: "backend-api-engineering",
    index: "03",
    title: "Backend & API Engineering",
    shortTitle: "Backend & APIs",
    summary:
      "Reliable APIs, business logic, and data foundations powering web apps, mobile products, and partner integrations.",
    description:
      "Strong products depend on calm, dependable systems behind the screen. I design clear APIs, third-party integrations, and database architectures built for accuracy and long-term growth.",
    icon: "server",
    tags: ["Node.js", "Express.js", "REST APIs", "GraphQL", "MongoDB", "SQL"],
    deliverables: [
      "Clean, well-documented REST or GraphQL API layers",
      "Database design across MongoDB, MySQL, PostgreSQL, Azure Cosmos DB & Redis",
      "Stripe payment, Google Cloud Maps, email, and third-party API integrations",
      "Real-time WebSocket / Socket.IO communication and reliability hardening",
    ],
    idealFor: [
      "Marketplaces and multi-role business platforms",
      "Mobile apps requiring a shared, scalable backend",
      "Growing systems outgrowing ad-hoc scripts or legacy code",
    ],
    outcomes: [
      "Fewer production surprises and cleaner data integrity",
      "Seamless connections across your business tools",
      "Confidence as user volume and feature scope expand",
    ],
    engagementModel: "API build · Systems integration · Refactor & hardening",
  },
  {
    id: "ai-integration",
    slug: "ai-integration-automation",
    index: "04",
    title: "AI Solutions & Automation",
    shortTitle: "AI & Automation",
    summary:
      "Practical AI assistants, smart intake flows, and workflow automation built with modern AI tools like Claude, OpenAI, Gemini, and more.",
    description:
      "Turn repetitive work into streamlined experiences. I embed generative AI directly into your product or operations with clear guardrails, reliable outputs, and intuitive user interfaces.",
    icon: "sparkles",
    tags: ["Claude", "OpenAI", "Gemini", "Workflow Automation"],
    deliverables: [
      "Custom chat assistants, planners, and smart search features",
      "Automated document triage, drafting, and lead qualification",
      "Reliable output checks and graceful fallback experiences",
      "Cost- and latency-aware rollout with clear monitoring",
    ],
    idealFor: [
      "Businesses looking to automate high-effort manual workflows",
      "Products adding meaningful AI copilots for customers",
      "Teams moving past fragile demos into production quality",
    ],
    outcomes: [
      "Hours saved on repetitive support, planning, and operations",
      "Dependable AI features customers actually enjoy using",
      "Controlled operating costs and predictable behavior",
    ],
    engagementModel: "AI prototype · Production feature · Process automation",
  },
  {
    id: "cloud-devops",
    slug: "cloud-infrastructure-devops",
    index: "05",
    title: "Cloud Delivery & DevOps",
    shortTitle: "Cloud & DevOps",
    summary:
      "Dependable cloud hosting, containerization, and automated releases across Azure, AWS, and Google Cloud.",
    description:
      "Launching smoothly—and updating safely every week—gives teams a lasting edge. I streamline deployment pipelines, staging environments, and cloud setups sized for your real needs.",
    icon: "cloud",
    tags: ["Azure", "AWS", "Google Cloud", "Docker", "Jenkins", "Azure DevOps"],
    deliverables: [
      "Automated build, test, and deployment pipelines",
      "Containerized environments for consistent local-to-prod runs",
      "Separate staging and production configuration hygiene",
      "Clear rollout, backup, and recovery documentation",
    ],
    idealFor: [
      "Teams ready to replace fragile manual deployments",
      "Products preparing for cloud migration or scale",
      "Organizations wanting predictable release cycles",
    ],
    outcomes: [
      "Faster, calmer releases with less downtime risk",
      "Right-sized cloud spend without unnecessary complexity",
      "Portable, repeatable infrastructure your team trusts",
    ],
    engagementModel: "Pipeline setup · Cloud setup · Ongoing advisory",
  },
  {
    id: "consulting",
    slug: "technical-consulting-architecture",
    index: "06",
    title: "Technology Consulting & Strategy",
    shortTitle: "Consulting",
    summary:
      "Clear architecture guidance, product scoping, and honest second opinions before you commit budget or time.",
    description:
      "Early technical choices shape every quarter that follows. I advise founders and engineering teams on choosing the right stack, sequencing a realistic roadmap, and resolving bottlenecks.",
    icon: "compass",
    tags: ["Product Strategy", "Architecture", "Technical Discovery", "Roadmapping"],
    deliverables: [
      "Plain-English product blueprint and phased delivery plan",
      "Build-vs-buy analysis and technology recommendations",
      "Codebase, performance, and scalability audit",
      "Ongoing senior technical guidance alongside your team",
    ],
    idealFor: [
      "Non-technical founders planning their first software build",
      "Businesses evaluating vendors or scaling an existing app",
      "Leaders wanting pragmatic guidance without sales fluff",
    ],
    outcomes: [
      "Avoid costly rework by getting the foundation right early",
      "Confident alignment between business goals and engineering",
      "A clear, actionable plan ready for execution",
    ],
    engagementModel: "Advisory retainer · Discovery sprint · Architecture review",
  },
];

export const engagementProcess = [
  {
    step: "01",
    title: "Conversation & Goals",
    duration: "Week 1",
    description:
      "We unpack your business goals, target audience, timeline, and current constraints so we solve the right problem from day one.",
  },
  {
    step: "02",
    title: "Plan & Blueprint",
    duration: "Alignment",
    description:
      "You receive a clear roadmap, system design, and milestone breakdown in plain language—no surprise scope or hidden complexity.",
  },
  {
    step: "03",
    title: "Design & Build",
    duration: "Iterative",
    description:
      "Progress ships in visible, working stages you can review and test early—keeping quality high and decisions collaborative.",
  },
  {
    step: "04",
    title: "Launch & Support",
    duration: "Handover",
    description:
      "Smooth cloud deployment, thorough checks, clean documentation, and optional ongoing support as your product grows.",
  },
] as const;
