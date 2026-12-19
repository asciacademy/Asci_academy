# ASCI Academy — Top 15 Most Serious Problems (Phase 0 Audit)

> Ranked strictly by **direct harm to users or money** (revenue bypass, unauthorized administrative/financial actions, account/access breaches, misleading learner data, and broken core journeys). Every item is verified directly against source files and baseline command/Playwright outputs.

---

### 1. Fragmented & Broken Payment / Subscription Architecture (Financial Integrity & User Billing Risk)
- **Harm:** Users can be charged under conflicting product models or fail post-payment verification; attackers/bugs can mismatch orders or leave users without access after paying.
- **Evidence:**
  - Three competing payment stacks coexist: (a) Course Pass (`lib/payments.ts`, `lib/pass-actions.ts`, `components/learn/BuyPassButton.tsx`, `app/api/razorpay/webhook/route.ts` -> `course_passes`), (b) legacy subscription/tier checkout (`app/pricing/page.tsx`, `app/checkout/page.tsx`, `/api/create-order`, `/api/payment/razorpay/create-order`, `/api/payment/razorpay/verify`, `/api/verify-payment`, `/api/payment/submit-utr` -> `payment_orders` + `profiles.subscription_tier`), and (c) deprecated subscription routes returning HTTP `410` (`/api/razorpay/create-subscription`, `/api/razorpay/cancel-subscription`) or `200` stub (`/api/webhook/razorpay`).
  - `app/api/payment/razorpay/create-order/route.ts` writes an internal `orderId` into `payment_orders.order_id`, while `app/api/verify-payment/route.ts` queries `.eq("order_id", razorpay_order_id)` (never matching).
  - `app/api/payment/razorpay/verify/route.ts:133` updates `payment_orders` by `order_id` without scoping `.eq("user_id", user.id)` and relies on session profile tier mutation.
  - Meanwhile `app/pricing/page.tsx` sells recurring ₹1,999/mo & ₹5,999/mo `"Architect tier"` plans while `app/dashboard/certificates/page.tsx:26` still tells learners `"The Course Pass is coming soon."`.

### 2. Zero RLS on All 20 `growth_*` Tables + Unauthenticated CRM Server Actions (Direct Financial & PII Exposure)
- **Harm:** Anyone (including unauthenticated callers) can approve affiliate commission payouts, mint promo coupons, or read/alter ambassador, college, order, and lead PII.
- **Evidence:**
  - `supabase/migrations/create_growth_crm_os.sql` defines **20 `growth_*` tables** (`growth_ambassadors`, `growth_commission_ledger`, `growth_coupons`, `growth_leads`, `growth_orders`, etc.) with **zero `ENABLE ROW LEVEL SECURITY`** statements and **zero RLS policies**.
  - `lib/growth-crm/actions.ts` exports 7 `'use server'` mutations (`updateLeadStatus`, `addLeadNote`, `createGrowthTask`, `updateGrowthTaskStatus`, `submitAmbassadorApplication`, `approveCommissionPayout`, `createGrowthCoupon`) with **no `auth.getUser()` or role check**.

### 3. Self-Service Subscription Tier, XP & Ban Bypass via `profiles` RLS + `private.guard_profile()` Gap
- **Harm:** Any authenticated student can use the public Supabase client (anon key + session JWT) to grant themselves `subscription_tier = 'architect'`, unlimited XP, streaks, rank, or unban themselves—bypassing paid tiers entirely.
- **Evidence:**
  - `supabase_schema.sql` / `supabase_schema_v2.sql` grant `profiles` self-update (`auth.uid() = id`).
  - `supabase/migrations/20261216000001_merge_asci_craft_unified.sql` (`private.guard_profile()`) guards `id`, `email`, `created_at`, `onboarded`, `role`, and `organization_id`, **but omits `subscription_tier`, `subscription_status`, `current_period_end`, `xp`, `streak_count`, `rank`, and `is_banned`**.

