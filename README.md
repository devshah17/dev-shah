# Dev Shah — Senior Software Engineer & Technology Consultant

Personal portfolio and consulting website for **Dev Shah** (Senior Software Engineer · Full-Stack Developer · Technology Consultant, **4+ years**, Ahmedabad, India), built with **Next.js App Router (16.5)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Zustand**, **React Hook Form + Zod**, **Sonner**, **Framer Motion**, and **Mongoose** schemas ready for Phase 2 MongoDB persistence.

## Design & Themes

- **Two curated palettes** toggled via the navbar **Sun / Moon** button or `Ctrl/Cmd + K` (persisted in `localStorage` under `ds-palette` with a pre-hydration script to prevent flash):
  - **Pure White** (`pure-white`, light default) — `#ffffff` background, `#121212` ink, `#e04a14` accent.
  - **Obsidian Gloss** (`obsidian-gloss`, dark mode) — `#0d0d0d` background, `#f7f7f7` ink, `#ff6a1a` accent with a glossy orange button finish.
- **Typography**: `Bricolage Grotesque`, `DM Sans`, and `Caveat` via `next/font/google`.
- **Interactive polish**: 3D tilt cards (`TiltCard`), orbital hero stage (`Hero3DStage`), animated AI portfolio guide (`AiAvatar` + floating chat drawer), live IST clock, and smooth scroll reveals respecting `prefers-reduced-motion`.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

- `npm run dev` — start local dev server
- `npm run build` — production build (Next.js 16.5 with Cache Components & Partial Prefetching)
- `npm run start` — run production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)

## Routes & API Endpoints

### Public pages
- `/` — Homepage: Hero with `Hero3DStage` & capability marquee, quick stats strip (`4+ yrs`, `07` case studies, `03` cloud ecosystems, `10` core disciplines), Selected Work, `PersonalBento` (with AI avatar & social cards), **Professional Journey** timeline (`#journey`), Services, interactive playbook (`SolutionShowcase`), Tech Stack Map, Insights + newsletter, and closing CTA
- `/about` — Full summary, engineering principles, interactive **Professional Journey** timeline (Gateway Group of Companies: Senior Software Engineer `Dec 2026 – Present`, Software Engineer `Aug 2023 – Dec 2026`, Associate Software Engineer `Nov 2022 – Aug 2023`; Education: B.E. Computer Engineering, MBIT `Aug 2019 – Aug 2023`), leadership strengths, dual-audience tracks, and resume section
- `/expertise` — All 10 core expertise areas, 6 anchored service cards (`#id`), and engagement process
- `/projects` — Filterable projects explorer (category, technology, search)
- `/projects/[slug]` — Detailed case study pages for all **7 projects**:
  1. AI Service Marketplace
  2. Real-time Social Application
  3. AI Trip Planner
  4. AI Chat Bot
  5. Expense Tracker
  6. Healthcare Platform
  7. Q&A Web Application
- `/insights` — Articles with category filters, search, and newsletter signup
- `/insights/[slug]` — Article reader with reading progress bar, table of contents, copyable code blocks, and related reading
- `/contact` — Zod-validated enquiry form (`POST /api/enquiries`) and direct channels (Email, LinkedIn, GitHub, X, Instagram)
- Built-in routes: custom `404`, dynamic `opengraph-image`, `icon.svg`, `robots.txt`, `sitemap.xml`, and `manifest.webmanifest`
- Global `Ctrl/Cmd + K` (or `/`) Command Palette and floating AI Portfolio Assistant

### Route Handlers
- `GET /api/health` — Lightweight readiness check
- `POST /api/assistant` — Rate-limited, grounded Q&A responder over verified profile, timeline, skills, and project data
- `POST /api/enquiries` — Rate-limited, body-size-guarded, honeypot-protected contact form handler (validation-only mode until database/email are connected)
- `POST /api/newsletter` — Rate-limited, body-size-guarded, honeypot-protected newsletter signup handler (validation-only mode until database/email are connected)

## State, Forms & Production Hardening

- **Zustand stores** (`lib/stores/`): `useUIStore` (overlays & mobile menu), `useThemeStore` (Pure White / Obsidian Gloss + cross-tab sync), `usePortfolioStore` (persisted `/projects` and `/insights` filter state), and `useAssistantStore` (AI chat state with abort handling).
- **React Hook Form + Zod** (`@hookform/resolvers/zod`): powers `EnquiryForm`, `NewsletterForm`, and the AI assistant composer with accessible `aria-invalid`/`aria-describedby` feedback, live character counts, honeypot spam fields, and **Sonner** toasts.
- **Security & reliability**: `next.config.ts` disables `X-Powered-By`, enables AVIF/WebP images, and sets security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`). Includes `app/error.tsx` (Next.js 16 `retry` API), `app/global-error.tsx`, `server-only` guards on `lib/db/mongodb.ts` and `lib/server/api-helpers.ts`, and env-driven `siteUrl` via `lib/config/env.ts`.

## Project Data & Configuration

Editable source-of-truth files live in `lib/data/`:

- `lib/data/site.ts` — identity, `location`, `contacts` (`email`, `linkedin`, `github`, `instagram`, `x`, optional `whatsapp`/`calendly`), `profileStats`, `leadershipStrengths`, `siteUrl`, and `resumeUrl` (place a PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` to enable direct downloads)
- `lib/data/timeline.ts` — chronological career journey and education entries
- `lib/data/projects.ts` — 7 verified case studies with tech stacks, challenges, architecture nodes, and optional `liveUrl`/`repoUrl`
- `lib/data/technologies.ts` — categorized skill map (`programming`, `frontend`, `backend`, `database`, `cloud`, `devops`, `other`) and hero marquee items
- `lib/data/themes.ts` — theme definitions (`pure-white` and `obsidian-gloss`)
- `lib/data/services.ts`, `lib/data/insights.ts`, `lib/data/architectures.ts` — service offerings, essays, and solution playbooks

## Assets

Studio cover photography in `public/images/`:
- `hero-editorial.jpg`
- `project-ai-chatbot.jpg`
- `project-marketplace.jpg`
- `project-trip-planner.jpg`

Remaining project covers (`expense-tracker`, `social-app`, `healthcare-platform`, `qa-platform`) render coded editorial UI previews in `components/shared/project-cover.tsx`.

## Environment & Phase 2/3 Backend Blueprint

See `.env.example` for planned environment variables (`MONGODB_URI`, `NEXT_PUBLIC_SITE_URL`, and optional `AUTH_SECRET`, `RESEND_API_KEY`, `CLOUDINARY_URL`, `NEXT_PUBLIC_GA_ID`).

- `lib/db/mongodb.ts` — cached serverless Mongoose connector
- `lib/models/schemas.ts` — Mongoose models for `Project`, `BlogPost`, `Enquiry`, `Subscriber`, `ResumeVersion`, `Testimonial`, `SiteSettings`, and `SkillCategory`
- `lib/validation/schemas.ts` — shared Zod schemas powering `/api/enquiries` and `/api/newsletter`
- Planned next phases: Auth.js/Clerk, protected `/admin` CMS routes, Tiptap blog editor, Resend notifications, Cloudinary uploads, and optional LLM-backed `/api/assistant`
