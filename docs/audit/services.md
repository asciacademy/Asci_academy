# ASCI Academy — External Services, Environment Variables & Failure Modes

> Generated during **Phase 0 (Read & Record Only)** from static inspection of `lib/`, `app/api/`, `components/`, `utils/supabase/`, and `.env.example`. Never reads or prints `.env.local`.

## 1. Environment Variables Referenced in Repository (33 Runtime Keys)

| Env Variable | Files Referencing Key | Purpose / Service |
|---|---|---|
| `ALLOW_DEMO_OPERATIONAL_DATA` | `app/actions/admin-opportunities.ts` | See service sections below |
| `ALLOW_DEMO_PAYMENTS` | `app/api/payment/razorpay/create-order/route.ts`, `app/api/payment/razorpay/verify/route.ts` | See service sections below |
| `AWS_ACCESS_KEY_ID` | `lib/aws-dynamodb.ts`, `scripts/setup-dynamodb.js` | See service sections below |
| `AWS_DYNAMODB_TABLE` | `lib/aws-dynamodb.ts`, `scripts/setup-dynamodb.js` | See service sections below |
| `AWS_REGION` | `lib/aws-dynamodb.ts`, `scripts/setup-dynamodb.js` | See service sections below |
| `AWS_SECRET_ACCESS_KEY` | `lib/aws-dynamodb.ts`, `scripts/setup-dynamodb.js` | See service sections below |
| `CF_PAGES` | `scripts/build-dispatcher.js` | See service sections below |
| `CLOUDFLARE` | `scripts/build-dispatcher.js` | See service sections below |
| `CRON_SECRET` | `app/api/cron/discovery/route.ts` | See service sections below |
| `DATABASE_URL` | `scripts/migrate_profiles.js` | See service sections below |
| `GEMINI_API_KEY` | `lib/ai/gemini-client.ts` | See service sections below |
| `GEMINI_MODEL` | `lib/ai/gemini-client.ts` | See service sections below |
| `NEXT_PUBLIC_CAREER_DEMO_DATA` | `lib/career-intelligence/system-store.ts` | See service sections below |
| `NEXT_PUBLIC_DISABLE_GOOGLE_ONE_TAP` | `components/auth/google-one-tap.tsx` | See service sections below |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | `components/auth/google-one-tap.tsx` | See service sections below |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | `app/api/create-order/route.ts`, `app/api/payment/razorpay/create-order/route.ts`, `app/checkout/page.tsx` | See service sections below |
| `NEXT_PUBLIC_SITE_URL` | `app/dashboard/admin/settings/page.tsx`, `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `components/seo/json-ld.tsx` (+1 more) | See service sections below |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `app/dashboard/admin/settings/page.tsx`, `lib/supabase/env.ts`, `scripts/run_seed.js`, `scripts/seed-2026-curriculum.js`, `scripts/seed_via_api.js` (+3 more) | See service sections below |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `app/dashboard/admin/settings/page.tsx`, `lib/supabase/env.ts` | See service sections below |
| `NEXT_PUBLIC_SUPABASE_URL` | `app/actions/stats.ts`, `app/actions/testimonials.ts`, `app/dashboard/admin/settings/page.tsx`, `app/layout.tsx`, `hooks/use-realtime-data.ts` (+8 more) | See service sections below |
| `NEXT_PUBLIC_UPI_ID` | `app/api/create-order/route.ts`, `app/api/payment/create-order/route.ts`, `app/api/payment/razorpay/create-order/route.ts` | See service sections below |
| `NEXT_PUBLIC_UPI_NAME` | `app/api/create-order/route.ts`, `app/api/payment/create-order/route.ts`, `app/api/payment/razorpay/create-order/route.ts` | See service sections below |
| `NODE_ENV` | `app/actions/admin-opportunities.ts`, `app/api/cron/discovery/route.ts`, `app/api/payment/razorpay/create-order/route.ts`, `app/api/payment/razorpay/verify/route.ts`, `components/ui/error-boundary.tsx` | See service sections below |
| `RAZORPAY_KEY_ID` | `app/api/create-order/route.ts`, `app/api/payment/razorpay/create-order/route.ts`, `lib/payments.ts` | See service sections below |
| `RAZORPAY_KEY_SECRET` | `app/api/create-order/route.ts`, `app/api/payment/razorpay/create-order/route.ts`, `app/api/payment/razorpay/verify/route.ts`, `app/api/verify-payment/route.ts`, `lib/payments.ts` | See service sections below |
| `RAZORPAY_WEBHOOK_SECRET` | `lib/payments.ts` | See service sections below |
| `SMTP_HOST` | `lib/mailer.ts` | See service sections below |
| `SMTP_PASS` | `app/api/contact/route.ts`, `lib/mailer.ts` | See service sections below |
| `SMTP_PORT` | `lib/mailer.ts` | See service sections below |
| `SMTP_USER` | `app/api/contact/route.ts`, `lib/mailer.ts` | See service sections below |
| `SUPABASE_SERVICE_ROLE_KEY` | `lib/payments.ts`, `scripts/migrate_admin_roles.ts`, `scripts/run_seed.js`, `scripts/seed-2026-curriculum.js`, `scripts/seed_via_api.js` | See service sections below |
| `SUPPORT_EMAIL` | `app/api/contact/route.ts` | See service sections below |
| `__BUILDING_OPEN_NEXT` | `scripts/build-dispatcher.js` | See service sections below |

*(Additionally, Vitest integration tests inspect `SMOKE_TEST_REQUIRED`.)*

## 2. External Service Breakdown & User-Visible Failure Behavior

### 1. Supabase (PostgreSQL, Auth, RLS, Storage, Realtime)
- **Env Vars:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL` (migration scripts only).
- **Split Clients:** Newer modules use `lib/supabase/{env,server,browser,public}.ts` (`supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)`); legacy modules and proxy use `utils/supabase/{server,client,middleware}.ts`.
- **When It Fails / Misconfigured:**
  - `utils/supabase/server.ts` silently falls back to `"https://placeholder.supabase.co"` and `"placeholder-anon-key"`, causing downstream network errors or empty queries (`data = null`) rather than clean setup diagnostics.
  - Auth server actions in `app/auth/actions.ts:11` emit a misleading error referencing `app/.env.local` instead of root `.env.local`.
  - `app/api/axel/chat/route.ts` swallows Supabase auth lookup failures and continues with synthetic defaults (`streak: 5`, `enrolledCount: 3`).
  - `app/actions/stats.ts` returns **invented fallback metrics** (`"4.9/5"`, `"2.4K+"`, `"12+"`, `"8"`) if Supabase fails or returns zero counts.

