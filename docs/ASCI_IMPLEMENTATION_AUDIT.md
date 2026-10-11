# ASCI Academy — Phase 0: Full Repository Audit & Baseline

**Audit Date:** 2026-10-12  
**Role:** Principal Software Architect & Senior Full-Stack Engineer  
**Scope:** Complete repository audit of `P:\Asci academy` (162 App Router routes, 88 components, 83 lib modules, Supabase schemas, test suites, and deployment configuration).  
**Status:** Baseline Established — Ready for Controlled Phase 1 Execution.

---

## 1. Executive Summary & Audit Context

ASCI Academy is a production-scale engineering learning and career intelligence platform built on Next.js 16 (App Router), React 19, Supabase (PostgreSQL 16), and Tailwind CSS v4.

The project currently contains **162 page routes** (`app/**/page.tsx`):
- **19 Public & Authentication routes**: Homepage, pricing, checkout, login/signup, certificate verification.
- **83 Student & Learning routes**: 14 language tutorial tracks, 47 curriculum courses, lesson player, Striver's A2Z DSA sheet, 27 practice challenges, student dashboard.
- **24 Career & AI routes**: Career command center, job/internship discovery, ATS resume analyzer, Axel 3D AI mentor.
- **36 Admin & Growth CRM routes**: Curriculum CMS, role & XP management, opportunity queue diagnostics, growth CRM.

### Baseline Verification Results:
| Tool / Check | Command | Result / Status | Notes |
| :--- | :--- | :--- | :--- |
| **Type Check** | `npm.cmd run typecheck` | **FAILED (1 error)** | `app/tutorials/[language]/page.tsx(170,17)`: `string \| null` not assignable to Next.js `Url`. |
| **Unit & Integration Tests** | `npx.cmd vitest run` | **PASSED (1,571 / 1,571)** | **152 test files passed**, 0 failed across Academy, Auth, DSA, and components. |
| **Route Smoke Suite** | `npx.cmd vitest run __tests__/integration/routes-smoke.test.ts` | **PASSED (46 / 46)** | Public routes, tutorial slugs, practice endpoints, and redirect traps verified. |
| **ESLint Baseline** | `npm.cmd run lint -- --quiet` | **1,152 historical errors** | Concentrated in older UI variants, unused variables, and historical design suites. |
| **Next Production Build** | Recorded `next build` | **PASSED (2,689 pages)** | Validates ISR and static generation; deprecation warning for middleware-to-proxy. |

---

## 2. Comprehensive Feature Classification

Every significant capability across the codebase is classified below:

