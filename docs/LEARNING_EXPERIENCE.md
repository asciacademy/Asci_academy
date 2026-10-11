# ASCI learning experience

## Reference patterns and limits

The public CodeWithHarry tutorial and course catalogs were read to understand language-first discovery, clear course metadata and direct learning entry points:

- https://www.codewithharry.com/tutorials
- https://www.codewithharry.com/courses

The requested CodeChef practice/dashboard URLs returned JavaScript shells through text retrieval, and the built-in browser did not open successfully. No claim is made to have inspected a signed-in CodeChef dashboard or its complete curriculum.

Unstop's live page likewise did not yield usable layout content in this session. The existing `docs/unstop-design-tokens.md` informed the sapphire/blue palette, white cards, muted canvas, compact navigation and rounded controls. This is an original ASCI interface, not a copy of another site's branding or course content.

## Implemented learning flow

1. **Discover:** the landing page explains Learn → Practice → Build → Career and links directly to real destinations.
2. **Choose:** tutorial discovery supports language/category search. The course catalog has URL-backed query, language, level and access filters; unsupported or empty selections show a recovery path.
3. **Understand:** a language overview leads to chapter navigation, original explanations, example source, expected output, pitfalls and self-check feedback.
4. **Practice:** select a language, topic or difficulty and open an actual published exercise. Unknown slugs do not silently load a different challenge.
5. **Continue:** authenticated dashboard enrollment/completion data identifies the next lesson. Failed reads show unavailable, not invented progress.

## Content available now

- 14 tracks: Python, C, C++, Java, JavaScript, TypeScript, HTML, CSS, React, SQL, Go, Rust, C#, PHP.
- 3 introductory lessons per track: **42 lessons, 42 explained examples and 42 self-checks**.
- 27 practice entries: 12 original executable JavaScript exercises, 13 language-specific prediction/self-check exercises, and 2 inspected existing DSA problems.
- The existing ASCI course curriculum remains available and is filtered rather than replaced with scraped courses. Counts derive from actual lesson records.

This is a complete introductory browse/read/check/practice flow, not the full content inventory of the reference platforms. Further intermediate/advanced material needs original authoring and validation.

## Execution contract

- JavaScript executes in a disposable browser worker, with real test comparisons and a 1.5-second wall-time limit including worker startup.
- Invalid programs, wrong answers and timeouts produce actual failure states.
- Non-JavaScript execution requests return unsupported; language self-checks compare written predictions without claiming compilation, execution credit or XP.
- Function time is measured. Memory is not measured; no performance percentiles are fabricated.
- Practice feedback is local, not a ranked contest judgment or server-verified credential. The worker is not a hostile-code security boundary or a heap quota.
- A remote compiler/judge, its isolation model and account configuration have not been added. Tutorials explain how to try examples locally.

## Progress and enrollment contract

- Dashboard identity always comes from verified authentication.
- Enrollment and completion records are paginated rather than limited to the latest 50 completions, then deduplicated.
- Progress denominators use active lessons. 100% means all of those lessons are complete.
- Weekly activity reports recorded lesson completions and durations, in explicitly labeled UTC days; missing duration is not guessed.
- Course-detail enrollment waits for confirmed persistence before updating local enrollment state or navigating. Failures can be retried.
- Browser-only lesson markers are labeled unverified and do not establish account completion. Browsing published lessons remains possible without claiming enrollment.
- Course-detail metadata no longer invents a faculty identity or accreditation guarantee. Clipboard success is shown only after a successful write.

## Main implementation locations

- `components/academy/`: shared navigation/shell, landing, tutorial discovery/reader controls, course discovery, practice workbench and learning dashboard.
- `lib/academy/`: original content catalogs, filters, practice fixtures and dashboard transformation/query helpers.
- `app/tutorials/`: catalog, language overviews, lesson pages and not-found recovery.
- `app/page.tsx`, `app/courses/`, `app/practice/`, `app/dashboard/page.tsx`: active entry points.
- `lib/dsa/code-runner.ts`: actual worker-based JavaScript execution and explicit unsupported states.
- `__tests__/academy/` and `__tests__/lib/academy-*.test.ts`: behavioral/content regression coverage.

## Verification and remaining limits

Use `npm run build:next`, `npm run typecheck`, scoped ESLint and the Academy tests. `npm run test:live` requires a running server and checks the new routes plus anonymous/forged-cookie rejection. Next.js can stream not-found pages with HTTP 200; the tests verify the noindex marker and actual error content as well as the allowed status.

Live browser inspection and phone testing were blocked by built-in browser startup timeouts. HTTP checks are not a substitute for interaction or visual verification. Signed-in Supabase enrollment/RLS and real account journeys still need environment-level verification.

The repository's historical UI/design tests and broader lint backlog remain separate work; passing the new checks does not imply every older variant or module is production-ready.

### Results for this implementation

- `npm.cmd run build:next`: passed, with TypeScript enforcement and 2,689 generated pages. The pre-existing middleware-to-proxy deprecation warning remains.
- `npm.cmd exec -- tsc --noEmit --incremental false`: passed after integration.
- Scoped ESLint on `components/academy`, `lib/academy`, tutorial/course/practice/dashboard entry points, course detail, mobile navigation, the code runner and Academy tests: passed without suppressing rules.
- Combined Academy, worker, practice-route, authentication, enrollment and directly affected learning/production-audit regression checks: **248 tests passed across 20 files**.
- Required HTTP smoke suite on a freshly started production server: **42 passed**, including tutorial/filtered catalog/practice routes, invalid content recovery and forged-cookie rejection.
- Full suite, `npm.cmd test -- --maxWorkers=4`: **1,487 passed, 58 failed; 132 files passed, 17 failed**. Remaining failures are in historical UI/design suites. They were not disabled.
- Built preview was started on `http://127.0.0.1:3108`; a direct HTTP probe returned 200. This is a local production preview, not a deployment.

Exact focused regression command:

```powershell
npm.cmd test -- __tests__/academy __tests__/lib/academy-code-runner.test.ts __tests__/lib/academy-practice.test.ts __tests__/components/academy-practice-routes.test.tsx __tests__/auth __tests__/components/saved-enrollment.test.tsx __tests__/components/phase-4-learn-experience.test.ts __tests__/components/phase-5-practice-experience.test.ts __tests__/components/phase-7-dsa.test.tsx __tests__/components/learning-experience.test.tsx __tests__/components/production-engineering-audit.test.tsx
```
