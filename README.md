# Dev Shah — Software Engineering & Technology Consulting

Editorial white-first portfolio (with charcoal dark mode and subtle electric indigo accent) built with **Next.js App Router (16.5)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Zod**, and **Mongoose** schemas ready for MongoDB persistence in Phase 2.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Routes Included (Phase 1)

- `/` — Editorial homepage (Hero + interactive topology visual, verified profile snapshot, dual-audience positioning, 6 service cards, interactive tech stack map, featured case studies, interactive architecture showcase, insights journal + newsletter, consulting CTA)
- `/about` — Engineering philosophy, expandable career journey timeline, dual-audience tracks, resume trigger
- `/expertise` — Detailed breakdown of all 6 services anchored by `#id` + engagement process
- `/projects` — Interactive filterable projects catalog (category, technology, search)
- `/projects/[slug]` — Full case study breakdown (problem, approach, architecture nodes, challenges, code excerpt, prev/next)
- `/insights` — Engineering publication with featured essay, 8-category filter, search, and newsletter form
- `/insights/[slug]` — Full article layout with reading progress bar, sticky table of contents, copyable code blocks, and related reading
- `/contact` — Zod-validated consulting enquiry form (`POST /api/enquiries`) and configurable direct channels
- Custom `404` page, dynamic OG image, SVG icon, `robots.txt`, `sitemap.xml`, and PWA `manifest.webmanifest`
- Global `Ctrl/Cmd + K` Command Palette and zero-flash Light/Dark theme switcher

## Where to Personalize Verified Data

All editable personal details live inside `lib/data/` — no unverified stats, emails, or client claims are hardcoded as live facts:

1. `lib/data/site.ts` — `siteUrl`, `contacts` (`email`, `linkedin`, `github`, `whatsapp`, `calendly`), `experiencePlaceholder`, `responseTimeNote`, and `resumeUrl` (drop your PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"`).
2. `lib/data/timeline.ts` — verified roles, dates, organizations, and education.
3. `lib/data/projects.ts` — exact `contributionSummary`, `role`, `liveUrl`, and `repoUrl` per project.
4. `lib/data/insights.ts` — replace or expand starter engineering essays (Phase 2 connects the Tiptap CMS).

## Phase 2 / 3 Backend Blueprint

- `lib/db/mongodb.ts` — cached serverless Mongoose connector (`MONGODB_URI`).
- `lib/models/schemas.ts` — Mongoose models for `Project`, `BlogPost`, `Enquiry`, `Subscriber`, `ResumeVersion`, `Testimonial`, and `SiteSettings`.
- `lib/validation/schemas.ts` — shared Zod schemas powering `/api/enquiries` and `/api/newsletter` (currently running in explicit Phase 1 validation-only mode until `MONGODB_URI` and email transport are connected).
- Next phases: add Auth.js/Clerk, protected `/admin` CMS routes, Tiptap blog editor, Resend notifications, and Cloudinary asset uploads.
