# ASCI Academy — Phase 0 Baseline Verification Report

> Recorded prior to any application code changes. Commands executed in `p:\Asci academy` against clean baseline commit state.

## 1. Command Summary

| Check | Command | Exit Code | Exact Result |
|---|---|---:|---|
| TypeScript | `npm.cmd run typecheck` (`tsc --noEmit`) | `0` | **0 errors** |
| ESLint | `npm.cmd run lint` (`eslint .`) | `1` | **4,168 problems** (**1,149 errors**, **3,019 warnings**); 16 errors & 1 warning auto-fixable with `--fix` |
| Unit / Integration Tests | `npm.cmd test` (`vitest run`) | `1` | **Test Files:** 24 failed \| 134 passed \| 1 skipped (159 total)<br>**Tests:** 26 failed \| 1,501 passed \| 46 skipped (1,573 total)<br>**Duration:** 13.33s |
| Production Build | `npm.cmd run build:next` (`next build`) | `0` | **Next.js 16.3.5 (Turbopack)**; compiled in **5.6s**; TypeScript in **5.7s**; generated **2,754/2,754** static pages in **12.2s**; `ƒ Proxy (Middleware)` |
| Playwright Screenshots | Chrome headless vs `next start -p 3111` | `0` | **62 PNGs captured** (31 routes × 1440px & 390px); **0 pageErrors**; **0 horizontal overflow**; all returned HTTP **200** |

## 2. ESLint Breakdown (1,149 Errors, 3,019 Warnings)

### Errors (1,149 Total Errors)

| Rule / Category | Count |
|---|---:|
| `@typescript-eslint/no-explicit-any` | 847 |
| React 19 Compiler / Hooks multi-line diagnostics (`setState` in `useEffect`, impure `Date.now` in render, memoization skipped) | 141 |
| `react/no-unescaped-entities` | 78 |
| `@typescript-eslint/no-empty-object-type` | 36 |
| `react/jsx-no-comment-textnodes` | 23 |
| `prefer-const` | 17 |
| `@next/next/no-assign-module-variable` | 2 |
| `@next/next/no-html-link-for-pages` | 2 |
| `react-hooks/rules-of-hooks` | 2 |
| `react/display-name` | 1 |
| **Total Errors** | **1,149** |

### Warnings (3,019 Total Warnings)

| Rule / Category | Count |
|---|---:|
| `@typescript-eslint/no-unused-vars` | 2,920 |
| `@next/next/no-img-element` | 57 |
| `react-hooks/exhaustive-deps` | 26 |
| `@next/next/no-location-assign-relative-destination` | 9 |
| `jsx-a11y/role-supports-aria-props` | 3 |
| `@typescript-eslint/no-unused-expressions` | 2 |
| `@next/next/no-page-custom-font` | 1 |
| Other / multi-line warning | 1 |
| **Total Warnings** | **3,019** |

## 3. Vitest Failure & Skip Breakdown (24 Failed Files, 1 Skipped File)

### Failed Suites — Module Load / Import Boundary Errors (7 Files)
Fail during module transform/load (including Next.js `server-only` import inside Vitest client/node test graph or moved modules):
- `__tests__/academy/academy-state-evidence.test.tsx`
- `__tests__/academy/dashboard-view.test.tsx`
- `__tests__/academy/discovery-integration.test.tsx`
- `__tests__/auth/authorization-boundaries.test.ts`
- `__tests__/components/phase-17-onboarding.test.ts`
- `__tests__/components/phase-19-mobile.test.ts`
- `__tests__/components/production-engineering-audit.test.tsx`

