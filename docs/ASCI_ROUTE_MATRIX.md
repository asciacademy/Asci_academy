# ASCI Academy route matrix

**Inventory date:** 2026-10-10  
**Source:** every `app/**/page.tsx` found in the repository.  
**Total:** **162 routes** — **19 public**, **83 student**, **24 career/AI**, **36 admin**.

## How to read this matrix

This is a static implementation and verifiability matrix. A route being listed means its `page.tsx` exists; it does not mean that every route was opened in a browser. The repository notes record a selected HTTP smoke run and explicitly say that a browser walkthrough, authenticated RLS audit, payment test, AI-provider test, deployment and Cloudflare build were not completed.

- **PASS** — direct static/test/selected HTTP evidence supports the stated route contract.
- **FAIL** — a known unresolved defect or production-truth concern is tied to the route.
- **BLOCKED** — meaningful verification requires auth, live database/RLS, payment, email/OAuth or AI/provider configuration not available to this audit.
- **NOT TESTED** — route exists, but no direct route evidence was found beyond static inspection.

Evidence shorthand: **S** = static route inspection; **H** = selected HTTP smoke evidence; **T** = focused unit/component/auth tests; **R** = repository documentation record. None of these shorthand labels claim full browser coverage.

## Public and authentication routes — 19

| Route | Current implementation and dependency | Evidence | Status |
|---|---|---|---|
| `/` | `app/page.tsx` → `AcademyLanding`; bundled catalog and shared shell | S/H/T: landing tests and root smoke | PASS |
| `/about` | Static/about surface | S only | NOT TESTED |
| `/achievements` | Achievements hub; account/achievement data may be needed for live state | S only | NOT TESTED |
| `/auth/confirm-email` | Supabase email confirmation client flow | S/T auth logic; provider not exercised | BLOCKED |
| `/auth/invite` | Supabase invitation acceptance flow | S/T auth boundaries; email/provider not exercised | BLOCKED |
| `/contact` | Contact form/page | S only; mail delivery not checked | NOT TESTED |
| `/design-system` | Interactive design-system showcase | S; visual tests exist, no browser review | NOT TESTED |
| `/ecosystem` | Ecosystem/marketing surface | S only | NOT TESTED |
| `/forgot-password` | Supabase password recovery request | S/T auth logic; email delivery not checked | BLOCKED |
| `/landing` | Historical/alternate landing implementation | S; active root is `/` | NOT TESTED |
| `/learn` | Legacy/canonical learn navigation and redirect handling | S/R; README documents routing intent | PASS |
| `/login` | Credentials/OAuth login UI and actions | S/H/T auth logic and login smoke; provider flow not tested | PASS |
| `/preview` | Explicit preview/demo surface | S only | NOT TESTED |
| `/pricing` | Pricing UI with Razorpay/payment branches | S/H route smoke; provider transaction not checked | BLOCKED |
| `/reset-password` | Supabase session/password update and notification call | S/T auth boundaries; provider/email not checked | BLOCKED |
| `/signup` | Signup/OAuth UI and redirect preservation | S/H/T auth logic and signup smoke; provider flow not tested | PASS |
| `/verify` | Certificate lookup entry point | S only; live registry not checked | BLOCKED |
| `/verify/[id]` | Dynamic certificate verification with database/local/demo branches | S/T certificate/auth logic; live registry not checked; demo/offline production boundary remains | FAIL |
| `/verify-otp` | OTP verify/resend through Supabase Auth | S/T auth boundaries; provider/email not checked | BLOCKED |

## Student and learning routes — 83

