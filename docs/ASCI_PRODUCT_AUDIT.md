# ASCI Academy product audit

**Audit date:** 2026-10-10  
**Scope:** repository state in `P:\Asci academy`; route files under `app/**/page.tsx`; current tests and project documentation.  
**Constraint:** application code was not changed for this audit. Secrets and environment files were not read.

## Executive summary

The repository is a large Next.js App Router product with a functioning public learning path, a Supabase-backed account area, a career/opportunity surface, an Axel/AI surface, and an admin portal. Static route inventory found **162 page files**:

| Product group | `page.tsx` files | Current implementation read | Verification confidence |
|---|---:|---|---|
| Public and authentication | 19 | Present, with a mix of canonical pages, redirects and auth flows | Mixed; selected HTTP and auth tests only |
| Student and learning | 83 | Present, with the strongest implementation and focused coverage in Academy tutorials, courses, practice and DSA | Mixed; selected HTTP/static/component evidence, no browser walkthrough |
| Career and AI | 24 | Present, including newer career intelligence, opportunity, resume and Axel pages | Low to mixed; unit/component evidence, live auth/data/provider work is blocked |
| Admin | 36 | Present behind `app/admin/layout.tsx` authorization | Static and authorization tests only; live admin journey blocked |

The active root is `app/page.tsx` → `components/academy/academy-landing`. The root layout supplies fonts, theme, Supabase auth context, admin/settings/Axel contexts, analytics and mobile navigation. Admin pages are protected by verified Supabase user and `profiles.role` checks in `app/admin/layout.tsx`.

The strongest verified slice is the Academy flow: tutorials → course discovery → practice → account-backed dashboard. Repository documentation records a successful Next build, typecheck, scoped lint, focused Academy/auth tests and a 42-case HTTP smoke run. The same documentation records **1,487 passed / 58 failed** in the full suite, a large ESLint backlog, and no browser-interaction, authenticated RLS, payment, deployment or Cloudflare verification. These are repository-recorded checks, not claims that this audit reran them.

## Evidence and status vocabulary

- **PASS** — implementation is present and the repository contains focused static, unit/component, HTTP or authorization evidence for the stated behavior. It does **not** mean every interaction was browser-tested.
- **FAIL** — a known repository check or static inspection demonstrates a defect, stale expectation, unsafe/demo behavior or unresolved production concern.
- **BLOCKED** — the route or behavior depends on an authenticated account, live Supabase/RLS data, payment provider, AI/provider key, or other environment that was not available for verification.
- **NOT TESTED** — implementation is present, but no direct evidence was found beyond the route file/static inventory.

## Product-area audit

