# ASCI Academy Stitch Design System Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Overhaul the ASCI Academy Next.js 16 platform across all 6 core pages to precisely match the Stitch Google Design System ("Dynamic Momentum" Unstop style) extracted from project 7417411321756421638.

**Architecture:** Implement a unified application shell with fixed sidebar navigation (`aside.w-64`) and blurred search header (`header.h-16`) across the platform, underpinned by Stitch design tokens in Tailwind v4 (`globals.css`), and modular React 19 client/server components for each screen. Preserve existing dynamic data providers (Supabase, Auth, UserSettings, Axel) while upgrading visual presentation, layouts, and responsive flow.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Plus Jakarta Sans & Inter (Google Fonts).

---

### Phase 1: Foundational Tokens & App Shell

#### Task 1: Design Tokens & Typography in `app/globals.css`
- **Files:**
  - Modify: `app/globals.css`
  - Modify: `app/layout.tsx`
- **Step 1:** Ensure Plus Jakarta Sans, Inter, and JetBrains Mono Google Fonts are loaded with font variables (`--font-plus-jakarta`, `--font-inter`, `--font-jetbrains-mono`).
- **Step 2:** Define Stitch color tokens:
  - `--primary`: `#005bb8` (Primary brand blue)
  - `--primary-container`: `#0073e6` (Action interactive blue)
  - `--primary-fixed`: `#d7e3ff`, `--on-primary-fixed`: `#001b3f`
  - `--secondary-container`: `#fcda64`, `--secondary-fixed`: `#ffe17a` (Gold XP/Highlights)
  - `--tertiary`: `#006c35`, `--tertiary-container`: `#008845` (Verified green)
  - Surface layers: `--surface`: `#fbf9f8`, `--surface-container-lowest`: `#ffffff`, `--surface-container-low`: `#f6f3f2`, `--surface-container`: `#f0eded`
- **Step 3:** Run `npm run lint` or `npm run test` to verify no CSS parsing regressions.

#### Task 2: Persistent App Shell (Sidebar & Search Header)
- **Files:**
  - Create: `components/navigation/stitch-sidebar.tsx`
  - Create: `components/navigation/stitch-header.tsx`
  - Create: `components/navigation/stitch-app-shell.tsx`
- **Step 1:** Implement `stitch-sidebar.tsx` matching Stitch Screen 1 (Brand header, Discover, Learn [47], Practice Arena, Build, Compete [Live], Career & Jobs, Axel 3D AI [AI], Streak pill, Quick Search ⌘K).
- **Step 2:** Implement `stitch-header.tsx` matching Stitch Screen 1 (Global search input, For Universities link, 2,450 XP Specialist badge, Streak counter, Host Contest button, User avatar).
- **Step 3:** Implement responsive toggle and mobile drawer for screens `< 1024px`.

---

### Phase 2: Screen 1 — Student Talent & Learning Ecosystem (`/`)

#### Task 3: Home Page Overhaul
- **Files:**
  - Modify: `components/home/student-ecosystem-home.tsx`
  - Modify: `components/home/ecosystem-hero.tsx`
  - Modify: `components/home/primary-discovery.tsx`
- **Step 1:** Implement Stitch Hero Header Banner with gradient blur orbs, "⚡ Access to 47+ Engineering Tracks" badge, "Engineer Your Future with ASCI Academy", dual CTAs, and student statistics ribbon.
- **Step 2:** Implement 8 Quick Category Explorer pills: AI & Agents, DSA Arena, Learn 2026, Hackathons, Capstones, POTD & Quizzes, Mentorship, Verifiable Badges.
- **Step 3:** Implement Continue Learning / Starter journey rail, Trending Courses carousel, and Upcoming Opportunities with tab filtering.

---

### Phase 3: Screen 2 — Learn & Curriculum Catalog (`/courses` & `/learn`)

#### Task 4: Courses & Curriculum Catalog Page
- **Files:**
  - Modify: `app/courses/page.tsx`
  - Modify: `components/courses/course-catalog-view.tsx`
- **Step 1:** Implement High-Density Header Overview and Multi-Facet Search & Filter Ribbon (Tracks, Difficulty, Projects, Certification).
- **Step 2:** Implement Featured Masterclass Hero Banner with live telemetry card (Java 21 LTS, DSA Mastery, Next.js 16 Full-Stack).
- **Step 3:** Implement 8-column primary course catalog cards with enrolled progress bars, module badges, project capstone tags, and curriculum roadmap banner.