| Route | Current implementation and dependency | Evidence | Status |
|---|---|---|---|
| `/campus` | Campus experience surface; likely client/asset-heavy | S only | NOT TESTED |
| `/campus/ambassador` | Ambassador application/info surface | S only | NOT TESTED |
| `/certificates` | Authenticated certificate hub and issuance state | S/T certificate/auth logic; live account not checked | BLOCKED |
| `/challenges` | Challenge catalog | S only | NOT TESTED |
| `/checkout` | Authenticated/payment checkout UI and Razorpay actions | S; provider/payment not checked | BLOCKED |
| `/community` | Community hub | S/H route smoke; component coverage exists | PASS |
| `/competitions` | Competition catalog | S only | NOT TESTED |
| `/competitions/[slug]` | Competition detail with data/auth actions | S; live record/auth not checked | BLOCKED |
| `/courseraplus` | Legacy/plan route redirecting to pricing | S/H redirect smoke | PASS |
| `/courses` | Filtered course catalog | S/H/T Academy catalog and route tests | PASS |
| `/courses/[slug]` | Course detail and enrollment entry | S/T enrollment tests; public contract passes; live Supabase save not checked | PASS |
| `/courses/[slug]/learn` | Course player shell | S/T course/enrollment tests; live account not checked | PASS |
| `/courses/[slug]/learn/[moduleId]/[lessonId]` | Dynamic lesson player | S/T course/enrollment tests; live account not checked | PASS |
| `/dashboard` | Account-backed progress/dashboard | S/T dashboard identity/data tests; anonymous smoke only; live account journey not tested | BLOCKED |
| `/degrees` | Legacy route redirecting to courses | S/H redirect smoke | PASS |
| `/dsa` | DSA arena/visualizer | S/H/T DSA component coverage; not every interaction was browser-tested | PASS |
| `/dsa/a2z-sheet` | A2Z sheet viewer | S/T DSA coverage; no direct HTTP probe recorded | NOT TESTED |
| `/dsa/problem/[slug]` | Dynamic DSA problem | S; generated/static data and client execution | NOT TESTED |
| `/dsa/problems/[problemId]` | Dynamic problem route | S; generated/static data and client execution | NOT TESTED |
| `/dsa/strivers-a2z-sheet-learn-dsa-a-to-z` | Legacy/alternate A2Z route | S only | NOT TESTED |
| `/experience` | Legacy route redirecting to courses | S/H redirect smoke | PASS |
| `/explore` | Explore/discovery surface | S only; discovery components have unit coverage | NOT TESTED |
| `/learning` | Learning history/legacy surface | S only | NOT TESTED |
| `/live-classes` | Live class catalog | S/H route smoke; provider/session not checked | PASS |
| `/notifications` | Authenticated notification center/preferences | S; auth/data not checked live | BLOCKED |
| `/onboarding` | Authenticated onboarding/profile setup | S; auth/data not checked live | BLOCKED |
| `/paths` | Learning path catalog | S only | NOT TESTED |
| `/paths/[slug]` | Dynamic learning path detail | S only | NOT TESTED |
| `/plus` | Legacy/plan route redirecting to pricing | S/H redirect smoke | PASS |
| `/plus/[subjectSlug]` | Subject curriculum route | S; generated/static subject data | NOT TESTED |
| `/plus/[subjectSlug]/course` | Subject course route | S; generated/static subject data | NOT TESTED |
| `/plus/home` | ASCI+ home surface | S only | NOT TESTED |
| `/practice` | Curated practice catalog with filters | S/H/T practice route/catalog tests | PASS |
| `/practice/[slug]` | Practice exercise with explicit execution/self-check contract | S/H/T practice and runner tests | PASS |
| `/profile` | Account profile workspace | S/T authorization boundaries; live account not checked | BLOCKED |
| `/programs` | Legacy programming index redirecting to courses | S/H redirect smoke | PASS |
| `/programs/backend` | Backend program landing | S only | NOT TESTED |
| `/programs/c` | C program landing | S only | NOT TESTED |
| `/programs/c/course` | C course surface | S only | NOT TESTED |
| `/programs/cpp` | C++ program landing | S only | NOT TESTED |
| `/programs/cpp/course` | C++ course surface | S only | NOT TESTED |
| `/programs/css` | CSS program landing | S only | NOT TESTED |
| `/programs/css/course` | CSS course surface | S only | NOT TESTED |
| `/programs/dsa` | DSA program landing | S/T DSA-related component coverage | NOT TESTED |
| `/programs/dsa/course` | DSA course surface | S/T DSA-related component coverage | NOT TESTED |
| `/programs/dsa-advanced` | Advanced DSA program landing | S only | NOT TESTED |
| `/programs/dsa-advanced/course` | Advanced DSA course surface | S only | NOT TESTED |
| `/programs/dsa-intermediate` | Intermediate DSA program landing | S only | NOT TESTED |
| `/programs/dsa-intermediate/course` | Intermediate DSA course surface | S only | NOT TESTED |
| `/programs/git` | Git program landing | S only | NOT TESTED |
| `/programs/git/course` | Git course surface | S only | NOT TESTED |
| `/programs/html` | HTML program landing | S only | NOT TESTED |
| `/programs/html/course` | HTML course surface | S only | NOT TESTED |
| `/programs/java` | Java program landing | S; GSAP/client page | NOT TESTED |
| `/programs/java/course` | Java course surface | S; GSAP/client page | NOT TESTED |
| `/programs/java-advanced` | Advanced Java program landing | S only | NOT TESTED |
| `/programs/java-advanced/course` | Advanced Java course surface | S only | NOT TESTED |
| `/programs/java-intermediate` | Intermediate Java program landing | S only | NOT TESTED |
| `/programs/java-intermediate/course` | Intermediate Java course surface | S only | NOT TESTED |
| `/programs/javascript` | JavaScript program landing | S only | NOT TESTED |
| `/programs/javascript/course` | JavaScript course surface | S only | NOT TESTED |
| `/programs/python` | Python program landing | S; GSAP/client page | NOT TESTED |
| `/programs/python/course` | Python course surface | S; GSAP/client page | NOT TESTED |
| `/programs/react` | React program landing | S only | NOT TESTED |
| `/programs/react/course` | React course surface | S only | NOT TESTED |
| `/programs/sql` | SQL program landing | S only | NOT TESTED |
| `/programs/sql/course` | SQL course surface | S only | NOT TESTED |
| `/programs/system-design` | System design program landing | S only | NOT TESTED |
| `/programs/typescript` | TypeScript program landing | S only | NOT TESTED |
| `/programs/typescript/course` | TypeScript course surface | S only | NOT TESTED |
| `/programs/webdev` | Web development program landing | S only | NOT TESTED |
| `/programs/webdev/course` | Web development course surface | S only | NOT TESTED |
| `/projects` | Project catalog | S only | NOT TESTED |
| `/projects/[slug]` | Dynamic project detail | S only | NOT TESTED |
| `/sandbox/call-stack` | Interactive call-stack sandbox | S only; browser execution not directly tested | NOT TESTED |
| `/saved` | Saved items view with local/store and static examples | S; saved/enrollment tests do not prove this page's live entries; fixture/demo content needs reconciliation | FAIL |
| `/search` | Global search surface | S/T global-search tests; no direct route probe | NOT TESTED |
| `/settings` | Redirects to profile settings | S only | PASS |
| `/skills/[slug]` | Dynamic skill evidence view | S only; live evidence not checked | NOT TESTED |
| `/tutorials` | Tutorial catalog with actual counts | S/H/T tutorial tests and smoke | PASS |
| `/tutorials/[language]` | Language overview with generated params | S/H/T tutorial route/content tests | PASS |
| `/tutorials/[language]/[lesson]` | Lesson reader with generated params and recovery | S/H/T tutorial route/content tests | PASS |
| `/u/[username]` | Public profile route | S; Supabase profile lookup; live profile data not checked | BLOCKED |