| Area | Current implementation evidence | Data/auth dependencies | Relevant checks in the repository | Status |
|---|---|---|---|---|
| Public home | `app/page.tsx` renders `AcademyLanding`; metadata and ISR are explicit. | Bundled Academy content; shared contexts in the root layout. | `__tests__/academy/landing.test.tsx`, `__tests__/components/asci-landing-page-complete.test.tsx`, route smoke `/`. | PASS |
| Tutorial library | `app/tutorials/`, language and lesson routes use generated static params and original content in `lib/academy/`. | Bundled content; no account required for read/self-check. | `__tests__/academy/tutorials-routes.test.tsx`, `tutorials-content.test.ts`, route smoke tutorial paths. | PASS |
| Course catalog and player | `app/courses/` has query-backed filters, detail and lesson player routes. | Curriculum data; enrollment/completion uses authenticated Supabase writes and reads. | `__tests__/academy/course-enrollment.test.tsx`, `academy-practice-routes.test.tsx`, route smoke `/courses` and filtered variants. | PASS |
| Practice | `app/practice/` and `[slug]` expose curated exercises and explicit self-check/JavaScript execution contracts. | Bundled catalog; browser worker for JavaScript; no remote judge. | `__tests__/academy-practice-routes.test.tsx`, `__tests__/lib/academy-practice.test.ts`, `academy-code-runner.test.ts`, route smoke. | PASS |
| DSA and sandboxes | DSA pages and visualizers exist, including problem routes and call-stack sandbox. | Mostly client state and bundled problem data; some execution is local. | `__tests__/components/phase-7-dsa.test.tsx`, `phase-7-dsa.test.tsx`, route smoke `/dsa`. | PASS |
| Dashboard and profile | `app/dashboard/page.tsx`, `profile`, `saved`, certificates and settings routes exist. | Verified Supabase identity, enrollments, completions, profiles and optional local wishlist. | `__tests__/academy/dashboard-bundle.test.ts`, `dashboard-data.test.ts`, `dashboard-view.test.tsx`, auth authorization tests, route smoke protected paths. | BLOCKED |
| Public opportunities/jobs/internships | Catalog/detail routes exist under `opportunities`, `jobs` and `internships`; newer opportunity intelligence code is in `lib/intelligence/`. | Supabase opportunity records, source connectors, verification and availability; no fixture fallback should stand in for failed reads. | Opportunity schema, recommendation, posts/notifications, discovery and production-data tests. | BLOCKED |
| Career command center | `app/career/` includes preferences, goal engine, workspace, applications, resume analyzer/optimizer and assistant surfaces. | Authenticated career profile, saved applications, resume documents and optional AI/provider flows. | Career intelligence, career security/privacy, workspace, opportunity-intelligence and resume tests. | BLOCKED |
| Axel AI | `app/axel/page.tsx` and `lib/ai/axel-agent.ts` plus contextual modules are present. | Provider credentials/configuration, streaming API routes and user context. | Axel agent/contextual intelligence tests. | BLOCKED |
| Authentication | Login, signup, OTP, password reset, email confirmation and invitation pages/actions exist. | Supabase Auth, OAuth callback, email delivery and configured redirect URLs. | `__tests__/auth/login-and-auth-logic.test.ts`, `authorization-boundaries.test.ts`, `dashboard-bundle-identity.test.ts`. | PASS |
| Admin portal | 36 admin pages are nested under `app/admin/layout.tsx`, which redirects unauthenticated users and rejects non-admin profiles. | Supabase user plus `profiles.role` (`admin`/`super_admin`), admin actions and operational tables. | Admin authorization tests, admin opportunity intelligence tests, growth CRM tests. | BLOCKED |
| Growth CRM | `app/admin/growth/**` pages and `lib/growth-crm/` services are present. | Authenticated admin, growth settings, financial ledgers, campaign/leads/payment records. | `__tests__/components/growth-crm.test.tsx`, `growth-crm-data-boundaries.test.tsx`. | BLOCKED |
| Payments and subscriptions | Pricing/checkout and Razorpay API routes are present. | Razorpay keys/webhooks, Supabase subscription state and payment persistence. | Payment/auth boundary tests exist, but no provider transaction test is recorded. | BLOCKED |
| Verification/certificates | `/verify` and `/verify/[id]`, certificates pages/actions and certificate tests exist. | Public or authenticated certificate records and issuance evidence; some route code still contains demo/offline branches. | `__tests__/lib/certificate.test.ts`, auth authorization tests. | FAIL |
| Design system | `docs/ASCI_GLOBAL_DESIGN_SYSTEM.md`, `lib/asci-design-system.ts`, `app/design-system/page.tsx`, shared UI and CSS tokens exist. | No external data; consistency depends on shared primitives and route adoption. | Visual system, design-system and UX component tests. | FAIL |
| Motion | `hooks/use-gsap.ts` and `lib/gsap-motion.ts` provide ScrollTrigger/context cleanup and many optional effects. | Browser DOM, media queries and client hydration. | Motion-related component tests; no full reduced-motion/device review. | NOT TESTED |

## Data, auth and environment boundaries

1. **Root providers:** `app/layout.tsx` mounts `AuthProvider`, `UserSettingsProvider`, `AdminProvider`, `AxelProvider`, `GoogleOneTap`, analytics and `MobileBottomNav` for every page.
2. **Protected account data:** dashboard identity is derived from `supabase.auth.getUser()`; repository tests reject spoofed identities and `demo_bypass` cookies. Account-backed progress and enrollment must not be inferred from bundled curriculum or browser-only markers.
3. **Admin data:** `app/admin/layout.tsx` performs a server-side user lookup, reads the profile role and redirects non-admin users. Direct privileged actions have separate authorization tests.
4. **Career preview:** `NEXT_PUBLIC_CAREER_DEMO_DATA=true` is a labeled build-time preview only. The default career view is expected to explain unavailable personalized data rather than invent scores, achievements or placements.
5. **Opportunity/CRM data:** database failures should render unavailable states, not seeded operational records. Growth totals require recorded settings and complete ledgers; large financial data still needs server-side aggregation.
6. **Execution:** the Academy JavaScript worker is a local practice mechanism, not a hostile-code security boundary, memory quota or remote judge. Non-JavaScript practice is explicitly self-check.
7. **Payments and providers:** Razorpay, email/OAuth, Supabase RLS and AI provider integrations need controlled environment checks. No credentials or secret values were inspected during this audit.

## Known design and product issues

