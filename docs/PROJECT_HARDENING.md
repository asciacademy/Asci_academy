# Project hardening

## Scope

This pass improves authorization, truthful data states, enrollment persistence, validation tooling and hook safety. Existing staged, unstaged and untracked project work is preserved. No migrations, deployments, payments or Git commits are performed by this pass.

## Security boundaries

- A `demo_bypass` cookie is untrusted input, not a session or role.
- Protected middleware requests, including prefetches, require authentication.
- Admin layouts and opportunity-admin actions verify the user and stored role; authentication errors fail closed.
- Administrative read and merge-review actions enforce authorization directly, not only through page navigation.
- `getDashboardBundle` derives user identity from `auth.getUser()`. Its legacy user argument cannot select another account.
- Certificate issuance requires authentication, server-side completion evidence and successful persistence. Client-provided completion assertions do not authorize issuance.

These application checks complement, but do not replace, deployed Supabase RLS. Live database policies and role provisioning still need environment-specific verification.

## Data integrity

- The career dashboard defaults to an honest unavailable/empty state rather than fabricated personal scores and achievements.
- `NEXT_PUBLIC_CAREER_DEMO_DATA=true` enables a clearly labeled build-time preview; this does not grant access or create verified credentials.
- Opportunity lookups and posts no longer substitute fixture records on database failure. Failed post writes report failure.
- Bundled curriculum remains usable educational content. Enrollment requires a database-backed course and successful save before local state changes, success UI or navigation.
- Enrollment UI blocks duplicate submissions and provides retryable errors.
- Growth CRM queries return actual records or an unavailable state. Next.js dynamic/navigation control-flow exceptions propagate normally.
- Growth overview calculations require recorded reporting settings and complete ledgers. Large datasets need database-side aggregation before reporting totals; incomplete financial totals fail closed.
- Communication template defaults are editable content, not evidence that any communication or transaction occurred.

## Quality gates

```bash
npm run typecheck
npm run lint
npm test
npm run build:next
```

For required live route checks, start a server and run `npm run test:live`. Set `TEST_BASE_URL` if not using port 3000. An unreachable server fails required mode; ordinary tests explicitly skip unavailable live routes.

ESLint uses Next Core Web Vitals and TypeScript rules. Generated artifacts and scratch/tool state are excluded; application code is not broadly suppressed. TypeScript build errors are no longer ignored.

Three resume overlays now mount their stateful contents only when visible, eliminating conditional hook order and resetting draft state from the current selection.

## Remaining work

- Reconcile existing historical UI/design assertions against the active implementation. Do not change product behavior or weaken assertions simply to obtain a green test run.
- Resolve the remaining ESLint backlog in bounded feature areas, prioritizing runtime defects over stylistic rules.
- Connect the career dashboard to real analysis and user evidence; the preview is not a completed backend integration.
- Review remaining client-side CRM sample statistics and simulated actions. The database service no longer supplies invented operational records, but that does not certify every UI metric as live.
- Add server-side aggregation for large growth financial datasets and historical funnel telemetry.
- Validate authenticated journeys, Supabase RLS, payment webhooks and provider integrations in a controlled environment.
- Consolidate earlier UI variants only after confirming references and preserving intentional previews.

## Verification for this pass

- `npm.cmd run build:next`: passed, including TypeScript and generation of 2,632 pages. The previous CRM fallback/dynamic-server exception log flood no longer appeared. Next still warns that the middleware convention is deprecated in favor of proxy.
- Required HTTP smoke suite against a freshly started local production server on port 3107: 29 passed. The isolated server was stopped after the run.
- Combined focused authorization, dashboard identity, production-data, growth-data, enrollment, resume-view and admin-opportunity checks: 112 passed across 7 files.
- Full `npm.cmd test`: 1,314 passed and 63 failed; 120 test files passed and 18 failed. Failures remain concentrated in historical landing/dashboard/design expectations and require reconciliation with intended current behavior.
- `npm.cmd run lint -- --quiet`: executes correctly but fails with 1,152 errors. All 13 identified conditional-hook violations in the three resume overlays were fixed; this is not a claim that all other lint categories are resolved.
- No browser-interaction walkthrough, authenticated live RLS audit, payment test, deployment or Cloudflare build was performed.

No claim of complete production readiness is implied by the build or focused regression tests. In particular, the full test and lint gates are still red.