### Failed Assertions (17 Files, 26 Test Failures)
Largely caused by legacy tests asserting deprecated `#F05A00` ASCI Orange tokens, old homepage copy, old button height `h-9`, `aria-busy="true"`, or mocked discovery scores:
- `__tests__/academy/landing.test.tsx`
- `__tests__/academy/phase-10-motion-a11y-verification.test.tsx`
- `__tests__/academy/phase-8-axel-gamification.test.tsx`
- `__tests__/components/admin-opportunities-intelligence.test.ts`
- `__tests__/components/asci-redesigned-homepage.test.tsx`
- `__tests__/components/asci-redesigned-landing-upgrade.test.tsx`
- `__tests__/components/career-intelligence.test.tsx`
- `__tests__/components/footer-01.test.tsx`
- `__tests__/components/motion-system-landing.test.tsx`
- `__tests__/components/phase-1-design-system.test.tsx`
- `__tests__/components/phase-22-audit.test.ts`
- `__tests__/components/phase-4-learn-experience.test.ts`
- `__tests__/components/phase-7-landing-page.test.tsx`
- `__tests__/components/phases-5-to-8-motion-implementation.test.tsx`
- `__tests__/components/unified-discovery-hub.test.tsx`
- `__tests__/components/ux-engineering-pass.test.tsx`
- `__tests__/integration/opportunity-intelligence-e2e.test.ts`

### Skipped File (1 File, 46 Tests)
- `__tests__/integration/routes-smoke.test.ts` (46 tests skipped — gated behind `SMOKE_TEST_REQUIRED=1`)

## 4. Visual & Functional Findings from Baseline Playwright Screenshots

- **Duplicate document `<title>` suffix:** Child routes such as `/courses`, `/paths`, `/practice`, `/projects`, `/career`, `/live-classes`, `/explore`, `/opportunities`, `/jobs`, and `/certificates` render doubled suffix `| ASCI Academy | ASCI Academy`.
- **`/results` (`results-1440.png`):** Renders invented metrics (`94%`, `+48%`, `1,400+`, `4.9/5`), hardcoded graduate quotes (`Sarah Chen`, `Marcus Vance`, `Aarav Patel`), and a blank vertical void where `<AxelStage />` renders nothing.
- **`/courses` (`courses-1440.png`):** Top 6 cards show free ASCI courses, followed immediately by `Comprehensive Engineering & Language Tracks` listing ~49 third-party/fallback branded tracks (`HarvardX`, `Columbia University`, `Anthropic Claude`, `NVIDIA DLI`, `Google Cloud`, `freeCodeCamp`, `IBM`, etc.).
- **`/career` (`career-1440.png`):** Live Arbeitnow feed passes non-software postings through filter (e.g., `Senior Aircraft Engineer (EASA B1) - Heavy Maintenance`).
- **`/pricing` (`pricing-1440.png`):** Advertises INR 1,999/mo Pro & INR 5,999/mo Mentorship plans upgrading to `Architect tier` with self-serve subscription cancel, conflicting with one-time per-course Course Passes and deprecated `/api/razorpay/*-subscription` (`410`) endpoints.
- **`/axel` (`axel-1440.png`) & `/community` (`community-1440.png`):** `/axel` renders broken Material Symbols text ligatures (`smart_toy`, `military_tech`, `check_circle`, `memory`, `forum`, `hub`, `verified_user`) colliding with text, plus hardcoded fake user telemetry (`Arjun Mehta`, `2,450 XP`, `GRAVIT x ASCI ACADEMY`, `ISO/IEC 17024 COMPLIANT`, `Gravit-Chain-Mainnet`). `/community` renders hardcoded fake posts (`Elena Rostova`, `Vikram Malhotra`, `Priya Sharma`, `David Chen`) and club counts (`142 joined`, `98 joined`, `67 joined`).
- **Console Errors Observed During Headless Render:** Every route logged at least one `404 (Not Found)` subresource request; `/` at 1440px also logged `403` and Google Identity Services `FedCM get() rejects with NetworkError`; 390px captures logged `net::ERR_CERT_AUTHORITY_INVALID` on external media/resource requests.

## 5. Screenshot Manifest (62 Captures at 1440px & 390px)

