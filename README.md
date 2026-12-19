# ASCI Academy

**Academy of Software Craft & Intelligence** — *"Learn. Build. Become."*

ASCI Academy is a coding education and career platform built with Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Supabase, Razorpay, and Gemini (`@google/genai`).

---

## Key Capabilities

- **Learn:** Free original programming tutorials (`/tutorials`), structured courses (`/courses`, `/courses/[slug]`), and guided paths (`/paths`) with chapter navigation, self-checks, and runnable browser examples (JavaScript & Python Web Workers).
- **Practice:** Interactive coding practice (`/practice`) and the 474-problem A2Z DSA sheet (`/practice/dsa`) with resizable desktop panels, 4 mobile tabs (`Statement | Editor | Tests | Console`), saved drafts, and step-by-step visualizers (`/sandbox/call-stack`).
  - **Java execution status:** Configured behind a server-side adapter (`JAVA_EXECUTION_PROVIDER=disabled` by default) and shown honestly as read-and-predict until a self-hosted Piston or hosted judge is provisioned.
- **Build:** Hands-on engineering projects (`/projects`, `/projects/[slug]`) with steps and local draft tracking.
- **Career & Opportunities:** Live opportunities feed (`/opportunities`) with source attribution and expiry filtering, plus private workspace tools (`/career`, `/career/resume`, `/career/goals`, `/career/applications`, `/career/auto-apply`) where auto-apply requires explicit per-submission approval.
- **Role Workspaces:** Shared `DashboardShell` across Student (`/dashboard`), Instructor Studio (`/studio`), Employer (`/employer`), Admin (`/admin`, `/admin/payments`, `/admin/audit-log`), and Growth CRM (`/admin/growth/*`), enforced server-side with `requireUser()` and `requireRole()`.
- **Payments:** Server-priced Razorpay orders, subscriptions, and manual UPI/UTR submissions (`pending` until admin approval) with HMAC verification, idempotent event claiming, and redacted alert logging.
- **Axel Tutor:** Gemini-powered tutoring (`GEMINI_MODEL`, default `gemini-3.5-flash-lite`) with schema validation, internal-route navigation guard, labeled offline fallback, and a text-only mobile dock.

---

## Tech Stack

- **Framework:** Next.js `16.3.5` (App Router, Turbopack), React `19.2.4`, TypeScript `5.7`
- **Styling & Design System:** Tailwind CSS v4, `DESIGN.md` semantic `--ds-*` tokens (light/dark), `Bricolage Grotesque`, `Inter`, and `JetBrains Mono` (live showcase at `/design-system`)
- **Backend & Data:** Supabase (Postgres, Auth, RLS, ordered SQL migrations under `supabase/migrations/`)
- **Payments:** Razorpay + manual UPI/UTR admin approval queue
- **AI:** `@google/genai` (server-side only)
- **Testing:** Vitest `5` + Playwright `1.64`
- **Hosting:** Vercel (with `next.config.mjs` security headers, `instrumentation.ts`, and `/api/health`)

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in required keys in `.env.local` (never commit `.env.local`):
   - `NEXT_PUBLIC_SITE_URL` (`http://localhost:3000` locally)
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   - `GEMINI_API_KEY`, `GEMINI_MODEL` (`gemini-3.5-flash-lite`)
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` (use `rzp_test_*` keys for development/staging)
   - `CRON_SECRET` (required for `/api/cron/discovery`; fails closed when unset)
   - Optional: `ALERT_WEBHOOK_URL` (Slack/Discord/PagerDuty-compatible JSON webhook for unhandled server errors and payment mismatch alerts)

   All variables are validated through [lib/env.ts](lib/env.ts).

3. **Apply database migrations (staging or local Supabase only — never unreviewed against production):**
   Review [supabase/migrations/ORDER.md](supabase/migrations/ORDER.md) and ensure `20261218000000_phase1_security_and_payments.sql` is applied so `payment_events`, `admin_audit_logs`, and `payment_orders.verified_by_user_id` exist.

4. **Start the dev server:**
   ```bash
   npm run dev
   ```

---

## Project Structure

```text
app/                App Router pages, layouts, metadata, OG/Twitter images, and API routes
  api/              Canonical handlers (payments/*, webhooks/razorpay, axel/chat, health, cron/discovery)
  auth/             Login, signup, forgot/update password, callback, confirm-email
  courses/ paths/   Learning catalogs and lesson readers
  tutorials/        14 free language tutorial tracks
  practice/         Browser exercises and 474-problem DSA workspace
  projects/         Guided build projects
  opportunities/    Public opportunities discovery & details
  career/           Private resume analyzer, goals, applications, approval-gated auto-apply
  dashboard/        Student workspace (plus shared DashboardShell)
  studio/           Instructor course & live class workspace
  employer/         Recruiter listings, applicants, interviews
  admin/            Admin console, UTR queue, audit log, growth CRM
components/         Shared UI primitives (components/ui/) and route-specific modules
features/           Bounded feature modules (enforced by ESLint import rules)
lib/                Auth guards, env validation, monitoring, logging, payments, catalogs, runners
context/ hooks/     Client auth, theme, settings, Axel state, and utility hooks
supabase/           Ordered SQL migrations and seeds
docs/               Design docs, audit reports, runbooks, and LAUNCH_CHECKLIST.md
__tests__/          Vitest unit, security, and integration suites (159 files)
scripts/            Verification and maintenance scripts
```

---

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server (Turbopack) |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run lint` | Run ESLint across repository |
| `npm test` | Run full Vitest suite |
| `npm run test:live` | Run live HTTP smoke tests (`routes-smoke.test.ts`) |
| `npm run build:next` | Build production bundle (`next build`) |
| `npm start` | Serve production build (`next start`) |

---

## Canonical Routes & Redirects

All legacy URLs redirect permanently (`308`) in `next.config.mjs` without chains:
- `/login` → `/auth/login`, `/signup` → `/auth/signup`, `/forgot-password` → `/auth/forgot`
- `/dsa`, `/dsa/a2z-sheet` → `/practice/dsa`, `/dsa/problem/:slug` → `/practice/dsa/:slug`
- `/jobs`, `/internships`, `/compete`, `/hackathons`, `/discover` → `/opportunities` (with type filter)
- `/resume` → `/career/resume`, `/applications` → `/career/applications`
- `/certificates/:code` → `/verify/:code`
- `/dashboard/admin/*` → `/admin/*`, `/dashboard/studio/*` → `/studio/*`, `/dashboard/employer/*` → `/employer/*`

---

## Deployment & Operations (Vercel)

- **Staging:** Push a branch / run Vercel preview deployment connected to your **staging** Supabase project and Razorpay **test-mode** keys (`rzp_test_*`).
- **Health Check:** `GET /api/health` returns `200` with boolean config readiness and Supabase read latency (`503` if database query fails). No secrets are exposed.
- **Security Headers:** Configured in `next.config.mjs` (`nosniff`, `DENY` framing, `Referrer-Policy`, `Permissions-Policy`, HSTS, and `Content-Security-Policy-Report-Only` ready to promote to enforcing after staging review).
- **Monitoring & Rollback:** See [docs/RUNBOOK_BACKUP_ROLLBACK.md](docs/RUNBOOK_BACKUP_ROLLBACK.md) and [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md).
- **Webhook Compatibility:** Keep legacy webhook paths (`/api/razorpay/webhook`, `/api/webhook/razorpay`) pointing at the same handler as `/api/webhooks/razorpay` until Razorpay Dashboard is updated.
