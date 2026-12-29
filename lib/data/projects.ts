import type { ProjectItem } from "@/lib/types/portfolio";

/**
 * Verified project portfolio matching Dev Shah's source-of-truth profile.
 * Add liveUrl, repoUrl, and any verified outcomes once ready to publish publicly.
 */
export const projects: ProjectItem[] = [
  {
    slug: "ai-trip-planner",
    index: "01",
    name: "AI Trip Planner",
    category: "AI Systems",
    industry: "Travel & Consumer AI",
    summary:
      "AI-powered travel planning application built with React, Node.js, MongoDB, and Google Cloud Maps integration to turn traveler preferences into mapped, day-by-day itineraries.",
    visualTheme: "trip-planner",
    statusLabel: "AI + Maps",
    role: "Full Stack Developer",
    contributionSummary:
      "Built the end-to-end trip planning workflow combining React itinerary interfaces, Node.js backend services, MongoDB persistence, and Google Cloud Maps integration.",
    isContributionEditable: false,
    techStack: ["React.js", "Node.js", "MongoDB", "Google Cloud Maps"],
    highlights: [
      "Turns travel preferences into structured, day-by-day trip schedules",
      "Integrates Google Cloud Maps for spatial visualization and route context",
      "Saves and manages personalized itineraries reliably in MongoDB",
    ],
    problem:
      "Travelers juggling destination notes across scattered tabs and raw text suggestions struggle to visualize where stops sit geographically or keep a coherent schedule.",
    approach:
      "Paired an interactive React planner with Node.js orchestration, MongoDB storage, and Google Cloud Maps so generated itineraries stay organized, navigable, and easy to revisit.",
    challenges: [
      {
        title: "Synchronizing generated schedules with map locations",
        challenge:
          "AI-suggested places must resolve reliably to real geographic coordinates without breaking map views or day groupings.",
        solution:
          "Separated itinerary generation from Google Cloud Maps lookup and handled unresolved places gracefully inside the day list.",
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
        label: "Mapping & Places",
        layer: "Google Cloud Maps",
        detail: "Location resolution, pins, and spatial journey context.",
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
    index: "02",
    name: "AI Chatbot",
    category: "AI Systems",
    industry: "Conversational AI",
    summary:
      "Conversational AI application integrating both OpenAI and Google Gemini APIs, built with React, Node.js, and MongoDB for persistent, multi-session dialogue.",
    visualTheme: "ai-chatbot",
    statusLabel: "OpenAI + Gemini",
    role: "Full Stack Developer",
    contributionSummary:
      "Engineered the conversational UI, backend orchestration integrating OpenAI API and Google Gemini API, and MongoDB conversation history management.",
    isContributionEditable: false,
    techStack: ["React.js", "Node.js", "MongoDB", "OpenAI API", "Google Gemini API"],
    highlights: [
      "Dual-provider AI architecture supporting both OpenAI and Google Gemini APIs",
      "Persistent conversation threads stored cleanly in MongoDB",
      "Responsive React chat workspace with dependable error and retry handling",
    ],
    problem:
      "Locking a conversational product to a single AI provider creates fragility around availability, capability differences, and changing API pricing.",
    approach:
      "Abstracted both OpenAI and Google Gemini API integrations behind a unified Node.js service layer, storing thread history consistently in MongoDB while keeping the React UI clean and responsive.",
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
    slug: "ai-service-marketplace",
    index: "03",
    name: "AI Service Marketplace",
    category: "Full Stack Platform",
    industry: "Marketplace & Payments",
    summary:
      "Progressive Web Application (PWA) featuring Stripe payment integration, real-time chat between buyers and providers, and structured state management with Redux Toolkit.",
    visualTheme: "marketplace",
    statusLabel: "PWA · Stripe · Chat",
    role: "Full Stack Developer",
    contributionSummary:
      "Built the Progressive Web Application experience, Stripe checkout and payment flow, real-time chat messaging, and Redux Toolkit state architecture.",
    isContributionEditable: false,
    techStack: ["React.js", "Redux Toolkit", "PWA", "Stripe", "Real-time Chat", "Node.js"],
    highlights: [
      "Installable Progressive Web Application (PWA) optimized across desktop and mobile",
      "End-to-end Stripe payment integration for seamless marketplace transactions",
      "Real-time chat keeping service buyers and providers connected inside the platform",
      "Centralized Redux Toolkit state keeping listings, chat, and checkout synchronized",
    ],
    problem:
      "Service marketplaces lose momentum when users have to jump off-platform to message providers or settle payments—especially on mobile browsers where slow apps cause drop-off.",
    approach:
      "Delivered an installable PWA uniting discovery, real-time chat, and Stripe payments in one cohesive workflow managed predictably with Redux Toolkit.",
    challenges: [
      {
        title: "Coordinating live chat alongside payment status",
        challenge:
          "Buyers and providers need immediate clarity as bookings move from inquiry to paid order without stale UI.",
        solution:
          "Centralized booking, notification, and messaging slices in Redux Toolkit driven by real-time updates and verified Stripe status.",
      },
      {
        title: "Mobile-first reliability as a PWA",
        challenge:
          "Users on mobile expect app-like responsiveness without installing from an app store.",
        solution:
          "Implemented PWA manifest and responsive layouts so the marketplace installs cleanly and stays fast on smaller screens.",
      },
    ],
    architecture: [
      {
        id: "pwa",
        label: "Installable PWA Client",
        layer: "React.js + Redux Toolkit",
        detail: "Marketplace browsing, booking views, and synchronized client state.",
      },
      {
        id: "chat",
        label: "Real-Time Messaging",
        layer: "WebSockets / Socket.IO",
        detail: "Direct in-app chat connecting buyers and service providers instantly.",
      },
      {
        id: "payments",
        label: "Checkout & Billing",
        layer: "Stripe Payments",
        detail: "Secure payment flow with verified transaction state updates.",
      },
      {
        id: "api",
        label: "Marketplace Services",
        layer: "Node.js API",
        detail: "Coordinates listings, user roles, orders, and payment confirmations.",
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
    slug: "expense-tracker",
    index: "04",
    name: "Expense Tracker",
    category: "FinTech Utility",
    industry: "Financial Management",
    summary:
      "Full-stack financial management application built with Next.js, Node.js, and MongoDB for effortless expense logging, categorization, and spending visibility.",
    visualTheme: "expense-tracker",
    statusLabel: "Next.js · MongoDB",
    role: "Full Stack Developer",
    contributionSummary:
      "Developed the full-stack financial workspace using Next.js, Node.js backend APIs, and MongoDB persistence for clean categorization and reporting.",
    isContributionEditable: false,
    techStack: ["Next.js", "Node.js", "MongoDB"],
    highlights: [
      "Clean full-stack workflow using Next.js and Node.js APIs backed by MongoDB",
      "Simple income and expense categorization for clear monthly visibility",
      "Responsive dashboard tailored for quick everyday tracking on desktop and mobile",
    ],
    problem:
      "Tracking day-to-day income and spending across spreadsheets quickly breaks down on mobile, while overly complex finance apps obscure simple budgeting decisions.",
    approach:
      "Built a focused, fast full-stack application with Next.js, Node.js, and MongoDB prioritizing effortless entry, accurate category rollups, and clear monthly summaries.",
    challenges: [
      {
        title: "Keeping financial summaries exact",
        challenge:
          "Floating-point calculations can introduce rounding discrepancies across category totals.",
        solution:
          "Normalized monetary entries cleanly and aggregated totals deterministically on the backend.",
      },
      {
        title: "Instant clarity after every entry",
        challenge:
          "Adding or editing an expense must reflect immediately across monthly dashboards.",
        solution:
          "Structured MongoDB queries around user, date range, and category for snappy reloads and updates.",
      },
    ],
    architecture: [
      {
        id: "ui",
        label: "Financial Dashboard",
        layer: "Next.js",
        detail: "Fast entry workflows, searchable ledger, and clear spending views.",
      },
      {
        id: "api",
        label: "Transaction Services",
        layer: "Node.js",
        detail: "Validation, CRUD operations, and monthly summary aggregation.",
      },
      {
        id: "db",
        label: "Ledger Database",
        layer: "MongoDB",
        detail: "Indexed transaction records organized by user, date, and category.",
      },
    ],
    codeSnippet: {
      filename: "currency-precision.ts",
      language: "typescript",
      caption: "Minor-unit math prevents rounding drift in financial totals.",
      code: `export function toMinorUnits(amount: number): number {
  return Math.round(amount * 100);
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "hercules-car-dealership",
    index: "05",
    name: "Hercules Car Dealership Platform",
    category: "Commerce & Operations",
    industry: "Automotive Retail",
    summary:
      "Automotive dealership platform engineered with React, Next.js, Node.js, Azure Cosmos DB, and MongoDB for structured inventory discovery and customer enquiries.",
    visualTheme: "car-dealership",
    statusLabel: "Cosmos DB · Next.js",
    role: "Full Stack Developer",
    contributionSummary:
      "Delivered the dealership web platform across React, Next.js, Node.js APIs, Azure Cosmos DB, and MongoDB for vehicle catalog browsing and buyer enquiries.",
    isContributionEditable: false,
    techStack: ["React.js", "Next.js", "Node.js", "Azure Cosmos DB", "MongoDB"],
    highlights: [
      "Hybrid document architecture leveraging Azure Cosmos DB and MongoDB",
      "SEO-friendly Next.js showroom and responsive React inventory browsing",
      "Streamlined vehicle specifications and direct buyer enquiry flows",
    ],
    problem:
      "Car buyers browse inventory and compare trims online before stepping into a showroom. Slow, cluttered dealership sites lose qualified buyer enquiries early.",
    approach:
      "Engineered a clean, fast digital showroom with Next.js and React backed by Node.js services, Azure Cosmos DB, and MongoDB so vehicle listings load quickly and enquiries flow cleanly.",
    challenges: [
      {
        title: "Structuring multi-attribute vehicle inventory",
        challenge:
          "Vehicles vary across make, model, trim, year, and specs—requiring flexible yet fast querying.",
        solution:
          "Modeled catalog documents cleanly for Azure Cosmos DB and MongoDB with deliberate query indexes.",
      },
      {
        title: "Balancing rich vehicle imagery with speed",
        challenge:
          "High-resolution automotive photos can weigh down mobile browsing if loaded carelessly.",
        solution:
          "Used Next.js optimization patterns and clean responsive layouts to preserve both clarity and responsiveness.",
      },
    ],
    architecture: [
      {
        id: "showroom",
        label: "Dealership Showroom",
        layer: "React.js + Next.js",
        detail: "Searchable vehicle catalog, specification pages, and buyer enquiry flow.",
      },
      {
        id: "api",
        label: "Inventory API",
        layer: "Node.js",
        detail: "Serves vehicle listings, filtering rules, and customer lead submissions.",
      },
      {
        id: "db",
        label: "Cloud Document Data",
        layer: "Azure Cosmos DB & MongoDB",
        detail: "Scalable storage for vehicle catalogs, metadata, and dealership enquiries.",
      },
    ],
    codeSnippet: {
      filename: "inventory-query.ts",
      language: "typescript",
      caption: "Structured vehicle filter contract powering fast dealership search.",
      code: `export interface VehicleQuery {
  make?: string;
  bodyStyle?: string;
  minYear?: number;
  maxPrice?: number;
}`,
    },
    links: { liveUrl: null, repoUrl: null },
    featured: true,
  },
  {
    slug: "realtime-social-app",
    index: "06",
    name: "Real-time Social Application",
    category: "Real-time App",
    industry: "Social & Live Location",
    summary:
      "Interactive social application featuring real-time functionality and live location sharing powered by Socket.IO for instant, bidirectional user updates.",
    visualTheme: "social-app",
    statusLabel: "Socket.IO · Live Location",
    role: "Full Stack Developer",
    contributionSummary:
      "Implemented real-time messaging, feed interactions, and live location sharing using Socket.IO and WebSockets across the frontend and backend.",
    isContributionEditable: false,
    techStack: ["Socket.IO", "WebSockets", "React.js", "Node.js", "MongoDB"],
    highlights: [
      "Real-time updates powered by Socket.IO for immediate social interaction",
      "Live location sharing allowing connected users to stay updated instantaneously",
      "Smooth bidirectional communication engineered for active multi-user sessions",
    ],
    problem:
      "Social and location-aware apps break down when relying on manual page refreshes or slow polling—interactions feel stale and live positions lag behind reality.",
    approach:
      "Built an event-driven architecture on Socket.IO and WebSockets paired with React.js, Node.js, and MongoDB so social interactions and live location updates arrive smoothly in real time.",
    challenges: [
      {
        title: "Streaming live location updates cleanly",
        challenge:
          "Frequent coordinate broadcasts can overwhelm clients or clutter rooms if scoped carelessly.",
        solution:
          "Scoped Socket.IO rooms per session/group and broadcast concise location payloads cleanly on change.",
      },
      {
        title: "Handling reconnects and active state",
        challenge:
          "Mobile users switching networks drop connections temporarily during active sessions.",
        solution:
          "Designed event listeners with clean connection lifecycle handling so feeds and location views re-sync reliably.",
      },
    ],
    architecture: [
      {
        id: "client",
        label: "Live Social Client",
        layer: "React.js",
        detail: "Social feed, live interaction cues, and real-time location sharing view.",
      },
      {
        id: "realtime",
        label: "Event & Presence Layer",
        layer: "Socket.IO / WebSockets",
        detail: "Low-latency rooms, activity broadcasts, and live coordinate streams.",
      },
      {
        id: "api",
        label: "Backend Runtime",
        layer: "Node.js",
        detail: "Manages connected sockets, session rooms, and API routes.",
      },
      {
        id: "db",
        label: "Social Store",
        layer: "MongoDB",
        detail: "Persists user profiles, posts, and conversation records.",
      },
    ],
    codeSnippet: {
      filename: "location-socket.ts",
      language: "typescript",
      caption: "Room-scoped Socket.IO broadcast for live location sharing updates.",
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
];

export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((project) => project.category))),
] as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
