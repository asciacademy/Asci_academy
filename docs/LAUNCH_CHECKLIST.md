# ASCI Academy — Staging & Pre-Launch Checklist

> **Status:** Code-level security, payment verification, error alerting, social previews, headers, and runbooks are complete in git. **Do not deploy to production** until every **Manual Operator Item** below is verified on **staging** and signed off.

---

## 1. Security & Payments (Code Complete — Verify on Staging)

- [x] Server-only pricing enforced in `POST /api/payments/create-order` and `POST /api/payments/create-subscription`
- [x] Signature, amount, currency (`INR`), and user ownership verified in `POST /api/payments/verify` and `POST /api/webhooks/razorpay`
- [x] Idempotent event claiming (`payment_events`) prevents double grants on repeated webhooks
- [x] Manual UTR submissions stay `pending` until admin approval; reused UTRs rejected; approver logged in `admin_audit_logs`
- [x] Legacy webhook paths (`/api/razorpay/webhook`, `/api/webhook/razorpay`) run the same handler
- [x] Shared `requireUser()` and `requireRole()` enforce access on `/dashboard`, `/studio`, `/employer`, `/admin`, `/career`, and private APIs
- [x] Rate limits on Axel chat, contact, and password notification routes; `CRON_SECRET` fails closed when unset
- [x] Baseline security headers active in `next.config.mjs` (`nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS, `Content-Security-Policy-Report-Only`)
- [x] Structured error & payment mismatch alerting wired via `instrumentation.ts` + `lib/monitoring.ts` (redacts secrets, tokens, keys, signatures, UTRs, emails)
- [x] `GET /api/health` readiness probe returns booleans & DB latency only (no secret leaks)
- [x] Phase 9 security test suite (`__tests__/security/`): `29/29` passed
- [ ] **Manual:** Run `supabase/migrations/20261218000000_phase1_security_and_payments.sql` against **staging** Supabase (after taking a `pg_dump`) and verify `payment_events`, `admin_audit_logs`, and `payment_orders.verified_by_user_id` exist.
- [ ] **Manual:** Verify Razorpay **test-mode** Course Pass checkout, subscription renewal/cancellation, duplicate webhook delivery, and admin UTR approve/reject end-to-end on staging.
- [ ] **Manual:** Update Razorpay Dashboard webhook URL to `https://<domain>/api/webhooks/razorpay` (keep legacy aliases running until confirmed).
- [ ] **Manual:** Review CSP Report-Only console/report logs across `/`, `/courses`, `/checkout`, `/practice/dsa`, and `/auth/login` on staging; promote header from `Content-Security-Policy-Report-Only` to `Content-Security-Policy` once zero false violations occur.

---

## 2. Environment Variables (Vercel Staging & Production)

- [ ] `NEXT_PUBLIC_SITE_URL` set to exact staging/production origin (no trailing slash)
- [ ] `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` match the target environment (never share prod DB with staging)
- [ ] `GEMINI_API_KEY` and `GEMINI_MODEL=gemini-3.5-flash-lite` set
- [ ] `RAZORPAY_KEY_ID`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` (`rzp_test_*` on staging; live keys **only** on production after sign-off)
- [ ] `CRON_SECRET` set to a strong random value (32+ bytes)
- [ ] `ALERT_WEBHOOK_URL` configured and tested with one deliberate staging alert
- [ ] `JAVA_EXECUTION_PROVIDER=disabled` (unless self-hosted Piston or hosted judge is provisioned and reviewed)
- [ ] `ALLOW_DEMO_OPERATIONAL_DATA` unset / `false` and `NEXT_PUBLIC_CAREER_DEMO_DATA` unset / `false`
- [ ] Google OAuth Console authorized redirect URLs include `https://<domain>/auth/callback`

---

## 3. Data, Content & Backups

- [x] Backup/restore & rollback runbook written at [docs/RUNBOOK_BACKUP_ROLLBACK.md](docs/RUNBOOK_BACKUP_ROLLBACK.md)
- [x] Fake certificates removed from `/verify/[id]`; fake proof tokens removed from `/projects/[slug]`; hardcoded resume scores removed
- [x] Auto-apply engine enforces `userExplicitApproval === true` on every submission
- [ ] **Manual:** Enable Supabase daily backups (and PITR for production) and complete one scratch-DB restore drill (record in `RUNBOOK_BACKUP_ROLLBACK.md`).
- [ ] **Manual:** Complete one Vercel Instant Rollback drill on staging and verify `/api/health` returns `200`.
- [ ] **Manual:** Configure external uptime monitor polling `https://<domain>/api/health` every 1–5 minutes.

---

## 4. Known Non-Blocking Follow-Ups Flagged During Phase 9

Track these explicitly — none bypass authentication or payment signature checks, but resolve before/shortly after GA:
- [ ] **Review `app/checkout/page.tsx` lines 341–355:** When `!activeOrder`, `handlePay` awaits `initOrder(...)` without consuming the newly returned order object.
- [ ] **Review `components/opportunities/opportunity-detail.tsx` line 164:** `isOrganizerVerified = organizer?.is_verified || company?.is_verified || true` marks all organizers as verified.
- [ ] **Review `app/courses/page.tsx` fallback copy:** Descriptions still reference `"Direct from the HarvardX curriculum."` and `"IBM's industry-standard 10-course program"` — replace or attribute accurately if not officially licensed.
- [ ] **Review `app/admin/layout.tsx` badge keys:** Still passes legacy `/dashboard/admin/*` badge keys while sidebar uses canonical `/admin/*` keys.
- [ ] **Remaining ESLint debt:** `0` non-`any` errors across source directories; `685` `@typescript-eslint/no-explicit-any` errors remain (`app/` `256`, `components/` `212`, `lib/` `205`, `context/`+`hooks/`+`utils/`+`proxy.ts` `12`) to type incrementally post-launch.
- [ ] **Java runner decision:** Keep read-and-predict mode (`disabled`) until choosing between self-hosted Piston and a hosted judge.
- [ ] **Dead legacy UI cleanup:** Optional removal of unimported legacy `components/landing`, `components/editorial`, `components/glass`, and unused packages (`animejs`, `@react-three/*`) after a fresh import audit.

---

## 5. Automated QA & Authenticated Staging Journeys

Verified locally (see Wave 5 report for exact timings & CWV numbers):
- [x] `npm run typecheck` (`0` errors)
- [x] `npm test` (`158` files / `1,667` tests green + Wave 3 security test suite `29/29`)
- [x] `npm run build:next` (`4,002/4,002` static pages)
- [x] Unauthenticated Playwright journeys & security header checks verified on local production build (`127.0.0.1:3199` via `scripts/verify-phase9-journeys.mjs`): `6/6` security headers, `/api/health` (`200`), `/opengraph-image` & `/twitter-image` (`200`), `7/7` auth guards (`307`), mobile `390px` `ProblemSolver` `Run` → `Console` tab switch (`aria-selected="true"`), zero `pageerror`s, zero horizontal overflow
- [x] Mobile (`390px`) CLS = `0` on `/`, `/courses`, and `/practice/dsa` (run Lighthouse / buffered PerformanceObserver on staging to record LCP `< 2.5s` and INP `< 200ms`)
- [ ] **Local env gap observed via `/api/health`:** `razorpayConfigured: false`, `cronSecretConfigured: false`, `alertWebhookConfigured: false` — set these in Vercel **Staging** and **Production** before testing live payments, cron, and webhook alerts.
- [ ] **Minor polish logged:** `solver-after-run-390.png` wraps `"Memory not measured"` in the console sub-bar on 390px; consider `whitespace-nowrap` or moving it below `sm` breakpoint.

Run manually on **staging** with dedicated test accounts:
- [ ] Full email signup + verification email + onboarding return to `next=`
- [ ] Free course enroll + lesson completion persisted across reloads
- [ ] Course Pass checkout in Razorpay **test mode** + webhook delivery
- [ ] Manual UTR submission → appears as `pending` → admin approval in `/admin/payments` → logged in `/admin/audit-log`
- [ ] Issued certificate verification at `/verify/<code>`
- [ ] Resume PDF upload + analysis + **Delete my data** verification
