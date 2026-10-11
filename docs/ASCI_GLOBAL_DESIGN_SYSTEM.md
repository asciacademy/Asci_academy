# ASCI Academy — Global Design System Specification (Phase 0)

> **Academy of Software Craft & Intelligence**
> **Philosophy:** Editorial + Product + Engineering
> **Character:** Intelligent, Precise, Calm, Premium, Technical, Human, Modern, Trustworthy.

---

## 1. Brand Identity & Positioning

* **Brand Name:** ASCI Academy
* **Full Name:** Academy of Software Craft & Intelligence
* **Tagline:** Learn. Practice. Build.
* **Positioning:** A practical technology learning and career platform that helps students move from concepts to technical capability through learning, practice, projects, simulations, assessments, and opportunities.
* **Core Design Rule:** The landing page and platform must feel like the homepage of a **technology product**, backed by an engineering team — not a collection of marketing sections, generic SaaS, or gamified LMS tropes.

### What to Avoid:
* ❌ Childish illustrations or cartoon mascots
* ❌ Overly gamified badges, coins, or game boards
* ❌ Cyberpunk / neon glows / futuristic clichés
* ❌ Generic SaaS templates with gradient text everywhere
* ❌ Generic LMS / textbook interfaces
* ❌ Unnecessary WebGL, 3D particles, and cursor-following gimmicks

---

## 2. Color System (Light-First Architecture)

ASCI Academy uses a calm, light-first canvas where typography and structure create authority. Dark sections are reserved for technical surfaces (e.g. terminals, code visualizers, and selective high-contrast chapters).

### Palette Tokens

| Token Role | Hex Code | Purpose / Application |
| :--- | :--- | :--- |
| **Main Canvas** | `#FDFDFC` | Base background for hero and major light sections |
| **Secondary Canvas** | `#F7F7F5` | Alternating section background, subtle feature containers |
| **Card Surface** | `#FFFFFF` | Default card background, elevated with contrast |
| **Primary Text** | `#151515` | Headings, titles, high-contrast text |
| **Secondary Text** | `#666666` | Body text, descriptions, supporting labels |
| **Muted Text** | `#8A8A8A` | Technical metadata, timestamps, subtle captions |
| **Border (Subtle)** | `#E7E7E3` | Standard structural borders, card perimeters, dividers |
| **Strong Border** | `#D8D8D3` | Hover states, active controls, emphasized outlines |
| **Primary Accent** | `#F59E0B` | Amber accent for precision cues, compiler success, milestones |
| **Accent Highlight** | `#FFB547` | Hover states for primary accent |
| **Dark Section** | `#111111` | Technical feature breaks, code terminals, dark chapters |
| **Dark Secondary** | `#181818` | Terminal headers, dark container card surfaces |

### Visual Balance Formula
```
┌───────────────────────────────────────────────┬───────────────────┬─────────┐
│              80% Neutral                      │     15% Dark      │ 5% Amb. │
│  (#FDFDFC, #F7F7F5, #FFFFFF, #151515, #E7E7E3)│(#111111, #181818) │(#F59E0B)│
└───────────────────────────────────────────────┴───────────────────┴─────────┘
```
* **Amber (`#F59E0B`) is an accent, NEVER the visual background or entire identity.**

---

## 3. Typography Hierarchy

Typography carries the visual identity of ASCI Academy. We do not compensate for weak typography with heavy gradients or decorative graphics.

### Typefaces
1. **Display:** `Instrument Serif` (Editorial authority, human elegance)
2. **UI / Body:** `Inter` (Precise, calm, neutral readability)
3. **Technical:** `JetBrains Mono` (Code, metadata, compiler statuses, tracks)

### Typographic Scale

#### Desktop Scale
* **Hero Heading:** `72–96px` (`clamp(72px, 6vw, 92px)`), line-height `1.04`, tracking `-0.025em`, font `Instrument Serif`
* **Section Heading:** `48–64px` (`clamp(48px, 4.2vw, 60px)`), line-height `1.08`, tracking `-0.02em`, font `Instrument Serif`
* **Subheadings:** `28–36px` (`clamp(26px, 2.5vw, 32px)`), line-height `1.25`, font `Inter` (Medium)
* **Body Text:** `16–19px` (`17px`), line-height `1.65`, font `Inter` (Regular)
* **Small Text:** `13–14px` (`13.5px`), line-height `1.55`, font `Inter`
* **Technical Labels:** `11–13px` (`12px`), font `JetBrains Mono` (Bold/Semi-bold, uppercase, tracking `0.06em`)
* **Code / Terminal:** `12–14px` (`13px`), font `JetBrains Mono`