### 4. Unprotected Legacy Lesson Player Routes & Spoofable `demo_bypass` Navigation Cookie
- **Harm:** Unauthenticated visitors can bypass the edge proxy to access `/courses/[slug]/learn`, and anyone setting a `demo_bypass` cookie spoofs Admin/Fellow UI state client-side.
- **Evidence:**
  - `utils/supabase/middleware.ts` (`proxy.ts`) protects `/dashboard`, `/admin`, `/profile`, `/onboarding`, `/learn`, `/auth/update-password`, **omitting `/courses/[slug]/learn` and `/courses/[slug]/learn/[moduleId]/[lessonId]`**.
  - `app/courses/[slug]/learn/layout.tsx` is a `"use client"` component with no server auth check.
  - `components/navigation/UnifiedNavbar.tsx` inspects a `demo_bypass` cookie in client state to render Admin/Fellow navigation items.

### 5. Unauthenticated Admin/Worker Operations Across Opportunity, Discovery, Career, Live-Class & Cron Endpoints
- **Harm:** Anonymous or non-admin users can trigger remote fetches (quota/rate-limit abuse), mutate opportunity states, inflate live class registration counts infinitely, or trigger discovery sweeps.
- **Evidence:**
  - `app/actions/discovery.ts`: `getDiscoveryQueueTelemetryAction`, `getFailedQueueJobsAction`, `getRecentSyncRunsAction`, and `retryFailedQueueItemAction` lack `verifyAdminAccess()`.
  - `app/actions/change-detection.ts`: all 4 exports (`detectAndApplyOpportunityUpdateAction`, `previewOpportunityDiffAction`, `sweepOpportunityExpirationsAction`, `getOpportunityVersionHistoryAction`) lack auth/admin checks, and `detectAndApplyOpportunityUpdateAction` trusts caller-supplied `options.changedBy`.
  - `app/actions/career.ts`: `verifyJobAvailabilityAction` and `sweepCareerAvailabilityAction` lack auth checks.
  - `app/actions/live-classes.ts`: `registerForLiveClass` ignores `user === null` and increments `live_classes.attendees_count` without a user registration row.
  - `app/api/cron/discovery/route.ts`: returns `null` (allows unauthenticated execution) whenever `CRON_SECRET` is unset and `NODE_ENV !== "production"`.

### 6. Client-Trusted Gamification Farming, Self-Approved Testimonials & Demo Certificate Verification Spoofing
- **Harm:** Destroys trust in certificates, leaderboards, and student reviews: learners can forge XP/streaks, publish unmoderated testimonials straight to the live site, and verify fake certificate IDs.
- **Evidence:**
  - `app/actions/gamification.ts`: `awardUserXpServer(amount)` trusts client-supplied XP; `claimDailyTaskServer(taskId, xpAmount)` trusts client XP without daily deduplication; `getUserGamificationStats(providedUserId)` accepts arbitrary user IDs; unauthenticated callers get fake `success: true`.
  - `app/actions/testimonials.ts`: `createTestimonial` hardcodes `is_approved: true`.
  - `app/verify/[id]/page.tsx`: includes hardcoded demo credential IDs (`demo`, `ASCI-2026-GRV-1427`, `ASCI-2026-GRV-4217`) and `localStorage` fallback.

