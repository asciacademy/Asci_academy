# ASCI Academy design research notes

**Research date:** 2026-10-10  
**Purpose:** preserve the reference observations used to audit ASCI Academy's product structure and design direction. These notes describe patterns, not a request to copy branding, content or proprietary UI.

## Reference observations

### Unstop — ecosystem density and discovery

- URL: <https://unstop.com/> (observed/retrieved on 2026-10-10).
- Retrieval was **blocked by cookies/JavaScript** in the research session, so no claim is made about a complete live DOM or authenticated experience.
- Existing repository notes and the local token document preserve the intended useful patterns: compact navigation, white cards on a muted canvas, clear opportunity metadata, filterable discovery and action-oriented cards.
- ASCI implication: use the ecosystem breadth as an information-architecture reference, while keeping content and visual identity original. Avoid pretending that Unstop was fully browser-validated in this pass.
- Local evidence: `docs/unstop-design-tokens.md`, `docs/LEARNING_EXPERIENCE.md`, `components/discovery/`, `components/opportunities/` and `lib/intelligence/`.

### Linear — compact work surfaces and visible progress

- URL: <https://linear.app/> (observed/retrieved on 2026-10-10).
- The useful pattern is a compact issue/list surface paired with a persistent sidebar and explicit workspace hierarchy. Progress, status and ownership remain visible without turning each screen into a marketing hero.
- ASCI implication: dashboards, learning queues, application trackers and admin worklists should privilege scannable rows, strong hierarchy, visible status/provenance and short paths to the next action.
- Local evidence: `components/dashboard/`, `components/application-tracker/`, `components/admin/`, `components/navigation/`.

### Apple — concise promise, one primary action, product modules

- URL: <https://www.apple.com/> (observed/retrieved on 2026-10-10).
- Apple consistently demonstrates a concise hero promise, a single clear primary CTA and subsequent product modules that explain capability through structured product evidence.
- ASCI implication: the landing page should answer what ASCI is quickly, give one dominant next step, then move through learning/practice/build/career modules. It should not stack many competing CTAs or unsupported claims above the fold.
- Local evidence: `app/page.tsx`, `components/academy/academy-landing.tsx`, `docs/ASCI_GLOBAL_DESIGN_SYSTEM.md`, `__tests__/academy/landing.test.tsx`.

### Coursera — role/goal/category discovery and organization trust

- URL: <https://www.coursera.org/> (observed/retrieved on 2026-10-10).
- Discovery is organized around role, goal and category choices, with course metadata and organization/institution trust close to the decision point.
- ASCI implication: expose language, experience, role and access filters; make provider/organization, outcome and credential evidence explicit; keep catalog counts truthful and explain empty states.
- Local evidence: `app/courses/page.tsx`, `lib/curriculum-data.ts`, `lib/coursera-metadata.ts`, `components/courses/`, `__tests__/academy/discovery-integration.test.tsx`.

### GitHub — workflow cohesion, activity and provenance/security

- URL: <https://github.com/> (observed/retrieved on 2026-10-10).
- GitHub's product strength is workflow cohesion: navigation connects repositories, activity, issues, pull requests and contribution history. Activity has provenance, and security/privacy controls are visible product concerns rather than afterthoughts.
- ASCI implication: connect learning evidence to projects, practice submissions, applications and verified credentials; show when evidence is account-backed, local-only, preview data or unverified. Keep security boundaries visible around AI, resumes, opportunity data and admin actions.
- Local evidence: `lib/student-intelligence/`, `lib/security/`, `components/dashboard/`, `components/projects/`, `components/security/`, `docs/PROJECT_HARDENING.md`.

### GSAP — focused core, React cleanup and accessible motion

- React guidance: <https://gsap.com/resources/React/> (retrieved 2026-10-10).
- Context cleanup: <https://gsap.com/docs/v3/GSAP/gsap.context/> (retrieved 2026-10-10).
- Responsive contexts: <https://gsap.com/docs/v3/GSAP/gsap.matchMedia/> (retrieved 2026-10-10).
- The guidance emphasizes a focused animation core, scoped React setup, cleanup/revert of created animations and responsive/accessibility-aware behavior. `useGSAP` is the preferred React-oriented cleanup pattern; `gsap.context()`/`ctx.revert()` is the repository's existing equivalent in several helpers.
- ASCI implication: motion should clarify hierarchy/state, remain interruptible, respect `prefers-reduced-motion`, and avoid adding parallax, magnetic hover, looping orbit or pulse effects merely because they are available.
- Local evidence: `hooks/use-gsap.ts` uses `gsap.context()` and `ctx.revert()`; `lib/gsap-motion.ts` adds cleanup for many helpers but needs a whole-product reduced-motion review. `package.json` installs `gsap` `^3.12.7`.

## Installed stack documentation references

These references are tied to packages actually declared in `package.json` and should be used when implementing follow-up work:

| Installed area | Repository package/code | Documentation |
|---|---|---|
| Next.js App Router | `next` `^16.3.5`, `app/` | <https://nextjs.org/docs/app> |
| Next authentication patterns | Supabase SSR helpers in `utils/supabase/`, `context/auth-context.tsx` | <https://nextjs.org/docs/app/building-your-application/authentication>, <https://supabase.com/docs/guides/auth/server-side/nextjs> |
| Server actions/data mutations | `app/actions/**` | <https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations> |
| Forms and schema validation | `react-hook-form` `^7.54.1`, `@hookform/resolvers`, `zod` | <https://react-hook-form.com/get-started>, <https://zod.dev/> |
| GSAP React integration | `gsap` `^3.12.7`, `hooks/use-gsap.ts`, `lib/gsap-motion.ts` | <https://gsap.com/resources/React/>, <https://gsap.com/docs/v3/GSAP/gsap.context/>, <https://gsap.com/docs/v3/GSAP/gsap.matchMedia/> |
| Tailwind and tokens | Tailwind CSS v4, `app/globals.css`, `lib/asci-design-system.ts` | <https://tailwindcss.com/docs> |

## Design principles carried into the audit

1. **Clarity before spectacle:** one page promise, one next step and short explanatory modules.
2. **Discovery with intent:** categories, roles, levels and goals should narrow a real catalog, not decorate a static grid.
3. **Evidence has provenance:** distinguish bundled content, local/browser state, verified account data, preview/demo data and unavailable backend data.
4. **Workflow continuity:** learning, practice, projects, opportunities, applications and credentials should connect through explicit next actions.
5. **Technical calm:** neutral surfaces, restrained accent use, strong typography and product evidence should carry the interface.
6. **Motion earns its place:** animate hierarchy or state; scope and revert effects; respect reduced motion and keyboard/touch use.
7. **Trust is a product feature:** auth boundaries, data availability, provider status and security controls should be visible and honest.

## Research limitations

- Unstop content retrieval was blocked by cookies/JS; its notes are based on the local research record and token document rather than a complete live crawl.
- No signed-in reference-platform experience was inspected.
- Built-in browser startup/interaction was unavailable for the repository audit; route evidence is therefore static, test-based and selected HTTP smoke evidence.
- These references inform direction only. They do not establish that every ASCI route currently follows the pattern; the route matrix records that distinction.