#### Mobile Scale
* **Hero Heading:** `44–56px` (`clamp(44px, 10vw, 54px)`), line-height `1.08`
* **Section Heading:** `36–44px` (`clamp(34px, 7.5vw, 42px)`), line-height `1.12`
* **Body Text:** `16px`, line-height `1.6`

---

## 4. Layout & Grid Geometry

* **Max Content Width:** `1200–1280px` (`max-w-[1240px]` canonical)
* **Desktop Grid:** 12-column responsive grid (`grid-cols-1 md:grid-cols-6 lg:grid-cols-12`)
* **Gutters:** `px-4 sm:px-6 lg:px-8` (32–64px responsive side margins)
* **Section Vertical Rhythm:**
  * Major sections: `py-20 sm:py-24 lg:py-28` (80–112px)
  * Compact sections: `py-12 sm:py-16` (48–64px)
* **Compositional Rules:**
  * Intentional whitespace.
  * Asymmetrical layouts (e.g. 5:7 column split, offset editorial quotes).
  * Full-width visual breaks (1px `#E7E7E3` hairline border dividers).
  * Horizontal product showcases.

---

## 5. Shape Hierarchy & Border Radius Rules

> **Critical Rule:** Avoid excessive pill-shaped UI. Pill radius (`rounded-full`) is strictly restricted to tags, statuses, categories, and filters. Buttons and cards must never be pills!

| UI Element | Radius | Tailwind Class |
| :--- | :--- | :--- |
| **Small Controls (Inputs, Dropdowns)** | `8px` | `rounded-[8px]` |
| **Buttons (Primary, Secondary, Accent)** | `8–10px` | `rounded-[9px]` |
| **Cards & Modules** | `12–16px` | `rounded-[14px]` |
| **Large Feature Containers** | `20px` | `rounded-[20px]` |
| **Tags, Statuses, Categories, Filters ONLY** | `9999px` | `rounded-full` |

---

## 6. Shadows & Depth

Shadows are kept **extremely subtle**. The design prioritizes **border + background contrast** over large floating drop shadows.

* **Subtle Surface:** `shadow-[0_1px_2px_rgba(0,0,0,0.03)]`
* **Card Surface:** `shadow-[0_1px_3px_rgba(0,0,0,0.04)]`
* **Hover Elevation:** `shadow-[0_2px_8px_rgba(0,0,0,0.05)]` + `border-[#D8D8D3]`
* **Dark Surfaces:** Rely on `#262626` 1px border; do not use muddy glow halos.

---

## 7. Iconography & Visual Assets

* **Icons:** Lucide React or custom technical SVG.
* **Style:** Simple, technical, monochrome by default (`#151515`, `#666666`, `#8A8A8A`).
* **Stroke:** 1.5px to 2px crisp geometric weight.
* **Prohibited:** Emojis as UI icons, cartoon stickers, generic 3D blobs.
* **Visual Asset Strategy:**
  1. Product UI (authentic compiler frames, DSA graph steps, resume AST parse tree)
  2. Technical diagrams & circuit/node SVGs
  3. Real code snippets (Rust, TypeScript, C++, Python)
  4. Lightweight canvas visualizers

---

## 8. Motion System

Motion must explain spatial hierarchy and state progression.

* **Allowed Transitions:**
  * Fade in (`opacity: 0 -> 1`)
  * Slide reveal (`translateY: 8px -> 0px`)
  * Subtle hover scale (`scale-[0.98]` on active click)
* **Duration:** `150ms` (hover/click) to `350ms` (drawer/section reveal), max `500ms`.
* **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)`
* **Prohibited:** Continuous floating particles, constant spinning graphics, excessive parallax, cursor-follow effects.

---

## 9. Component Token Implementation

All tokens and style generators are centralized in:
* **Token Dictionary:** `lib/asci-design-system.ts`
* **Tailwind & CSS Variables:** `app/globals.css`
* **Foundation Primitives:** `components/landing/foundation/primitives.tsx`
* **Interactive Showcase:** `app/design-system/page.tsx`