### 7. Fabricated Outcomes, Partner Logos/Courses, Hardcoded Connectors & Fake Telemetry (Direct Rule Violation & Legal/Trust Risk)
- **Harm:** Misleads students about employment outcomes, claims fake university/vendor courses (`HarvardX`, `Columbia University`, `NVIDIA`, `Anthropic`), invents competition prizes (`Zerodha Tech`, `Google Cloud`), and violates the user's explicit rule against inventing data/statistics/partners/testimonials.
- **Evidence:**
  - `app/results/page.tsx` (`docs/audit/screenshots/results-1440.png`): hardcoded `"94%"`, `"+48%"`, `"1,400+"`, `"4.9/5"`, plus fabricated alumni quotes (`Sarah Chen`, `Marcus Vance`, `Aarav Patel`).
  - `app/axel/page.tsx` (`docs/audit/screenshots/axel-1440.png`) & `app/community/page.tsx` (`docs/audit/screenshots/community-1440.png`): `/axel` renders fabricated user telemetry (`Arjun Mehta`, `2,450 XP`) and fake blockchain compliance badge (`GRAVIT x ASCI ACADEMY`, `ISO/IEC 17024 COMPLIANT`, `Gravit-Chain-Mainnet`); `/community` renders hardcoded fake feed posts (`Elena Rostova`, `Vikram Malhotra`, `Priya Sharma`, `David Chen`) and club counts (`142 joined`).
  - `app/actions/stats.ts`: returns invented fallback metrics (`"4.9/5"`, `"2.4K+"`, `"12+"`, `"8"`) on errors or 0 DB rows.
  - `lib/courses-fallback.ts` rendered on `/courses` (`docs/audit/screenshots/courses-1440.png`): displays ~49 third-party-branded courses (`HarvardX`, `Columbia University`, `Google Cloud`, `Anthropic`, `IBM`, `freeCodeCamp`, `NVIDIA`).
  - `lib/intelligence/connectors/unstop-connector.ts` & `devpost-connector.ts`: return hardcoded fake events (`Zerodha Tech & ASCI Academy`, `Google Cloud`, `$25,000 USD`) instead of fetching real APIs.
  - `app/api/axel/chat/route.ts:36-37`: injects synthetic `streak: 5`, `enrolledCount: 3`.

### 8. Silent Service Failures Masking Broken Email, Gemini AI & Feed Filtering
- **Harm:** Contact inquiries fail silently without notifying users; Gemini outages are disguised as normal replies; email security links point to 404 pages; non-software jobs appear in engineering feeds.
- **Evidence:**
  - `lib/mailer.ts` silently returns when SMTP env vars are missing and catches/swallows `sendMail()` exceptions (`app/api/contact/route.ts` returns `{ success: true, delivered: false }`), while password reset alert template (`lib/mailer.ts:113`) links to non-existent `/forgot-password`.
  - `app/api/axel/chat/route.ts` & `lib/ai/axel-agent.ts` return HTTP `200` with scripted fallbacks even when `GEMINI_API_KEY` is absent or the API fails.
  - `lib/feeds.ts` returns `[]` on errors silently, and `career-1440.png` shows non-software listings such as `"Senior Aircraft Engineer (EASA B1) - Heavy Maintenance"` passing into `/career`.

### 9. Broken Dual Course Schema (`modules` vs `course_modules`) & Student-Client `INSERT` into `courses`
- **Harm:** Admin curriculum edits, duplication, and enrollments across legacy vs unified routes target incompatible tables and columns, causing missing lessons or failed enrollments.
- **Evidence:**
  - `app/actions/courses.ts`, `app/actions/curriculum.ts`, `app/actions/admin.ts`, and `app/actions/user.ts` read/write `modules` (`sequence_order`, `is_deleted`, `is_published`).
  - `lib/course-actions.ts`, `lib/catalog.ts`, and `app/learn/*` read/write `course_modules` (`position`, `status`).
  - `app/actions/courses.ts` `enrollInCourse` uses the student's session client to attempt inserting missing bundled courses directly into `courses` (blocked by RLS unless misconfigured).

### 10. Broken Auth Redirects, Placeholder Supabase Client & Shadowed Config Routes
- **Harm:** Users completing OAuth/recovery or hitting legacy admin redirects get bounced to wrong URLs or confusing error strings pointing to non-existent files.
- **Evidence:**
  - `app/auth/callback/route.ts` redirects errors to `/login` and recovery to `/reset-password` instead of canonical `/auth/login` & `/auth/update-password`.
  - `app/admin/layout.tsx` redirects unauthenticated admins to `/login?next=/admin` (double hop).
  - `app/auth/actions.ts:11` error tells operators to check `app/.env.local`; `utils/supabase/server.ts:8-9` silently uses `"https://placeholder.supabase.co"`.
  - `next.config.mjs` permanently redirects `/learning` → `/courses`, conflicting with `app/learning/page.tsx` on disk.