## Career and AI routes — 24

| Route | Current implementation and dependency | Evidence | Status |
|---|---|---|---|
| `/applications` | Application tracker/assistant surface | S/T application tracker and assistant tests; account data not live | BLOCKED |
| `/axel` | Axel AI companion page | S/T Axel/contextual tests; provider not live | BLOCKED |
| `/career` | Career command center | S/T career intelligence tests; auth/profile/data not live | BLOCKED |
| `/career/applications` | Career-scoped application tracker | S/T application tests; account data not live | BLOCKED |
| `/career/assistant` | Career assistant UI | S/T career/assistant coverage; provider/auth not live | BLOCKED |
| `/career/auto-apply` | Auto-apply workflow | S; external application/provider effects not tested | BLOCKED |
| `/career/goal-engine` | Goal engine and gap analysis | S/T career goal-engine tests; account persistence not live | BLOCKED |
| `/career/preferences` | Career preference profile | S/T career profile/security tests; account not live | BLOCKED |
| `/career/resume-analyzer` | Resume analyzer UI and parser flow | S/T resume analyzer tests; file/provider/account journey not live | BLOCKED |
| `/career/resume-optimizer` | Resume optimizer UI/export flow | S/T optimizer tests; file/export/account journey not live | BLOCKED |
| `/career/workspace` | Opportunity/career workspace | S/T career workspace and opportunity tests; live data not checked | BLOCKED |
| `/career/workspace/[opportunityId]` | Opportunity-specific workspace | S/T workspace tests; live opportunity/account not checked | BLOCKED |
| `/discover` | Unified discovery hub | S/T discovery/opportunity component tests; live records not checked | NOT TESTED |
| `/internships` | Internship marketplace | S; database/connectors not checked | BLOCKED |
| `/internships/[id]` | Internship detail | S; database/connectors not checked | BLOCKED |
| `/jobs` | Job marketplace | S; database/connectors not checked | BLOCKED |
| `/jobs/[id]` | Job detail | S; database/connectors not checked | BLOCKED |
| `/opportunities` | Opportunity feed | S/T opportunity/discovery tests; live database not checked | BLOCKED |
| `/opportunities/[slug]` | Opportunity detail/application flow | S/T detail/application tests; live database/auth not checked | BLOCKED |
| `/portfolio` | Portfolio showcase with static/demo entries | S only; account-backed portfolio not checked | NOT TESTED |
| `/portfolio/[username]` | Public portfolio route | S only; public profile data not checked | NOT TESTED |
| `/results` | Results/intelligence surface with hard-coded interview, salary, enrollment, rating and alumni claims | S only; no visible data source or live evidence | FAIL |
| `/resume` | Resume intelligence/analyzer entry | S/T resume tests; file/account/provider journey not live | BLOCKED |
| `/resume/optimizer` | Resume optimizer entry | S/T optimizer tests; file/export/account journey not live | BLOCKED |

