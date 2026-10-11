# ASCI Academy — Modern Interactive Learning Platform

> An engineering learning and career-development platform built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Supabase**. The repository includes production-backed features, bundled educational content, and explicitly labeled previews; deployment readiness must be verified with the checks below.

## Current application entry points

- `/` renders `components/academy/academy-landing.tsx` from `app/page.tsx`, using the shared blue/white Academy navigation and shell.
- `app/layout.tsx` supplies authentication, settings, admin and Axel contexts, theme support, analytics and mobile navigation. Desktop navigation/footer are composed by individual pages, not the root layout.
- `/tutorials` provides 14 language/technology tracks with 42 original introductory lessons, examples and self-checks. `/learn` redirects to the library (or preserves selected legacy tab destinations).
- `/courses` filters the existing curriculum by language, query, experience and access. `/practice` exposes 27 curated exercises with truthful execution/self-check modes; `/dsa` retains the larger existing DSA area.
- `/dashboard` shows verified account-backed enrollments and lesson activity, with no sample progress fallback. Browser-only lesson markers are explicitly separate.
- `/career` uses the career-intelligence view; resume analysis and opportunity discovery have separate routes and data flows.
- Growth/CRM routes live under `/admin/growth` and related admin pages, with shared services in `lib/growth-crm`.
- Numerous earlier landing/design implementations remain in the repository. Trace imports from the active route before changing UI; do not assume every component folder is active.

See [project hardening and remaining work](docs/PROJECT_HARDENING.md) for data boundaries, validation commands and known gaps.
See [the learning experience implementation](docs/LEARNING_EXPERIENCE.md) for reference patterns, route coverage, supported execution modes and verification.

---

## 📁 Project Architecture & Directory Map