| Route | Viewport | Status | Final URL | Horizontal Overflow | Console Errs | Screenshot File |
|---|---:|---:|---|---|---|---|
| `/` | 1440px | 200 | `/` | No | 4 | `docs/audit/screenshots/home-1440.png` |
| `/courses` | 1440px | 200 | `/courses` | No | 1 | `docs/audit/screenshots/courses-1440.png` |
| `/paths` | 1440px | 200 | `/paths` | No | 1 | `docs/audit/screenshots/paths-1440.png` |
| `/tutorials` | 1440px | 200 | `/tutorials` | No | 1 | `docs/audit/screenshots/tutorials-1440.png` |
| `/practice` | 1440px | 200 | `/practice` | No | 1 | `docs/audit/screenshots/practice-1440.png` |
| `/dsa` | 1440px | 200 | `/dsa` | No | 5 | `docs/audit/screenshots/dsa-1440.png` |
| `/projects` | 1440px | 200 | `/projects` | No | 1 | `docs/audit/screenshots/projects-1440.png` |
| `/career` | 1440px | 200 | `/career` | No | 1 | `docs/audit/screenshots/career-1440.png` |
| `/compete` | 1440px | 200 | `/compete` | No | 1 | `docs/audit/screenshots/compete-1440.png` |
| `/live-classes` | 1440px | 200 | `/live-classes` | No | 1 | `docs/audit/screenshots/live-classes-1440.png` |
| `/pricing` | 1440px | 200 | `/pricing` | No | 1 | `docs/audit/screenshots/pricing-1440.png` |
| `/explore` | 1440px | 200 | `/explore` | No | 1 | `docs/audit/screenshots/explore-1440.png` |
| `/opportunities` | 1440px | 200 | `/opportunities` | No | 1 | `docs/audit/screenshots/opportunities-1440.png` |
| `/jobs` | 1440px | 200 | `/jobs` | No | 1 | `docs/audit/screenshots/jobs-1440.png` |
| `/certificates` | 1440px | 200 | `/certificates` | No | 1 | `docs/audit/screenshots/certificates-1440.png` |
| `/verify` | 1440px | 200 | `/verify` | No | 1 | `docs/audit/screenshots/verify-1440.png` |
| `/results` | 1440px | 200 | `/results` | No | 1 | `docs/audit/screenshots/results-1440.png` |
| `/about` | 1440px | 200 | `/about` | No | 1 | `docs/audit/screenshots/about-1440.png` |
| `/teach` | 1440px | 200 | `/teach` | No | 1 | `docs/audit/screenshots/teach-1440.png` |
| `/auth/login` | 1440px | 200 | `/auth/login` | No | 1 | `docs/audit/screenshots/auth-login-1440.png` |
| `/auth/signup/student` | 1440px | 200 | `/auth/signup/student` | No | 1 | `docs/audit/screenshots/auth-signup-student-1440.png` |
| `/dashboard` | 1440px | 200 | `/auth/login?next=%2Fdashboard` | No | 1 | `docs/audit/screenshots/dashboard-unauth-1440.png` |
| `/admin` | 1440px | 200 | `/auth/login?next=%2Fadmin` | No | 1 | `docs/audit/screenshots/admin-unauth-1440.png` |
| `/` | 390px | 200 | `/` | No | 2 | `docs/audit/screenshots/home-390.png` |
| `/courses` | 390px | 200 | `/courses` | No | 2 | `docs/audit/screenshots/courses-390.png` |
| `/paths` | 390px | 200 | `/paths` | No | 2 | `docs/audit/screenshots/paths-390.png` |
| `/tutorials` | 390px | 200 | `/tutorials` | No | 2 | `docs/audit/screenshots/tutorials-390.png` |
| `/practice` | 390px | 200 | `/practice` | No | 2 | `docs/audit/screenshots/practice-390.png` |
| `/dsa` | 390px | 200 | `/dsa` | No | 3 | `docs/audit/screenshots/dsa-390.png` |
| `/projects` | 390px | 200 | `/projects` | No | 2 | `docs/audit/screenshots/projects-390.png` |
| `/career` | 390px | 200 | `/career` | No | 2 | `docs/audit/screenshots/career-390.png` |
| `/compete` | 390px | 200 | `/compete` | No | 2 | `docs/audit/screenshots/compete-390.png` |
| `/live-classes` | 390px | 200 | `/live-classes` | No | 2 | `docs/audit/screenshots/live-classes-390.png` |
| `/pricing` | 390px | 200 | `/pricing` | No | 2 | `docs/audit/screenshots/pricing-390.png` |
| `/explore` | 390px | 200 | `/explore` | No | 2 | `docs/audit/screenshots/explore-390.png` |
| `/opportunities` | 390px | 200 | `/opportunities` | No | 2 | `docs/audit/screenshots/opportunities-390.png` |
| `/jobs` | 390px | 200 | `/jobs` | No | 2 | `docs/audit/screenshots/jobs-390.png` |
| `/certificates` | 390px | 200 | `/certificates` | No | 2 | `docs/audit/screenshots/certificates-390.png` |
| `/verify` | 390px | 200 | `/verify` | No | 2 | `docs/audit/screenshots/verify-390.png` |
| `/results` | 390px | 200 | `/results` | No | 2 | `docs/audit/screenshots/results-390.png` |
| `/about` | 390px | 200 | `/about` | No | 2 | `docs/audit/screenshots/about-390.png` |
| `/teach` | 390px | 200 | `/teach` | No | 2 | `docs/audit/screenshots/teach-390.png` |
| `/auth/login` | 390px | 200 | `/auth/login` | No | 2 | `docs/audit/screenshots/auth-login-390.png` |
| `/auth/signup/student` | 390px | 200 | `/auth/signup/student` | No | 2 | `docs/audit/screenshots/auth-signup-student-390.png` |
| `/dashboard` | 390px | 200 | `/auth/login?next=%2Fdashboard` | No | 2 | `docs/audit/screenshots/dashboard-unauth-390.png` |
| `/admin` | 390px | 200 | `/auth/login?next=%2Fadmin` | No | 2 | `docs/audit/screenshots/admin-unauth-390.png` |
| `/community` | 1440px | 200 | `/community` | No | 1 | `docs/audit/screenshots/community-1440.png` |
| `/challenges` | 1440px | 200 | `/challenges` | No | 1 | `docs/audit/screenshots/challenges-1440.png` |
| `/resume` | 1440px | 200 | `/resume` | No | 1 | `docs/audit/screenshots/resume-1440.png` |
| `/axel` | 1440px | 200 | `/axel` | No | 1 | `docs/audit/screenshots/axel-1440.png` |
| `/campus` | 1440px | 200 | `/campus` | No | 2 | `docs/audit/screenshots/campus-1440.png` |
| `/contact` | 1440px | 200 | `/contact` | No | 1 | `docs/audit/screenshots/contact-1440.png` |
| `/auth/signup/employer` | 1440px | 200 | `/auth/signup/employer` | No | 1 | `docs/audit/screenshots/auth-signup-employer-1440.png` |
| `/auth/forgot` | 1440px | 200 | `/auth/forgot` | No | 1 | `docs/audit/screenshots/auth-forgot-1440.png` |
| `/community` | 390px | 200 | `/community` | No | 1 | `docs/audit/screenshots/community-390.png` |
| `/challenges` | 390px | 200 | `/challenges` | No | 1 | `docs/audit/screenshots/challenges-390.png` |
| `/resume` | 390px | 200 | `/resume` | No | 1 | `docs/audit/screenshots/resume-390.png` |
| `/axel` | 390px | 200 | `/axel` | No | 1 | `docs/audit/screenshots/axel-390.png` |
| `/campus` | 390px | 200 | `/campus` | No | 2 | `docs/audit/screenshots/campus-390.png` |
| `/contact` | 390px | 200 | `/contact` | No | 1 | `docs/audit/screenshots/contact-390.png` |
| `/auth/signup/employer` | 390px | 200 | `/auth/signup/employer` | No | 1 | `docs/audit/screenshots/auth-signup-employer-390.png` |
| `/auth/forgot` | 390px | 200 | `/auth/forgot` | No | 1 | `docs/audit/screenshots/auth-forgot-390.png` |