### 2. Razorpay & Manual UPI QR Payments (3 Fragmented Stacks)
- **Env Vars:** `RAZORPAY_KEY_ID`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `NEXT_PUBLIC_UPI_ID`, `NEXT_PUBLIC_UPI_NAME`, `ALLOW_DEMO_PAYMENTS`.
- **Current Architecture Split:**
  1. **Unified Course Pass Flow:** `lib/payments.ts` + `lib/pass-actions.ts` + `components/learn/BuyPassButton.tsx` + `app/api/razorpay/webhook/route.ts`. Uses REST `POST https://api.razorpay.com/v1/orders` and writes `course_passes` via `SUPABASE_SERVICE_ROLE_KEY`.
  2. **Legacy Pricing / Checkout Razorpay + UPI Flows:** `app/pricing/page.tsx` + `app/checkout/page.tsx` call `/api/create-order`, `/api/payment/razorpay/create-order`, `/api/payment/razorpay/verify`, `/api/verify-payment`, `/api/payment/submit-utr`, updating `payment_orders` + `profiles.subscription_tier`.
  3. **Deprecated Subscription Endpoints:** `/api/razorpay/create-subscription` & `/api/razorpay/cancel-subscription` return HTTP `410`; `/api/webhook/razorpay` returns HTTP `200` stub stating Razorpay webhook migrated to QR.
- **When It Fails:**
  - Missing `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`: `/api/create-order` returns HTTP `503` `"Payment gateway not configured. Please contact support."`.
  - Unconfigured `paymentsEnabled`: `startCoursePass` returns `{ error }` displayed inline under `BuyPassButton`; `/api/razorpay/webhook` returns HTTP `503` (`payments disabled`).
  - Failed Razorpay script load (`https://checkout.razorpay.com/v1/checkout.js`) or `payment.failed` event: `BuyPassButton` displays inline `role="alert"` text (`"Checkout failed to load"` or `"The payment did not go through. You have not been charged."`).
  - Bad webhook HMAC signature: `/api/razorpay/webhook` returns HTTP `400` (`bad signature`).
  - **Order ID / Verify Mismatch:** `/api/payment/razorpay/create-order` stores internal `orderId` in `payment_orders.order_id` while `/api/verify-payment` queries by `razorpay_order_id`, and `/api/payment/razorpay/verify` updates `payment_orders` without scoping `.eq("user_id", user.id)`. Meanwhile `app/dashboard/certificates/page.tsx:26` still tells users `"The Course Pass is coming soon."`.

### 3. Google Gemini AI (`@google/genai`)
- **Env Vars:** `GEMINI_API_KEY`, `GEMINI_MODEL` (defaults to `"gemini-2.5-flash"`).
- **Callers:** `lib/ai/gemini-client.ts` → `lib/ai/axel-agent.ts` → `app/api/axel/chat/route.ts`.
- **When It Fails:**
  - If `GEMINI_API_KEY` is missing/empty (`getGeminiClient() === null`) or `gemini.models.generateContent` throws/returns invalid JSON, `lib/ai/axel-agent.ts` silently falls back to keyword/route-matched responses in `generateFallbackAxelResponse()`.
  - If `/api/axel/chat` throws unexpectedly, it still returns **HTTP `200`** with an in-character apology JSON payload (`"I ran into a temporary hiccup in my neural circuit..."`). The user is never told AI live inference failed.

