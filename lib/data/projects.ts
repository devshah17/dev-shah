import type { ProjectItem } from "@/lib/types/portfolio";

/**
 * Verified project portfolio combining Selected Projects and Professional Experience
 * from Dev_Shah_CV_Modern.docx (8 case studies total).
 * Add liveUrl, repoUrl, and any verified outcomes once ready to publish publicly.
 */
export const projects: ProjectItem[] = [
  {
    slug: "ai-service-marketplace",
    index: "01",
    name: "AI Service Marketplace",
    category: "Full Stack Platform",
    industry: "Marketplace & Payments",
    summary:
      "Two-sided marketplace architected and built with AI-powered recommendations, Stripe payments, real-time chat, and Redux Toolkit state management using React, Node.js, PostgreSQL, and MUI.",
    visualTheme: "marketplace",
    statusLabel: "AI · Stripe · PostgreSQL",
    role: "Software Engineer · Gateway Group of Companies",
    contributionSummary:
      "Architected and built the two-sided marketplace end-to-end — combining AI-powered recommendations, Stripe checkout and payments, real-time chat, and centralized Redux Toolkit state management on React, Node.js, PostgreSQL, and MUI.",
    isContributionEditable: false,
    techStack: [
      "React.js",
      "Node.js",
      "PostgreSQL",
      "Redux Toolkit",
      "MUI",
      "Stripe",
      "Real-time Chat",
      "PWA",
    ],
    highlights: [
      "Two-sided marketplace connecting buyers and service providers with AI-powered recommendations",
      "End-to-end Stripe payment integration for secure marketplace transactions",
      "Real-time chat keeping inquiries, updates, and bookings inside the platform",
      "Centralized Redux Toolkit state management paired with MUI and PostgreSQL",
    ],
    problem:
      "Service marketplaces lose momentum when users have to jump off-platform to message providers, browse irrelevant listings, or settle payments manually.",
    approach:
      "Architected a unified two-sided platform uniting AI-powered recommendations, real-time chat, and Stripe payments on React, MUI, Node.js, and PostgreSQL with Redux Toolkit coordinating client state.",
    challenges: [
      {
        title: "Coordinating live chat alongside payment status",
        challenge:
          "Buyers and providers need immediate clarity as bookings move from inquiry to paid order without stale UI.",
        solution:
          "Centralized booking, notification, and messaging slices in Redux Toolkit driven by real-time updates and verified Stripe status.",
      },
      {
        title: "Relational integrity across two-sided workflows",
        challenge:
          "Listings, users, recommendations, messages, and payment states must stay strictly consistent across both sides of the marketplace.",
        solution:
          "Modeled transactional entities in PostgreSQL behind structured Node.js APIs with clear status transitions.",
      },
    ],
    architecture: [
      {
        id: "ui",
        label: "Two-Sided Client",
        layer: "React.js + MUI + Redux Toolkit",
        detail: "Installable responsive UI managing listings, chat, and synchronized checkout state.",
      },
      {
        id: "chat",
        label: "Real-Time Messaging",
        layer: "Real-time Chat",
        detail: "Direct in-app messaging connecting buyers and service providers instantly.",
      },
      {
        id: "payments",
        label: "Checkout & Billing",
        layer: "Stripe Payments",
        detail: "Secure payment flow with verified transaction state updates.",
      },
      {
        id: "db",
        label: "Transactional Data",
        layer: "Node.js API + PostgreSQL",
        detail: "Coordinates listings, AI recommendations, user roles, orders, and payment records.",
      },
    ],
    codeSnippet: {
      filename: "booking-flow.ts",
      language: "typescript",
      caption: "Explicit booking lifecycle connecting chat inquiries with verified Stripe payments.",
      code: `export type BookingStatus =
  | "inquiry"
  | "awaiting_payment"
  | "paid"
  | "in_progress"
  | "completed";`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "realtime-social-app",
    index: "02",
    name: "Real-time Social Application",
    category: "Real-time App",
    industry: "Social & Live Location",
    summary:
      "Community social platform featuring live location tracking and real-time chat via Socket.IO, delivered end-to-end with React, Node.js, MySQL, and Redux Toolkit.",
    visualTheme: "social-app",
    statusLabel: "Socket.IO · MySQL",
    role: "Software Engineer · Gateway Group of Companies",
    contributionSummary:
      "Developed live location tracking, real-time chat via Socket.IO, and community features end-to-end across React, Node.js, MySQL, and Redux Toolkit.",
    isContributionEditable: false,
    techStack: ["React.js", "Node.js", "MySQL", "Redux Toolkit", "Socket.IO", "WebSockets"],
    highlights: [
      "Live location tracking powered by Socket.IO for instant spatial updates",
      "Real-time chat and community features built end-to-end",
      "Predictable state synchronization across React and Redux Toolkit backed by MySQL",
    ],
    problem:
      "Social and location-aware platforms break down when relying on manual refreshes or slow polling—messages lag and live positions fall out of sync.",
    approach:
      "Built an event-driven architecture on Socket.IO paired with React, Redux Toolkit, Node.js, and MySQL so community interactions, chat, and live locations update smoothly in real time.",
    challenges: [
      {
        title: "Streaming live location updates cleanly",
        challenge:
          "Frequent coordinate broadcasts can overwhelm clients or clutter rooms if scoped carelessly.",
        solution:
          "Scoped Socket.IO rooms per session/group and broadcast concise location payloads cleanly on change.",
      },
      {
        title: "Keeping real-time chat and UI state consistent",
        challenge:
          "Active community sessions drop and reconnect frequently on mobile networks.",
        solution:
          "Wired Socket.IO lifecycle events cleanly into Redux Toolkit slices backed by MySQL persistence so threads re-sync reliably.",
      },
    ],
    architecture: [
      {
        id: "client",
        label: "Live Social Client",
        layer: "React.js + Redux Toolkit",
        detail: "Community views, live chat threads, and real-time location tracking UI.",
      },
      {
        id: "realtime",
        label: "Event & Presence Layer",
        layer: "Socket.IO / WebSockets",
        detail: "Low-latency rooms, chat delivery, and live coordinate streams.",
      },
      {
        id: "api",
        label: "Backend Runtime",
        layer: "Node.js",
        detail: "Manages connected sockets, session rooms, and community REST APIs.",
      },
      {
        id: "db",
        label: "Relational Store",
        layer: "MySQL",
        detail: "Persists user profiles, community records, and chat history.",
      },
    ],
    codeSnippet: {
      filename: "location-socket.ts",
      language: "typescript",
      caption: "Room-scoped Socket.IO broadcast for live location tracking updates.",
      code: `socket.on("location:update", ({ roomId, lat, lng }) => {
  socket.to(roomId).emit("location:changed", {
    userId: socket.id,
    lat,
    lng,
  });
});`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "ai-trip-planner",
    index: "03",
    name: "AI Trip Planner",
    category: "AI Systems",
    industry: "Travel & Consumer AI",
    summary:
      "AI-powered trip planner with intelligent location discovery and personalised itinerary generation, built using React.js, Node.js, MongoDB, and Google Maps API.",
    visualTheme: "trip-planner",
    statusLabel: "AI · Google Maps",
    role: "Full-Stack Software Engineer",
    contributionSummary:
      "Built the end-to-end trip planning workflow combining React.js itinerary interfaces, Node.js backend services, MongoDB persistence, and Google Maps API integration.",
    isContributionEditable: false,
    techStack: ["React.js", "Node.js", "MongoDB", "Google Maps API"],
    highlights: [
      "Intelligent location discovery paired with personalised day-by-day itineraries",
      "Integrates Google Maps API for spatial visualization and route context",
      "Saves and manages generated travel plans reliably in MongoDB",
    ],
    problem:
      "Travelers juggling destination notes across scattered tabs and raw text suggestions struggle to visualize where stops sit geographically or keep a coherent schedule.",
    approach:
      "Paired an interactive React.js planner with Node.js orchestration, MongoDB storage, and Google Maps API so generated itineraries stay organized, navigable, and easy to revisit.",
    challenges: [
      {
        title: "Synchronizing generated schedules with map locations",
        challenge:
          "AI-suggested places must resolve reliably to real geographic coordinates without breaking map views or day groupings.",
        solution:
          "Separated itinerary generation from Google Maps API lookup and handled unresolved places gracefully inside the day list.",
      },
      {
        title: "Keeping trip data editable across sessions",
        challenge:
          "Travelers expect changes to stops and preferences to persist seamlessly when returning later.",
        solution:
          "Stored structured day-by-day documents in MongoDB behind clean Node.js API endpoints.",
      },
    ],
    architecture: [
      {
        id: "client",
        label: "React Planner UI",
        layer: "React.js",
        detail: "Preference intake, daily itinerary cards, and interactive route view.",
      },
      {
        id: "maps",
        label: "Location Discovery",
        layer: "Google Maps API",
        detail: "Place resolution, map pins, and spatial journey context.",
      },
      {
        id: "api",
        label: "Planning Backend",
        layer: "Node.js API",
        detail: "Coordinates AI itinerary generation, validation, and map data.",
      },
      {
        id: "db",
        label: "Itinerary Storage",
        layer: "MongoDB",
        detail: "Stores saved trips, days, stops, and user preference snapshots.",
      },
    ],
    codeSnippet: {
      filename: "trip-schedule.ts",
      language: "typescript",
      caption: "Structured itinerary shape connecting generated stops with map coordinates.",
      code: `export interface TripStop {
  day: number;
  title: string;
  coordinates?: { lat: number; lng: number };
  notes: string;
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "ai-chatbot",
    index: "04",
    name: "AI Chat Bot",
    category: "AI Systems",
    industry: "Conversational AI",
    summary:
      "Real-time conversational chatbot integrating OpenAI and Gemini models on a scalable Node.js and MongoDB backend with a responsive React.js interface.",
    visualTheme: "ai-chatbot",
    statusLabel: "OpenAI · Gemini",
    role: "Full-Stack Software Engineer",
    contributionSummary:
      "Engineered the conversational UI, scalable Node.js backend integrating OpenAI API and Google Gemini API, and MongoDB conversation history management.",
    isContributionEditable: false,
    techStack: ["React.js", "Node.js", "MongoDB", "OpenAI API", "Google Gemini API"],
    highlights: [
      "Real-time conversational interface backed by both OpenAI and Google Gemini APIs",
      "Persistent multi-session conversation threads stored cleanly in MongoDB",
      "Scalable backend adapter simplifying model routing, retries, and error handling",
    ],
    problem:
      "Locking a conversational product to a single AI provider creates fragility around availability, capability differences, and evolving API pricing.",
    approach:
      "Abstracted both OpenAI and Google Gemini API integrations behind a unified Node.js service layer, storing thread history consistently in MongoDB while keeping the React.js UI responsive.",
    challenges: [
      {
        title: "Normalizing responses across OpenAI and Gemini",
        challenge:
          "Each model provider structures prompts, conversation roles, and error payloads differently.",
        solution:
          "Introduced a provider adapter in Node.js normalizing messages into one consistent contract for the React frontend.",
      },
      {
        title: "Preserving thread continuity",
        challenge:
          "Long multi-turn conversations need clean history storage and quick retrieval across reloads.",
        solution:
          "Indexed conversation threads and messages in MongoDB with clear session boundaries.",
      },
    ],
    architecture: [
      {
        id: "ui",
        label: "Chat Interface",
        layer: "React.js",
        detail: "Thread switcher, responsive composer, and real-time reply display.",
      },
      {
        id: "svc",
        label: "Model Orchestrator",
        layer: "Node.js",
        detail: "Unified service routing requests cleanly across AI providers.",
      },
      {
        id: "provider",
        label: "Dual AI Providers",
        layer: "OpenAI & Gemini APIs",
        detail: "Flexible integration layer supporting multiple conversational models.",
      },
      {
        id: "store",
        label: "Thread Persistence",
        layer: "MongoDB",
        detail: "Durable storage for multi-session conversation history.",
      },
    ],
    codeSnippet: {
      filename: "provider-adapter.ts",
      language: "typescript",
      caption: "Unified interface abstracting OpenAI and Google Gemini behind one contract.",
      code: `export type AiProvider = "openai" | "gemini";

export interface ChatRequest {
  provider: AiProvider;
  messages: { role: "user" | "assistant"; content: string }[];
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "expense-tracker",
    index: "05",
    name: "Expense Tracker",
    category: "FinTech Utility",
    industry: "Financial Management",
    summary:
      "Full-stack expense tracker built with Next.js, Node.js, and MongoDB featuring transaction tracking, expense splitting, and category-based financial reporting.",
    visualTheme: "expense-tracker",
    statusLabel: "Next.js · MongoDB",
    role: "Full-Stack Software Engineer",
    contributionSummary:
      "Developed the full-stack financial application using Next.js, Node.js APIs, and MongoDB covering transaction logging, expense splitting, and category-based reporting.",
    isContributionEditable: false,
    techStack: ["Next.js", "Node.js", "MongoDB"],
    highlights: [
      "Transaction tracking with quick income and expense logging",
      "Built-in expense splitting for shared group and household bills",
      "Category-based financial reporting powered by clean MongoDB aggregations",
    ],
    problem:
      "Tracking day-to-day income, shared expenses, and spending categories across spreadsheets breaks down quickly on mobile and hides clear monthly trends.",
    approach:
      "Built a focused full-stack application with Next.js, Node.js, and MongoDB prioritizing effortless entry, accurate expense splits, and readable category-based reports.",
    challenges: [
      {
        title: "Keeping financial splits and summaries exact",
        challenge:
          "Floating-point calculations can introduce rounding discrepancies across split balances and category totals.",
        solution:
          "Normalized monetary entries cleanly into minor units and aggregated totals deterministically on the backend.",
      },
      {
        title: "Instant clarity after every entry",
        challenge:
          "Adding or editing an expense must reflect immediately across split balances and category reports.",
        solution:
          "Structured MongoDB queries around user, date range, and category for fast reloads and updates.",
      },
    ],
    architecture: [
      {
        id: "ui",
        label: "Financial Dashboard",
        layer: "Next.js",
        detail: "Transaction tracking, split breakdowns, and category-based report views.",
      },
      {
        id: "api",
        label: "Transaction Services",
        layer: "Node.js",
        detail: "Validation, split math, CRUD operations, and category reporting endpoints.",
      },
      {
        id: "db",
        label: "Ledger Database",
        layer: "MongoDB",
        detail: "Indexed transaction and split records organized by user, date, and category.",
      },
    ],
    codeSnippet: {
      filename: "currency-precision.ts",
      language: "typescript",
      caption: "Minor-unit math prevents rounding drift in splits and financial totals.",
      code: `export function toMinorUnits(amount: number): number {
  return Math.round(amount * 100);
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "healthcare-platform",
    index: "06",
    name: "Healthcare Platform",
    category: "Full Stack Platform",
    industry: "Healthcare Technology",
    summary:
      "Responsive healthcare web platform built across React, Vue.js, Ant Design, and Redux with REST API integrations powering centralised state management.",
    visualTheme: "healthcare-platform",
    statusLabel: "React · Vue.js · Redux",
    role: "Software Engineer · Gateway Group of Companies",
    contributionSummary:
      "Implemented responsive UI components across React, Vue.js, Ant Design, and Redux, integrating REST APIs to support centralised state management.",
    isContributionEditable: false,
    techStack: ["React.js", "Vue.js", "Ant Design", "Redux", "REST APIs"],
    highlights: [
      "Responsive component engineering spanning both React.js and Vue.js views",
      "Consistent interface design language powered by Ant Design",
      "REST API integrations wired cleanly into centralised Redux state management",
    ],
    problem:
      "Healthcare workflows demand calm, responsive, and dependable interfaces where multi-screen state stays accurate across dense clinical or administrative data.",
    approach:
      "Delivered modular, responsive UI components using React, Vue.js, and Ant Design backed by predictable REST API integrations and centralised Redux state.",
    challenges: [
      {
        title: "Consistency across React and Vue.js modules",
        challenge:
          "Different product modules evolved across frameworks while needing to feel like one cohesive healthcare application.",
        solution:
          "Standardized responsive layout patterns and Ant Design UI conventions across screens and API boundaries.",
      },
      {
        title: "Centralised state across interconnected views",
        challenge:
          "Updates triggered on one screen needed to propagate cleanly across dependent views without redundant network calls.",
        solution:
          "Integrated REST API responses through structured Redux state slices for reliable single-source updates.",
      },
    ],
    architecture: [
      {
        id: "ui",
        label: "Responsive Healthcare UI",
        layer: "React.js + Vue.js + Ant Design",
        detail: "Accessible, structured interface components tailored for daily workflows.",
      },
      {
        id: "state",
        label: "Centralised State",
        layer: "Redux",
        detail: "Predictable client state shared across multi-step views and forms.",
      },
      {
        id: "api",
        label: "Service Integration",
        layer: "REST APIs",
        detail: "Clean async integration connecting interface modules to platform data.",
      },
    ],
    codeSnippet: {
      filename: "api-state-slice.ts",
      language: "typescript",
      caption: "Structured async request state keeping healthcare UI feedback predictable.",
      code: `export interface ResourceState<T> {
  data: T | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "qa-web-application",
    index: "07",
    name: "Q&A Web Application",
    category: "Full Stack Platform",
    industry: "Knowledge & Community",
    summary:
      "Full-stack Q&A web application built with Node.js, React, MongoDB, and Bootstrap covering REST API development, database design, and responsive UI.",
    visualTheme: "qa-platform",
    statusLabel: "React · Node.js · MongoDB",
    role: "Associate Software Engineer · Gateway Group of Companies",
    contributionSummary:
      "Built core product features end-to-end using Node.js, React, MongoDB, and Bootstrap — spanning API development, database schema design, and responsive UI.",
    isContributionEditable: false,
    techStack: ["React.js", "Node.js", "MongoDB", "Bootstrap", "REST APIs"],
    highlights: [
      "Core Q&A workflows delivered end-to-end from API routes to responsive UI",
      "Clean MongoDB schema design supporting questions, answers, and metadata",
      "Shipped collaboratively using Git/GitHub version control and CI/CD pipelines",
    ],
    problem:
      "Growing teams and communities lose institutional answers when discussions stay buried inside chat threads instead of a searchable Q&A space.",
    approach:
      "Engineered core Q&A capabilities on Node.js, React, MongoDB, and Bootstrap with clear database modeling, dependable REST endpoints, and mobile-friendly layouts.",
    challenges: [
      {
        title: "Structuring questions and nested answers cleanly",
        challenge:
          "Q&A feeds must stay quick to query while supporting growing answer threads and metadata.",
        solution:
          "Designed normalized MongoDB collections and clean REST endpoints tailored to thread retrieval.",
      },
      {
        title: "Shipping consistently in a team pipeline",
        challenge:
          "Early-career feature delivery required tight collaboration across engineering, Git workflows, and product reviews.",
        solution:
          "Maintained modular components with Bootstrap and disciplined Git/GitHub pull requests wired into deployment pipelines.",
      },
    ],
    architecture: [
      {
        id: "ui",
        label: "Responsive Q&A Client",
        layer: "React.js + Bootstrap",
        detail: "Clean reading experience for posting questions, answers, and browsing threads.",
      },
      {
        id: "api",
        label: "Core REST API",
        layer: "Node.js",
        detail: "Handles question creation, answers, validation, and retrieval routes.",
      },
      {
        id: "db",
        label: "Document Schema",
        layer: "MongoDB",
        detail: "Structured storage for questions, answers, tags, and author references.",
      },
    ],
    codeSnippet: {
      filename: "qa-thread.ts",
      language: "typescript",
      caption: "Clear document contract linking questions with threaded answers.",
      code: `export interface QuestionThread {
  id: string;
  title: string;
  tags: string[];
  answerCount: number;
  createdAt: string;
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((project) => project.category))),
] as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