| Feature / Subsystem | Location | Classification | Evidence & Observations |
| :--- | :--- | :--- | :--- |
| **Tutorials Catalog (14 Tracks)** | `app/tutorials/**`, `lib/academy/catalog.ts` | **Implemented & Verified** | 42 introductory lessons, syntax-highlighted examples, and prediction self-checks. All route tests pass. |
| **Course Catalog (47 Courses)** | `app/courses/**`, `lib/curriculum-data.ts` | **Implemented & Verified** | Categorized across 7 domains. Query, language, and difficulty filters tested and functional. |
| **Lesson Player Shell** | `app/courses/[slug]/learn/**` | **Implemented & Verified** | Video embedding, synchronized syllabus, notes dock, and module navigation. |
| **In-Browser Code Runner** | `lib/dsa/code-runner.ts`, `app/practice/**` | **Implemented & Verified** | Sandboxed Web Worker execution for JavaScript with 1,500ms wall-time limit. Tests verify timeout/error handling. |
| **DSA Arena & A2Z Sheet** | `app/dsa/**`, `components/dsa/**` | **Implemented & Verified** | 400+ problem catalog, Striver's A2Z tracker, and CodeMirror editor. |
| **DSA Visualizers** | `components/dsa/*visualizer*` | **Implemented & Verified** | Array shifter, RAM inspector, call stack runner, Big-O racer, sorting matrix. |
| **Authentication Flow** | `app/login`, `app/signup`, `context/auth-context.tsx` | **Implemented & Verified** | Supabase Auth SSR, session cookie management, Google OAuth, and protected redirect preservation. |
| **Route Security & Middleware** | `middleware.ts`, `utils/supabase/middleware.ts` | **Implemented & Verified** | Protects `/dashboard`, `/admin`, and `/profile`. Prefetch optimization to avoid token rotation races. |
| **Student Dashboard Core** | `app/dashboard/page.tsx`, `components/dashboard/**` | **Implemented & Verified** | Account-backed progress, streak tracking, and course continuation. Tests enforce no fake data fallback. |
| **Gamification Engine** | `lib/gamification.ts`, `app/actions/gamification.ts` | **Implemented & Verified** | Calendar-day streak math, XP rules, rank progression, and toast notifications. |
| **Certificate Generation & Verification** | `app/actions/certificates.ts`, `/verify/[id]` | **Partially Implemented** | Cryptographic verification works, but fallback demo branches exist in `/verify/[id]` that must be hardened. |
| **ATS Resume Analyzer** | `app/actions/resume-analyzer.ts`, `lib/resume-analyzer/**` | **Implemented but Unverified** | Real PDF/DOCX parsing (`pdf-parse`, `mammoth`), skill extraction, and ATS scoring. Live account flow unverified. |
| **Axel 3D AI Companion** | `components/axel/**`, `lib/ai/axel-agent.ts` | **Partially Implemented** | Three.js rendering and Gemini streaming prompt work, but 3D canvas loads eagerly on root layout; needs simplification. |
| **Razorpay Automated Checkout** | `app/checkout/**`, `app/api/razorpay/**` | **Implemented but Unverified** | Server-side order creation and signature verification. Transaction end-to-end requires live sandbox webhook keys. |
| **Manual UPI QR Checkout** | `app/checkout/**`, `lib/supabase-payments.ts` | **Mock / Demo Functionality** | Renders dynamic UPI QR and accepts UTR inputs, but requires manual admin reconciliation in `payment_orders`. |
| **Admin Curriculum CMS** | `app/admin/courses/**`, `app/actions/admin.ts` | **Implemented & Verified** | Protected by server-side `requireAdmin()` guard. Allows module and lesson editing with validation. |
| **Unstop Career Ecosystem Data** | `app/actions/unstop.ts`, `lib/unstop-store.ts` | **Implemented but Unverified** | 7 database tables (`hackathons`, `jobs`, `assessments`, `mentors`, `bookings`, `potd`, `ambassadors`). |
| **Growth CRM System** | `app/admin/growth/**`, `lib/growth-crm/**` | **Suitable for Postponement** | Complex college pipelines, ambassador attribution, and financial ledger cards. Exceeds core LMS needs. |
| **Public Results & Salary Claims** | `app/results/page.tsx` | **Broken / Fake Data** | Hardcoded salary ranges, placement metrics, and alumni quotes without provenance. Violates truthfulness bar. |
| **Historical Design & Landing Shells** | `app/landing/**`, `components/landing/**` | **Duplicated** | Multiple superseded landing pages and experimental shells remain in repository. |

---

## 3. Architecture & Dependency Audit

### 3.1 Technology Stack & Runtime
* **Framework:** Next.js 16.3.5 (App Router, Turbopack, React Server Components).
* **Runtime:** React 19.2.4 + Node.js 22 LTS.
* **Database & Auth:** `@supabase/ssr` (0.9.0) and `@supabase/supabase-js` (2.98.0).
* **Styling:** Tailwind CSS v4.2.0, PostCSS 8.5, Radix UI suite, Lucide React (0.564.0).
* **Editor & Syntax:** `@uiw/react-codemirror` (4.25.8) with Java, JavaScript, and Python language packs.
* **3D & Graphics:** Three.js (0.175.0), `@react-three/fiber` (9.5.0), `@react-three/drei` (10.7.7), GSAP (3.12.7).

