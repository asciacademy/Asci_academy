# ASCI Academy — Design System (`DESIGN.md`)

> Canonical Phase 5 design system. Replaces older design docs (`ASCI_DESIGN_SYSTEM.md`, `docs/ASCI_GLOBAL_DESIGN_SYSTEM.md`, `docs/unstop-design-tokens.md`). Live component showcase: **`/design-system`**.

## 1. Principles
- **Signature element:** The **working code editor** is the single standout visual focus on learning and landing pages. Everything around it stays quiet.
- **Avoid:** all-caps labels above headings, gradient decoration, uniform grids of identical cards, fade-in animations on every section, invented statistics or testimonials.
- **Brand assets:** Use the official ASCI logo and Axel assets exactly as supplied.

## 2. Colour Tokens (Light & Dark, WCAG 2.2 AA)

| Role | CSS Token | Light | Dark | Rules |
| :--- | :--- | :--- | :--- | :--- |
| Primary | `--ds-primary` | `#1C49C2` | `#4F7DF3` | Primary CTAs, links, active states |
| Text | `--ds-text` | `#0F172A` | `#F8FAFC` | Headings and primary copy |
| Muted Text | `--ds-text-muted` | `#475569` | `#CBD5E1` | Secondary prose, metadata |
| Page Canvas | `--ds-canvas` | `#FBF9F8` | `#0B0F19` | Warm neutral page background |
| Surface | `--ds-surface` | `#FFFFFF` | `#111827` | Panels, dialogs, cards, tables |
| Border | `--ds-border` | `#E2DFDC` | `#263145` | Quiet structural rules |
| Highlight | `--ds-highlight` | `#F59E0B` | `#F59E0B` | **Fill with `#0F172A` charcoal text only — never orange text on white** |
| Rare Accent | `--ds-accent-purple` | `#6D28D9` | `#A78BFA` | Rare accents only |
| Success | `--ds-success` | `#047857` | `#34D399` | Verification / passed test states |
| Danger | `--ds-danger` | `#B91C1C` | `#F87171` | Errors and destructive actions |

## 3. Typography (`app/layout.tsx`)
- **Headings:** `Bricolage Grotesque` (`--font-display`)
- **Body & UI:** `Inter` (`--font-sans`) — `68–70ch` max readable measure
- **Code only:** `JetBrains Mono` (`--font-mono`)

## 4. Spacing, Radius, Shadow, Motion & Layering
Defined in `app/globals.css` (`:root` and `.dark`):
- **Spacing:** `--ds-space-1` (4px), `2` (8px), `3` (12px), `4` (16px), `6` (24px), `8` (32px), `12` (48px), `16` (64px)
- **Radius:** `sm` (6px), `md` (8px), `lg` (12px), `xl` (16px), `full` (9999px)
- **Shadow:** `none`, `sm`, `md`, `lg`
- **Motion:** `fast` (120ms), `base` (180ms), `slow` (260ms) — automatically reduced to `0ms` under `prefers-reduced-motion: reduce`
- **Layering (z-index):** `base` (0), `sticky` (20), `dropdown` (40), `overlay` (50), `modal` (60), `toast` (70)

## 5. Canonical Component Set (`components/ui/`)
- Controls: `button.tsx`, `link.tsx`, `input.tsx`, `select.tsx`, `filter-bar.tsx`
- Navigation & Overlays: `tabs.tsx`, `dialog.tsx`, `drawer.tsx`, `dropdown-menu.tsx`, `sonner.tsx` / `toast.tsx`, `pagination.tsx`
- Data & Surfaces: `table.tsx`, `card.tsx`, `badge.tsx`, `progress.tsx`, `page-header.tsx`
- States: `skeleton.tsx`, `empty-state.tsx`, `error-state.tsx`
- Code Signature: `code-block.tsx`, `editor-frame.tsx`

Every interactive primitive supports keyboard navigation, visible focus rings (`--ds-focus-ring`), hover/active/disabled/loading/error states, reduced motion, and minimum WCAG 2.2 AA contrast.

## 6. Approved Page Wireframe Structure
- **Home (`/`):** Short headline + runnable code editor (no sign-up needed) → ruled Learn/Practice/Build/Career flow → real courses/paths → live opportunities → pricing summary → FAQ accordion → compact footer.
- **Lesson (`/courses/[slug]/lessons/[lessonId]`, `/tutorials/[lang]/[lesson]`):** Chapter sidebar + breadcrumb → readable column (`max 68–70ch`) → runnable editor example → self-check → previous/next + completion → optional collapsible Ask Axel panel (with text-only mode and `Offline Mentor` badge when fallback answers).
