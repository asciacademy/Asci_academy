# ASCI Academy — Implementation Roadmap (Phases 1 to 11)

**Document Date:** 2026-10-12  
**Baseline Status:** Phase 0 Completed (Audit & Baseline Verified)  
**Methodology:** Phased, test-gated execution. Each phase requires verification, regression remediation, and an explicit checkpoint before moving to the next phase.

---

## Strategic Principles & Scope Matrix

```mermaid
flowchart TD
    P1["Phase 1: Design System & Navigation"] --> P2["Phase 2: Homepage & Discovery"]
    P2 --> P3["Phase 3: Course Player & Curriculum"]
    P3 --> P4["Phase 4: Practice, DSA & Projects"]
    P4 --> P5["Phase 5: Auth, Dashboard & Progress"]
    P5 --> P6["Phase 6: Security & DB Hardening"]
    P6 --> P7["Phase 7: Admin Curriculum CMS"]
    P7 --> P8["Phase 8: Simplify Axel & Gamification"]
    P8 --> P9["Phase 9: Payments & Deploy Release"]
    P9 --> P10["Phase 10: Motion Polish & A11y"]
    P10 --> P11["Phase 11: Final Integration QA"]
```

### Prioritization Directives
* **Keep & Strengthen**: Course player, structured 47-course catalog, in-browser JavaScript coding sandbox, Striver A2Z DSA sheet, account-backed dashboard, Supabase Auth & RLS security, Admin curriculum editor.
* **Simplify**: Global navigation to 5 primary destinations (Home, Learn, Practice, Projects, Career), Axel 3D default loading (lazy-load with lightweight 2D fallback), duplicate gamification widgets, dual payment operations.
* **Postpone / De-prioritize**: High-complexity campus ambassador automation and CRM OS (`/admin/growth/*`), speculative external job scraper bridges, and experimental multi-language backend compilers.

---

## Phase Breakdown

### Phase 1 — Design System & Global Navigation
* **Primary Objective**: Establish a unified Unstop-inspired visual foundation with original ASCI identity and replace fragmented desktop headers with a single responsive shell.
* **Key Tasks**:
  1. Consolidate global CSS variables in `app/globals.css`:
     - Primary Blue `#1C49C2` & Interactive Blue `#0073E6`.
     - Brand Synergy Orange `#F05A00` / `#F59E0B`.
     - Dark Slate `#111111` / `#171717` and Neutral Warm Canvas `#FAFAF8`.
     - Typography tokens: `Inter` for interface, `JetBrains Mono` for code, `Outfit` for display headings.
  2. Implement standardized UI primitives (`Button`, `Card`, `Badge`, `Input`, `Dialog`, `Tabs`, `DropdownMenu`).
  3. Simplify global navigation into 5 canonical pillars:
     - **Home** (`/`)
     - **Learn** (`/courses` & `/tutorials`)
     - **Practice** (`/practice` & `/dsa`)
     - **Projects** (`/projects`)
     - **Career** (`/career`)
  4. Build accessible search trigger, authentication status (Log In / Sign Up vs Profile avatar), and mobile navigation drawer.
  5. Strictly isolate Admin navigation from student navigation.
* **Verification Gate**:
  - Desktop (1280px), tablet (768px), and mobile (375px) responsive smoke tests.
  - Zero dead links or broken routing traps.

---

### Phase 2 — Homepage & Learning Discovery
* **Primary Objective**: Redesign `AcademyLanding` to provide a calm, student-first learning entry point rather than displaying every platform feature at once.
* **Key Tasks**:
  1. Clear value proposition hero communicating practical engineering mastery.
  2. Immediate actions: "Explore Courses" and "Start Practicing".
  3. Resume Learning shelf for authenticated learners with actual database progress.
  4. Real course discovery matrix: language, category (AI/ML, Web, Systems, Cloud, DSA), and level filters.
  5. Practical coding practice preview with real interactive code snippet.
  6. Curated practical project spotlight.
  7. Restrained career roadmap preview.
  8. Editorial, clutter-free footer.
* **Verification Gate**:
  - `__tests__/academy/landing.test.tsx` and course filter tests.
  - No fake statistics, continuous neon blooms, or unproven partner logos.

---

### Phase 3 — Course Player & Curriculum Experience
* **Primary Objective**: Solidify the 47-course curriculum delivery and lesson player.
* **Key Tasks**:
  1. Fix the compiler error in `app/tutorials/[language]/page.tsx` (`language.courseHref ?? "/courses"`).
  2. Establish `lib/curriculum-data.ts` and Supabase `courses` table as synchronized source of truth.
  3. Refactor course detail page (`/courses/[slug]`) with verified syllabus, prerequisites, and learning outcomes.
  4. Streamline `UnifiedCoursePlayer` layout: video player, synchronized module drawer, theory viewer, notes.
  5. Ensure progress persistence uses server-side mutations with duplicate-prevention locks.
  6. Add retryable error states for failed network writes during lesson completion.
* **Verification Gate**:
  - `__tests__/academy/course-enrollment.test.tsx` and lesson progression tests.

---