### 3.2 State Management
* **React Contexts (`context/`):**
  * `auth-context.tsx`: User session, profile attributes, role, and XP.
  * `axel-context.tsx`: Companion 3D mode (`hero` vs `docked`), emotion (`cute`, `happy`, `shocked`), and messages.
  * `admin-context.tsx`: Elevated role privileges.
  * `user-settings-context.tsx`: Theme, editor settings, and notification preferences.
* **Client Stores (`lib/*-store.ts`):**
  * `courses-store.ts`: Zustand store for course search queries, filters, and active category pills.
  * `user-learning-store.ts`: LocalStorage client cache for bookmarks and offline markers.
  * `unstop-store.ts`: Cached opportunity feed and registration state.

### 3.3 Database Schema & RLS Policies
The Supabase database layer is defined across **32 migration files** (`supabase/migrations/`):
* `supabase_schema.sql` & `supabase_schema_v2.sql`: Core tables (`profiles`, `courses`, `modules`, `lessons`, `enrollments`, `lesson_completions`).
* `create_unstop_ecosystem_tables.sql`: Ecosystem tables (`hackathons`, `jobs`, `mentors`, `skill_assessments`).
* `add_gamification_and_daily_tasks.sql`: Gamification fields (`xp`, `rank`, `streak_count`, `daily_tasks`).
* `add_certificates_table.sql`: Cryptographic certificates (`verification_code`, `issued_at`, `course_id`).
* `production_hardening_security_and_rls.sql` & `fix_rls_recursion.sql`: Strict Row Level Security policies preventing unauthorized cross-user modifications and recursive profile queries.

---

## 4. Key Architectural Flaws & Highest-Risk Problems

### 1. Token & Design System Fragmentation
* **Issue:** `app/globals.css` contains overlapping color token palettes:
  - Legacy Blue/Sapphire tokens (`#1C4980`, `#0073E6`).
  - ASCI Editorial tokens (`#F05A00` Orange, `#171717` Slate, `#FAFAF8` Canvas).
  - Unstop specification tokens (`docs/unstop-design-tokens.md`).
* **Impact:** Inconsistent button border radii, competing hover states, and mismatched heading typography across older vs newer routes.

### 2. Layout & Shell Inconsistency
* **Issue:** Root `app/layout.tsx` mounts global providers, progress bars, and `MobileBottomNav`, but desktop navigation and footers are manually re-implemented on individual pages.
* **Impact:** Some pages use `AcademyPageShell`, others use `MasterNavbar`, and others lack desktop navigation entirely.

### 3. Global 3D / Axel Overhead
* **Issue:** `AxelProvider` and related 3D Canvas scripts are eagerly initialized in `app/layout.tsx`.
* **Impact:** Unnecessary bundle weight and WebGL initialization overhead on mobile and low-powered devices.

### 4. Monolithic Components
* **Issue:** Several critical components exceed 1,000 lines of code:
  - `components/courses.tsx` (78 KB)
  - `components/dsa/problem-solver.tsx` (76 KB)
  - `components/dashboard/dashboard-overview.tsx` (62 KB)
  - `app/checkout/page.tsx` (62 KB)
* **Impact:** High cognitive load, tight coupling, and difficult maintenance.

### 5. Truthfulness Violations on Edge Routes
* **Issue:** `/results` contains hardcoded salary placement statistics without data provenance. `/verify/[id]` contains a legacy demo/offline certificate branch.
* **Impact:** Compromises the platform's anti-AI-slop and production-truth guarantees.

---

## 5. Next Steps for Phase 1 Preparation

1. Fix the baseline compiler error in `app/tutorials/[language]/page.tsx`.
2. Consolidate global design tokens according to the Unstop-inspired ASCI visual system.
3. Unify global navigation into a clean 5-pillar structure: **Home, Learn, Practice, Projects, Career**.
4. Separate student and admin navigation clearly.