```text
asci-academy/
├── app/                          # Next.js 16 App Router (routes, pages, server actions & APIs)
│   ├── actions/                  # Next.js Server Actions (user profiles, auth, bookmarks)
│   ├── admin/                    # Admin portal (courses, users, testimonials, settings)
│   ├── api/                      # RESTful & streaming API endpoints (axel/chat, razorpay, webhooks)
│   ├── auth/                     # Auth callbacks, confirmation, invitations
│   ├── community/                # Developer discussion hubs and forums
│   ├── courseraplus/             # Specializations and certified pathways
│   ├── courses/                  # Individual course pages & interactive curriculum viewer
│   ├── dashboard/                # User dashboard (progress, daily tasks, workspace, certs)
│   ├── degrees/                  # Degree-equivalent learning programs
│   ├── dsa/                      # Data Structures & Algorithms visualizer and problem arena
│   ├── experience/               # Interactive 3D campus & learning experience
│   ├── login/ & signup/          # Authentication flows
│   ├── plus/                     # ASCI+ subject paths & deep dives
│   ├── portfolio/                # Student public portfolio showcase
│   ├── pricing/                  # Membership plans and tier comparisons
│   ├── profile/                  # Account profile management
│   ├── programs/                 # Core programming tracks (C, C++, Python, Java, Web, DSA)
│   ├── globals.css               # Design system tokens, Tailwind v4 theme, CSS variables
│   └── layout.tsx                # Root providers, theme, analytics and mobile navigation
│
├── components/                   # Reusable UI & Feature Components
│   ├── admin/                    # Admin dashboards, editors, tables
│   ├── auth/                     # Login/signup forms, OAuth buttons
│   ├── axel/                     # Axel 3D interactive AI companion & dock
│   ├── certificate/              # Dynamic PDF/printable certificate generators
│   ├── courses/                  # Course grid, list cards, career role shelves, wishlist
│   ├── dashboard/                # Dashboard panels, daily tasks, stats counter, workspace
│   ├── dsa/                      # Visualizer canvas, code editor, memory visualizer
│   ├── icons/                    # Custom SVG icons & 3D book graphics
│   ├── ui/                       # Radix UI primitives, glassmorphic cards, custom buttons
│   ├── courses.tsx               # Main Course Catalog & Learning Tracks explorer
│   ├── featured-master-tracks.tsx # Flagship interactive tracks section
│   ├── hero.tsx                  # Hero banner with dynamic call-to-actions
│   ├── navbar.tsx                # Responsive navigation with search dialog & mobile drawer
│   └── footer.tsx                # Editorial site footer
│
├── context/                      # React Context Providers
│   └── auth-context.tsx          # Supabase auth session, profile, and subscription state
│
├── hooks/                        # Custom React Hooks
│   ├── use-gsap.ts               # GSAP animation primitives & timeline helpers
│   ├── use-media-query.ts        # Responsive breakpoint observer
│   └── use-toast.ts              # Sonner & Radix toast integrations
│
├── lib/                          # Business Logic, Data Stores & Helpers
│   ├── ai/                       # Axel AI streaming chat completions & context
│   ├── auth/                     # Supabase client/server session helpers
│   ├── career-roles-data.ts      # Industry role pathways (ML, Data Science, Security, Web)
│   ├── coursera-metadata.ts      # Enriched partner metadata, skills, and ratings
│   ├── curriculum-data.ts        # Comprehensive 47-course catalog specification
│   ├── daily-tasks.ts            # Daily challenges, streaks, and XP reward logic
│   ├── user-learning-store.ts    # Client persistence store for bookmarks & local progress
│   └── utils.ts                  # Utility functions (cn class merging, formatters)
│
├── public/                       # Static Assets
│   ├── images/                   # Course thumbnails, partner logos, editorial banners
│   ├── icons/                    # App icons, favicons, vector badges
│   └── partners/                 # University and tech institution partner logos
│
├── supabase/                     # Database Layer & Schema Migrations
│   ├── migrations/               # DDL migrations, RLS policies, tables, and trigger functions
│   │   ├── supabase_schema.sql   # Core schema (users, profiles, subscriptions)
│   │   ├── supabase_schema_v2.sql# Extended LMS schema (courses, modules, lessons)
│   │   ├── create_unstop_ecosystem_tables.sql
│   │   ├── add_certificates_table.sql
│   │   ├── add_gamification_and_daily_tasks.sql
│   │   └── fix_rls_recursion.sql
│   └── seeds/                    # Deterministic seed datasets
│       ├── seed_2026_curriculum.sql # 47 courses, 157 modules, and complete lesson data
│       ├── seed_3_java_courses.sql
│       ├── seed_dsa_course.sql
│       └── seed_python_course.sql
│
├── scripts/                      # Build, Migration & Database Automation
│   ├── build-dispatcher.js       # Dynamic build switcher (Vercel standard vs Cloudflare OpenNext)
│   ├── generate-full-seed-sql.ts # Full curriculum SQL generator
│   ├── generate-sql-seed.ts      # Deterministic SQL generator for local/cloud seeds
│   ├── migrate_admin_roles.ts    # Role privilege migrator
│   └── verify-curriculum.ts      # Data validation suite for courses and lesson sequence
│
├── docs/                         # Project Documentation
│   └── GOOGLE_AUTH_SETUP.md      # Google OAuth credential provisioning guide
│
└── .agent/                       # Local Agent Guidelines, Skills & Workflows
    ├── AGENTS.md                 # Project styling and architectural rules
    ├── skills/                   # Emil Kowalski design engineering skills & workflows
    └── workflows/                # Agent development lifecycle workflows
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (Turbopack, App Router, React Server Components) |
| **Runtime** | [React 19](https://react.dev/) + Node.js 22 LTS |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) with CSS Variables & Glassmorphic tokens |
| **Motion & 3D** | [Three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [GSAP](https://greensock.com/gsap/) |
| **Database & Auth** | [Supabase](https://supabase.com/) (PostgreSQL 16, Row Level Security, Auth SSR) |
| **Payments** | [Razorpay](https://razorpay.com/) Webhooks & Subscription APIs |
| **Deployment** | Dual-Target: Standard Vercel Build & Cloudflare Pages (via `@opennextjs/cloudflare`) |

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: `v20.x` or `v22.x`
- **Package Manager**: `npm`

### 2. Environment Configuration
Copy the environment template and populate your local keys:
```bash
cp .env.example .env.local
```

Required environment variables:
```ini
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚡ Build & Deployment Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts local Next.js Turbopack development server |
| `npm run build` | Dispatches build based on environment (Vercel standard / OpenNext Cloudflare) |
| `npm run build:next` | Directly triggers standard `next build` |
| `npm run build:cloudflare` | Triggers OpenNext build targeting Cloudflare Workers & Pages |
| `npm run deploy:cloudflare` | Builds and deploys directly to Cloudflare Pages via Wrangler |
| `npm run start` | Starts Next.js production server locally |
| `npm run lint` | Runs ESLint over the entire project |