### Phase 4 — Interactive Practice, DSA, Assessments & Projects
* **Primary Objective**: Refine programming practice, algorithms arena, and real project guides.
* **Key Tasks**:
  1. Audit Web Worker sandbox in `lib/dsa/code-runner.ts` (validate message sanitization, memory safety, and 1,500ms timeout).
  2. Standardize problem interface in `components/dsa/problem-solver.tsx` (remove visual clutter, improve editor status feedback).
  3. Maintain Striver's A2Z DSA sheet progress tracking in `/dsa/a2z-sheet`.
  4. Ensure non-JavaScript practice exercises clearly state their self-check contract without pretending to execute remotely.
  5. Strengthen project briefs (`/projects/[slug]`) with verifiable deliverables and step-by-step milestones.
* **Verification Gate**:
  - Worker timeout tests, input comparison tests, and practice catalog tests.

---

### Phase 5 — Authentication, Dashboard & Persistent State
* **Primary Objective**: Harden session flows and student dashboard data integrity.
* **Key Tasks**:
  1. Validate email/password, Google OAuth, and password recovery redirect preservation.
  2. Refactor student dashboard (`/dashboard`) around the student's next high-leverage action:
     - Continue current course / lesson.
     - Today's coding challenge / streak status.
     - Active project progress.
     - Earned certificates.
  3. Eliminate any client-side placeholder data fallbacks; render honest empty states for new learners.
  4. Prevent duplicate XP awards or double streak increments on page refreshes.
* **Verification Gate**:
  - `__tests__/auth/**` and `__tests__/academy/dashboard-*` test suites.

---

### Phase 6 — Security, Authorization & Database Hardening
* **Primary Objective**: Audit all mutations, RLS policies, and server actions to ensure fail-closed security.
* **Key Tasks**:
  1. Audit server actions in `app/actions/` (`courses.ts`, `gamification.ts`, `user.ts`, `certificates.ts`).
  2. Re-verify that user identity is always extracted from trusted session (`supabase.auth.getUser()`).
  3. Validate `requireAdmin()` enforcement across all admin mutation endpoints.
  4. Harden certificate verification (`/verify/[id]`) by removing offline/demo bypass branches.
  5. Audit resume upload file validation (MIME-type checks, 10MB file size limits, buffer sanitization).
* **Verification Gate**:
  - `__tests__/auth/authorization-boundaries.test.ts` and spoofed session attack tests.

---

### Phase 7 — Admin Curriculum Management
* **Primary Objective**: Provide a robust, clean CMS for authoring courses, modules, and lessons.
* **Key Tasks**:
  1. Clean up `app/admin/courses` table with search, category filtering, and published status toggles.
  2. Streamline `app/admin/courses/[id]/edit` form with module re-ordering, lesson additions, and video URL validation.
  3. Prevent loss of unsaved changes with dirty-form state warning.
  4. Isolate growth CRM routes from standard curriculum editing.
* **Verification Gate**:
  - Admin course creation and modification unit tests.

---

### Phase 8 — Simplify Axel AI & Gamification
* **Primary Objective**: Reduce initial page weight and avoid intrusive AI or gamification interruptions.
* **Key Tasks**:
  1. Convert Axel 3D companion from an eager global layout mount into a lazy-loaded, on-demand component (`next/dynamic`).
  2. Provide a lightweight 2D CSS-animated avatar fallback when WebGL is unsupported or disabled.
  3. Ensure Axel never auto-starts microphone listening or blocks page interaction.
  4. Consolidate XP toasts, ranks, and streaks to avoid celebratory notification fatigue.
* **Verification Gate**:
  - Initial JS bundle reduction; verify learning routes render instantly without Three.js initialization.

---

### Phase 9 — Payments & Release Deployment Pipeline
* **Primary Objective**: Establish trustworthy monetization records and clear build target releases.
* **Key Tasks**:
  1. Harden Razorpay checkout flow with server-side order generation and signature verification.
  2. Clarify manual UPI QR workflow with auditable status states (`pending`, `verified`, `rejected`) in `payment_orders`.
  3. Ensure paid access entitlements (`is_premium`) are granted only upon database confirmation.
  4. Standardize on the primary production deployment target while preserving OpenNext Cloudflare scripts.
* **Verification Gate**:
  - Razorpay webhook signature verification tests and order status validation.

---

### Phase 10 — Motion Design, Loading States & Accessibility Polish
* **Primary Objective**: Deliver tactile, fluid interactions adhering to Emil Kowalski craft engineering.
* **Key Tasks**:
  1. Standardize skeleton screens for course catalog, lesson player, and dashboard.
  2. Replace layout-reflow transitions with GPU-composited transforms (`translate3d`, `scale`).
  3. Ensure all animations respect `prefers-reduced-motion: reduce`.
  4. Verify WCAG AAA contrast ratios across text and interactive elements.
  5. Enforce 44px minimum touch targets on mobile controls.
* **Verification Gate**:
  - Keyboard tab navigation walkthrough and responsive viewport audits.

---

### Phase 11 — Final Integration & Release Validation
* **Primary Objective**: Full-suite end-to-end regression validation and delivery documentation.
* **Key Tasks**:
  1. Run full type check, linting, unit tests, and HTTP live smoke suite.
  2. Perform comprehensive student journey: Browse → Enroll → Learn → Practice → Dashboard → Certificate.
  3. Validate admin curriculum editing journey.
  4. Produce final release report in `docs/ASCI_QA_REPORT.md`.
* **Verification Gate**:
  - Green build, zero regressions from Phase 0 baseline, and clear release readiness sign-off.