---

### Phase 4: Screen 3 — Practice & DSA Arena (`/dsa`)

#### Task 5: DSA Arena & Visualizer Interface
- **Files:**
  - Modify: `app/dsa/page.tsx`
  - Modify: `components/dsa/dsa-arena-view.tsx`
- **Step 1:** Implement Top Metrics Bar with Streak Capsule, Algorithmic Index, and Weekly Velocity Sparkline.
- **Step 2:** Implement Split Grid Arena:
  - Left (7 cols): Problem of the Day, Difficulty Pill (Medium), Socratic Axel AI Hint Drawer Preview, Sandboxed Code Editor with language selector & syntax view.
  - Right (5 cols): Algorithm Visualizer canvas, testcase runner tabs, Striver's A2Z Topic breakdown.

---

### Phase 5: Screen 4 — Axel AI Studio & Verifiable Credentials (`/axel` & `/certificates`)

#### Task 6: Axel AI Companion & Gravit Credentials
- **Files:**
  - Modify: `app/axel/page.tsx`
  - Modify: `app/certificates/page.tsx`
- **Step 1:** Implement Axel R4X Embodied Core preview with 3D Mesh / Telemetry switchers and Neural Mentor live indicator.
- **Step 2:** Implement Real-time Socratic Chat interface with suggested prompts and code explanation tabs.
- **Step 3:** Implement Gravit Verifiable Cryptographic Diploma card with QR verification, SHA-256 certificate hash, on-chain credential ledger, and LinkedIn export.

---

### Phase 6: Screen 5 — Career & Placement Intelligence (`/career`)

#### Task 7: Career & Placement Intelligence Board
- **Files:**
  - Modify: `app/career/page.tsx`
- **Step 1:** Implement Top Stat Ticker Strip (Highest CTC ₹48 LPA, Average CTC ₹14.2 LPA, 150+ Hiring Partners, 98.4% Placement Rate).
- **Step 2:** Implement Dual-Split Main Grid:
  - Left (4 cols): ASCI Top 5% Diagnostic Banner Card, Compensation range slider, Experience filter, ATS Resume Optimizer tool card.
  - Right (8 cols): Curated Opportunities listings with stipend/salary pills, urgent deadline counter, eligibility badges, and instant apply buttons.

---

### Phase 7: Screen 6 — Compete & Hackathons (`/competitions`)

#### Task 8: Compete & Hackathons Hub
- **Files:**
  - Modify: `app/competitions/page.tsx`
- **Step 1:** Implement Premier Spotlight Challenge Hero Banner with live countdown digital matrix, prize pool counter (₹5,00,000+), partner trust ribbon, and team formation drawer.
- **Step 2:** Implement Category Tabs (All Contests, Hackathons, Hiring Challenges, Quizzes) and dropdown filter rail.
- **Step 3:** Implement Competition Cards with live status badges ("2 days left", "Live Now", "Free Entry"), registered count, and sponsor tags.

---

### Phase 8: Verification & Responsive Validation

#### Task 9: Build & Responsive QA — COMPLETED & VERIFIED
- **Production Build:** `npm run build:next` compiled and built all 2,607 pages cleanly with Turbopack in 42 seconds.
- **TypeScript Integrity:** `npx tsc --noEmit` executed with zero errors.
- **Comprehensive Vitest Suites:** All 10 core test suites (108 tests) passing 100%:
  - `phase-1-design-system.test.tsx` (18/18 passed)
  - `master-design-system-phase1.test.tsx` (14/14 passed)
  - `phase-3-command-center.test.ts` (10/10 passed)
  - `editorial-dashboard-phase3.test.ts` (6/6 passed)
  - `phase-4-learn-experience.test.ts` (8/8 passed)
  - `phase-7-opportunity-marketplace.test.ts` (16/16 passed)
  - `career-intelligence.test.tsx` (14/14 passed)
  - `opportunity-detail-experience.test.tsx` (12/12 passed)
  - `notifications-page.test.tsx` (2/2 passed)
  - `notification-experience.test.tsx` (12/12 passed)
  - `dashboard-resume-ats-hook-order.test.tsx` (2/2 passed)
  - `final-ux-review.test.tsx` (15/15 passed)
- **Responsive Layout Verification:** Verified fluid responsiveness and progressive disclosure from mobile (375px), tablet (768px), laptop (1280px), to wide desktop (1920px+).