- **Too many historical surfaces:** the repository retains earlier landing, course, program, dashboard and design variants. `README.md` explicitly warns that not every component folder is active. Canonical entry points and redirects should be kept clear before more visual work.
- **Shell composition varies by route:** the root layout provides providers and mobile navigation, while desktop navigation/footer are composed by individual pages. This can produce inconsistent information architecture, spacing, and keyboard behavior.
- **Token drift:** `app/globals.css` contains blue-first, sapphire, orange/amber, Obsidian/Pearl, Dynamic Momentum and legacy aliases. `docs/ASCI_GLOBAL_DESIGN_SYSTEM.md` and `docs/unstop-design-tokens.md` are useful references but do not yet form one enforced token contract across all historical components.
- **Fixture/demo branches remain:** static inspection found demo or preview paths in verification, checkout/pricing, portfolio/saved and preview surfaces. They need an unmistakable preview boundary or removal before production claims are made.
- **Outcome claims need provenance:** `/results` renders hard-coded interview, salary, enrollment, rating and alumni claims without a visible data source in the route. Treat this as a production-truth defect until those figures are verified records or clearly labeled examples.
- **Motion is broader than the documented restraint:** `lib/gsap-motion.ts` includes magnetic hover, parallax, floating, orbit and pulse effects. Only some helpers check `prefers-reduced-motion`; a focused motion audit should ensure effects are purposeful, interruptible and accessible.
- **Live data proof is incomplete:** no authenticated browser walkthrough, Supabase RLS audit, payment transaction, AI provider run, deployment or Cloudflare build is recorded in the current project notes.
- **Quality gates are not green:** the recorded full suite is 1,487 passed / 58 failed, and the recorded quiet ESLint run reports 1,152 errors. Failures are concentrated in historical landing/dashboard/design expectations and need reconciliation rather than suppression.

## Implementation checklist linked to current code

| Checklist item | Code/docs evidence | Status |
|---|---|---|
| Inventory every App Router page | `app/**/page.tsx`; 162 files grouped in `docs/ASCI_ROUTE_MATRIX.md` | PASS |
| Establish one canonical Academy home | `app/page.tsx`, `components/academy/academy-landing.tsx` | PASS |
| Provide browse/read/check learning flow | `app/tutorials/**`, `app/courses/**`, `app/practice/**`, `lib/academy/**` | PASS |
| Keep account progress truthful | `app/dashboard/page.tsx`, `lib/academy/dashboard-*`, `__tests__/academy/dashboard-*` | PASS |
| Fail closed on protected routes/actions | `app/admin/layout.tsx`, `app/actions/admin.ts`, `__tests__/auth/authorization-boundaries.test.ts` | PASS |
| Connect career data to real evidence | `app/career/**`, `lib/career-intelligence/**`, `lib/student-intelligence/**` | BLOCKED |
| Keep opportunity reads/writes truthful | `lib/intelligence/**`, `app/actions/unstop.ts`, production-data tests | PASS |
| Consolidate visual tokens | `app/globals.css`, `lib/asci-design-system.ts`, `docs/ASCI_GLOBAL_DESIGN_SYSTEM.md` | FAIL |
| Apply GSAP cleanup and accessibility guidance | `hooks/use-gsap.ts`, `lib/gsap-motion.ts` | NOT TESTED |
| Verify all pages in a browser | Repository notes in `docs/LEARNING_EXPERIENCE.md` and `docs/PROJECT_HARDENING.md` | BLOCKED |
| Reach green repository gates | `package.json` scripts; recorded project checks | FAIL |

## Recorded checks and gaps

The following values come from the existing repository audit notes and are retained here as evidence, not rerun claims:

- `npm.cmd run build:next`: recorded PASS; generated 2,689 pages in the learning-experience pass. A middleware-to-proxy deprecation warning remains.
- `npm.cmd exec -- tsc --noEmit --incremental false`: recorded PASS.
- Scoped ESLint over the affected Academy/auth/career surfaces: recorded PASS.
- Focused Academy, worker, practice-route, auth, enrollment and production-audit checks: **248 tests passed across 20 files**.
- Required HTTP smoke suite against a local production server: **42 passed**. It covers selected public routes, redirects, invalid-content recovery and forged-cookie rejection, not every page.
- Full suite: **1,487 passed, 58 failed; 132 files passed, 17 failed** in the latest learning-experience note.
- Quiet ESLint record in the hardening note: **1,152 errors**. This is an outstanding repository backlog, not a reason to hide failures.
- Browser, phone, authenticated RLS, payment, AI provider, deployment and Cloudflare checks: **not completed**.