---

## Validation and data modes

Use the repository-local tools (on Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`):

```bash
npm run typecheck
npm run lint
npm test
npm run build:next
```

The Next build no longer ignores TypeScript errors. ESLint reports existing issues rather than silently disabling rules; a successful build is not a substitute for lint or tests.

For HTTP smoke tests, start the app separately with `npm run dev` (or `npm start` after a build), then run:

```bash
npm run test:live
```

`TEST_BASE_URL` defaults to `http://localhost:3000`. `test:live` fails if the server cannot be reached. Ordinary test runs explicitly skip the smoke suite when no server is available. Smoke tests cover public routes, redirects and rejected anonymous/forged-demo-cookie access; they do not prove authenticated RLS, payments or AI integrations.

- **Authentication:** demo cookies do not grant access. Protected pages and privileged actions require verified Supabase authentication and appropriate roles.
- **Career preview:** `NEXT_PUBLIC_CAREER_DEMO_DATA=true` opts into labeled sample career insights at build time. Leave unset for normal deployments; the default view explains that real personalized insights are not yet connected.
- **Curriculum:** bundled course content is real educational content and remains available. Enrollment is only confirmed after a successful database save.
- **Opportunity/CRM data:** database failures must not masquerade as saved writes or seeded operational records. Growth reporting requires numeric `marketing_spend_inr` and positive integer `early_bird_capacity` values in the existing `growth_settings` table, populated from actual business records.

## 🗄️ Database Migrations & Seeding

All SQL files are organized under `supabase/`:

- **Execute Migrations**: Run the DDL scripts in order through the Supabase Dashboard SQL Editor or via CLI:
  1. `supabase/migrations/supabase_schema.sql`
  2. `supabase/migrations/supabase_schema_v2.sql`
  3. `supabase/migrations/create_unstop_ecosystem_tables.sql`
  4. `supabase/migrations/add_gamification_and_daily_tasks.sql`
  5. `supabase/migrations/fix_rls_recursion.sql`

- **Populate 2026 Curriculum**: Run `supabase/seeds/seed_2026_curriculum.sql` to seed all 47 interactive courses, 157 modules, and lesson challenges.

- **Regenerate Seed Scripts**:
  ```bash
  npx tsx scripts/generate-full-seed-sql.ts
  ```

---

## 🎨 Design Engineering Bar

This project strictly adheres to the **Emerald & Pearl** editorial design system and Emil Kowalski's craft engineering principles:
- **No Layout Reflows**: All interactive elements use GPU-composited transforms (`translate3d`, `scale`) rather than `transition: all`.
- **Zero Scroll Thrashing**: Carousel progress indicators offload continuous updates directly to `requestAnimationFrame` with zero React re-renders.
- **Physical Feedback**: Tactile `:active:scale-[0.98]` feedback on clickable surfaces.
- **Restraint**: High information density without visual clutter; clean 16:9 media with zero layout shift.