### 4. Nodemailer / SMTP Email
- **Env Vars:** `SMTP_HOST` (default `smtp.gmail.com`), `SMTP_PORT` (default `587`), `SMTP_USER`, `SMTP_PASS`, `SUPPORT_EMAIL` (default `support@asci.academy`).
- **Callers:** `lib/mailer.ts` (`app/api/contact/route.ts`, `app/api/notify/password-changed/route.ts`).
- **When It Fails:**
  - When `SMTP_USER` or `SMTP_PASS` is unset, `sendMail` logs a console warning and **silently returns without throwing** (`app/api/contact` returns `{ success: true, delivered: false }`).
  - If `transporter.sendMail()` throws, `lib/mailer.ts:88` catches and logs the error without rethrowing, masking SMTP outages from `sendMail` callers. Note also `lib/mailer.ts:113` links to non-existent `/forgot-password` instead of `/auth/forgot`.

### 5. Google OAuth & Google One Tap (`accounts.google.com/gsi/client`)
- **Env Vars:** `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, `NEXT_PUBLIC_DISABLE_GOOGLE_ONE_TAP`, `NEXT_PUBLIC_SITE_URL`.
- **Callers:** `components/auth/google-one-tap.tsx`, `app/auth/actions.ts` / `app/actions/auth.ts`, `app/auth/callback/route.ts`.
- **When It Fails:**
  - If `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is missing or `NEXT_PUBLIC_DISABLE_GOOGLE_ONE_TAP === "true"`, `GoogleOneTap` renders `null` silently.
  - Script load failure triggers `onPromptUnavailable?.("script_load_error")`; Supabase `signInWithIdToken` errors log to console and abort without rendering a dedicated banner inside `GoogleOneTap`.
  - OAuth `/auth/callback` failures redirect to legacy `/login?error=...` (double-hop through `app/login/page.tsx` -> `/auth/login`) instead of `/auth/login`.

### 6. Live Opportunity Feeds & Opportunity Intelligence Connectors
- **Real Public APIs Used in `lib/feeds.ts` (Cached 1 hour via `unstable_cache`, 4.5s timeout):**
  - Remotive Jobs, Arbeitnow Jobs, Devpost Hackathons, Codeforces Contests.
  - **When They Fail:** `cached()` catches all network/HTTP/timeout errors and returns `[]` (`"a dead feed must never break the page"`). Users simply see fewer or zero listings without an error banner.
- **Official ATS Connectors in `lib/intelligence/connectors/`:**
  - `GreenhouseCareerConnector` (`https://boards-api.greenhouse.io/v1/boards/{boardToken}`) & `LeverCareerConnector` (`https://api.lever.co/v0/postings/{siteToken}?mode=json`) behind SSRF validation (`lib/intelligence/security/ssrf-protection.ts`). Return `[]` or `null` on 404/network error cleanly.
  - **CRITICAL — Mocked Connectors:** `DevpostConnector` (`lib/intelligence/connectors/devpost-connector.ts`) and `UnstopConnector` (`lib/intelligence/connectors/unstop-connector.ts`) **do NOT call external APIs** — they return hardcoded invented hackathons/competitions (e.g., `"Global Autonomous AI Agents Challenge 2026"`, `"Zerodha Tech & ASCI Academy"`, `"Google Cloud"` prizes) and report fake `"HEALTHY"` status checks!
- **Cron Trigger:** `/api/cron/discovery` checks `CRON_SECRET`, except when `CRON_SECRET` is unset and `NODE_ENV !== "production"` (bypasses auth).

### 7. Browser Code Execution (Pyodide CDN & Web Workers)
- **External Dependency:** `https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js` inside `lib/run-code.ts` (JS runs in local Web Worker).
- **When It Fails:** Infinite loops / hangs are killed after timeout with `{ error: "Stopped after X seconds. Is there an infinite loop?" }`. CDN load or syntax/runtime errors return `{ loadError }` or `{ error }` strings in the Practice/Code runner UI. Self-checked in browser (not server-judged).

### 8. Video Embeds, Analytics & AWS DynamoDB (Dormant)
- **Video Embeds (`lib/courses.ts`):** `videoEmbedUrl()` allows only HTTPS `youtube.com`/`youtu.be` (`youtube-nocookie.com/embed/...`) and `vimeo.com`/`player.vimeo.com`; invalid URLs return `null`.
- **Vercel Analytics (`app/layout.tsx`):** `<Analytics />` from `@vercel/analytics/next` fails silently in browser if blocked by adblockers.
- **AWS DynamoDB (`AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_DYNAMODB_TABLE`):** Unused by any route/API handler at runtime (`lib/aws-dynamodb.ts` has 0 active callers; superseded by Supabase `payment_orders`).