### 11. SQL Admin Role Taxonomy Drift & Non-Timestamped Migration History
- **Harm:** Policies and application checks disagree on `'super_admin'` vs `'superadmin'` vs `'admin'`, risking locked-out admins or inconsistent RLS enforcement; un-timestamped migrations threaten repeatable database setup.
- **Evidence:**
  - `fix_rls_recursion.sql` checks `'admin'`; `production_hardening_security_and_rls.sql` checks `IN ('admin', 'superadmin')` (missing underscore); `20261216000000_extend_user_role_enum.sql`, `create_announcements_table.sql`, and `verifyAdminAccess()` use `'super_admin'`.
  - Only 3 of 36 SQL files in `supabase/migrations/` carry timestamp prefixes.

### 12. Dual Admin Portals, Exposed Dev Tools & Orphaned Routes
- **Harm:** Operators have 36 legacy `/admin/*` pages alongside 14 unified `/dashboard/admin/*` pages managing overlapping entities through different auth helpers, plus dev/unlinked surfaces left reachable in production builds.
- **Evidence:**
  - `/admin/*` (36 routes, 8 unlinked `/admin/growth/*` sub-routes) uses `utils/supabase/server.ts` & `app/actions/admin.ts`; `/dashboard/admin/*` (14 routes) uses `requireProfile(['admin'])`, `app/dashboard/actions.ts`, `lib/course-actions.ts`, `lib/path-actions.ts`.
  - Unlinked dev/legacy routes `/code-graph` and `/preview` ship directly in production routes.

### 13. Failing Automated Quality Gates (`eslint` & `vitest`)
- **Harm:** Regressions cannot be caught reliably before deploy when lint and unit tests already fail with thousands of diagnostics and broken imports.
- **Evidence (Baseline `docs/audit/baseline.md`):**
  - `npm.cmd run lint` exits `1` with **4,168 problems** (**1,149 errors** including 847 `no-explicit-any` + 141 React 19 Compiler/Hooks diagnostics; **3,019 warnings**).
  - `npm.cmd test` exits `1` with **24 failed test files** (7 suite load failures due to `server-only` / moved modules + 17 stale assertion suites checking deprecated `#F05A00` / old DOM) and **46 skipped** smoke tests.

### 14. Extreme Component Duplication, Dead Code & Dormant AWS DynamoDB Overhead
- **Harm:** Slows development, causes inconsistent UI fixes across multiple copies of the same component, and carries unused AWS credentials/dependencies and Vercel-proxying worker scripts.
- **Evidence:**
  - **15 of 66 component folders** and **26 of 48 root components** have zero active imports from `app/`; only **418 of 986** subfolder files are reachable (`docs/audit/components.md`).
  - Competing UI libraries and duplicates (`OpportunityCard` ×8, `CourseCard` ×5, 7 navbars, 7 footers, `components/skeleton/` + `components/skeletons/`).
  - `lib/aws-dynamodb.ts`, `scripts/setup-dynamodb.js`, and `@aws-sdk/*` packages have **0 active callers**, while `scripts/build-dispatcher.js` generates a Cloudflare `_worker.js` proxy to `asci-academy.vercel.app`.

### 15. Broken Material Icon Ligatures, Duplicated Page Titles, Console 404/TLS Errors & Blank Canvas
- **Harm:** Breaks visual readability with colliding raw ligature text, degrades SEO/accessibility, and leaves broken UI regions on public pages.
- **Evidence (`docs/audit/screenshots/` & `docs/audit/baseline.md`):**
  - `/axel` (`axel-1440.png`) renders unstyled Material Symbols icon ligature names (`smart_toy`, `military_tech`, `check_circle`, `memory`, `forum`, `hub`, `verified_user`, `child_care`) overlapping text/layout.
  - Child routes render duplicated title suffix `| ASCI Academy | ASCI Academy` (`/courses`, `/paths`, `/practice`, `/career`, etc.).
  - Every Playwright capture logged `404 (Not Found)` subresource error(s); `/` desktop logged `403` + `FedCM` NetworkError; 390px mobile logged `net::ERR_CERT_AUTHORITY_INVALID`.
  - `/results` (`results-1440.png`) displays a large blank white band where `<AxelStage />` renders empty space.