## Admin routes — 36

All admin routes are nested under `app/admin/layout.tsx`. That layout calls Supabase `auth.getUser()`, reads `profiles.role`, redirects unauthenticated users to `/login?next=/admin`, and redirects non-admin users to `/`. The rows below therefore record static implementation plus authorization evidence, not a completed live admin browser journey.

| Route | Current implementation and dependency | Evidence | Status |
|---|---|---|---|
| `/admin` | Admin overview | S/T auth boundaries and admin component tests | BLOCKED |
| `/admin/ambassadors` | Ambassador administration | S; admin auth and operational data required | BLOCKED |
| `/admin/analytics` | Admin analytics | S; admin auth/data required | BLOCKED |
| `/admin/analytics-product` | Product analytics | S; admin auth/data required | BLOCKED |
| `/admin/announcements` | Announcement editor/preview | S; admin auth/write data required | BLOCKED |
| `/admin/campaigns` | Campaign administration | S; admin auth/growth data required | BLOCKED |
| `/admin/certificates` | Certificate administration | S; admin auth/certificate data required | BLOCKED |
| `/admin/colleges` | College administration | S; admin auth/growth data required | BLOCKED |
| `/admin/competitions` | Competition administration | S; admin auth/data required | BLOCKED |
| `/admin/courses` | Course administration | S; admin auth/course writes required | BLOCKED |
| `/admin/courses/[id]/edit` | Course editor | S; admin auth/course writes required | BLOCKED |
| `/admin/growth` | Growth CRM overview | S/T growth boundary tests; live admin/data required | BLOCKED |
| `/admin/growth/ambassadors` | Growth ambassador operations | S; live admin/data required | BLOCKED |
| `/admin/growth/analytics` | Growth analytics | S/T growth data boundaries; live admin/ledger required | BLOCKED |
| `/admin/growth/campaigns` | Growth campaigns | S; live admin/data required | BLOCKED |
| `/admin/growth/colleges` | Growth college operations | S; live admin/data required | BLOCKED |
| `/admin/growth/communications` | Growth communications/templates | S; live admin/data/email required | BLOCKED |
| `/admin/growth/leads` | Growth leads | S/T growth data boundaries; live admin/data required | BLOCKED |
| `/admin/growth/masterclasses` | Growth masterclasses | S; live admin/data required | BLOCKED |
| `/admin/growth/payments` | Growth payments | S; live admin/Razorpay/ledger required | BLOCKED |
| `/admin/growth/rewards` | Growth rewards | S; live admin/data required | BLOCKED |
| `/admin/growth/settings` | Growth settings | S/T growth data boundaries; live admin settings required | BLOCKED |
| `/admin/growth/tasks` | Growth task queue | S; live admin/data required | BLOCKED |
| `/admin/internships` | Internship administration | S; admin auth/data required | BLOCKED |
| `/admin/jobs` | Job administration | S; admin auth/data required | BLOCKED |
| `/admin/leads` | Lead administration | S; admin auth/data required | BLOCKED |
| `/admin/lessons` | Lesson administration | S; admin auth/course writes required | BLOCKED |
| `/admin/live-classes` | Live-class administration | S; admin auth/provider/data required | BLOCKED |
| `/admin/masterclasses` | Masterclass administration | S; admin auth/data required | BLOCKED |
| `/admin/opportunities` | Opportunity intelligence/review UI | S/T admin opportunity intelligence tests; live admin/data required | BLOCKED |
| `/admin/payments` | Payment administration | S; admin auth/Razorpay/ledger required | BLOCKED |
| `/admin/projects` | Project administration | S; admin auth/data required | BLOCKED |
| `/admin/rewards` | Rewards administration | S; admin auth/data required | BLOCKED |
| `/admin/settings` | Admin settings | S; admin auth/settings data required | BLOCKED |
| `/admin/testimonials` | Testimonial administration | S; admin auth/content data required | BLOCKED |
| `/admin/users` | User administration | S; admin auth/role-sensitive data required | BLOCKED |

## Verification gaps to close

1. Run a real production preview and browser walkthrough for each canonical public route, including responsive and keyboard paths.
2. Run signed-in student journeys for enrollment, dashboard progress, profile, notifications, certificates and saved items against a controlled Supabase project.
3. Run signed-in admin journeys for one representative content, opportunity and growth route; verify RLS and direct action authorization.
4. Exercise OAuth/email OTP, Razorpay test payments/webhooks, AI provider streaming and external opportunity connectors without exposing credentials.
5. Reconcile the 58 full-suite failures and 1,152 recorded lint errors, preserving tests that identify historical/variant drift.
6. Consolidate design tokens and shells only after tracing active imports; do not delete historical routes/components solely because they are not the current root entry.
