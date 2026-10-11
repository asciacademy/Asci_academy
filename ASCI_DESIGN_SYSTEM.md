# ASCI Academy — Design System & Product Constitution

> **Brand Identity:** ASCI Academy (Academy of Software Craft & Intelligence)  
> **Core Formula:** Unstop's Career Ecosystem + Coursera's Clarity + Udemy's Course Discovery  
> **Aesthetic Thesis:** Professional education platform first → Career ecosystem second → Technology as enabler, not the visual identity.  
> **Canonical Ratio:** 80% Neutral Surfaces · 15% Dark Technical Surfaces · 5% ASCI Orange Accent

---

## 1. Product Positioning & Information Architecture

ASCI Academy is **not a landing page with 20 marketing sections**, nor is it an AI startup gimmick. It is a unified, calm, and rigorous software education & career platform.

A student arriving at ASCI must understand within **5–10 seconds**:
1. **What is ASCI?** — A practical technology learning and career platform.
2. **What can I learn?** — Clear career paths (AI, Software Engineering, Data Science, Web, Cloud, Cybersecurity).
3. **Why should I trust it?** — Structured curriculum, hands-on projects, verifiable credentials, and real industry alignment.
4. **What should I do next?** — Search courses or jump straight into a structured learning path.

### Platform Information Architecture
```
ASCI
│
├── Home (Front door: 7 clear sections)
│
├── Learn
│   ├── Courses (Catalog discovery & search)
│   ├── Learning Paths (End-to-end career curricula)
│   ├── Live Classes (Interactive cohort sessions)
│   └── Projects / Practice (Interactive browser sandbox & challenges)
│
├── Career
│   ├── Jobs (Roles matched to verified skills)
│   ├── Internships (Early-career opportunities)
│   ├── Resume / ATS (Automated technical resume analyzer)
│   └── Interview Prep (Targeted technical mock interviews)
│
├── Opportunities
│   ├── Hackathons (Collaborative product builds)
│   ├── Competitions (Algorithmic & system design contests)
│   └── Events (Workshops and tech talks)
│
└── Student Portal
    ├── Dashboard (Active coursework & streak)
    ├── Progress (Skill competency matrix)
    ├── Certificates (Verifiable cryptographic credentials)
    └── Profile (Portfolio & public proof-of-work)
```

---

## 2. The 20 ASCI Design Principles (The Constitution)

Every design decision, pull request, and AI coding session must strictly adhere to these 20 non-negotiable principles:

1. **Clarity over decoration:** If an element does not help a student understand, discover, or learn, remove it.
2. **Learning task over visual spectacle:** The interface serves the student's learning momentum, not a designer's portfolio showcase.
3. **One visual language across the entire product:** No mismatched styles between homepage, course player, and dashboard.
4. **White-first interface:** Clean, quiet, high-contrast, editorial educational SaaS surfaces.
5. **Orange is an accent, never wallpaper:** ASCI Orange (`#F05A00`) is restricted to primary interactive cues, never whole backgrounds.
6. **One typography family:** Use **Inter** exclusively across the entire application for clean, modern readability.
7. **Strict 8px spacing system:** Use only increments of 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px. Never arbitrary pixels.
8. **1200–1280px content container:** All major sections share identical left and right vertical grid boundaries.
9. **Minimal shadows:** Use 1px crisp borders (`#E6E6E3`) and contrast; avoid floaty, blurry drop shadows.
10. **No unnecessary gradients:** No rainbow gradients, no purple-blue hero washes, no glowing text.
11. **No decorative 3D objects or robots:** No 3D floating spheres, robots, cyber-brains, or WebGL gimmicks.
12. **No fake statistics:** Never invent student counts (e.g., "50,000+ Students") or placement percentages.
13. **No fake testimonials:** Real student feedback only. Early stage builds credibility through curriculum clarity.
14. **No fake partner logos:** Real partners and company affiliations only.
15. **No excessive cards:** Avoid card-within-card-within-card nesting. Use clean vertical dividers and clear hierarchy.
16. **No huge text walls:** Concise, high-signal, human English product copy.
17. **Every CTA must have a clear purpose:** "Explore courses", "Explore learning paths", "View curriculum". Never vague marketing fluff.
18. **Every animation must communicate state:** 100–150ms interaction feedback, subtle progress bars, gentle scroll reveals. Never distraction.
19. **Mobile is a first-class experience:** Responsive by design from day one (4-col → 2-col → 1-col; simple hamburger nav).
20. **Accessibility is part of the design:** 44px minimum touch targets, WCAG AAA contrast, keyboard navigable, semantic HTML.

---

## 3. Visual System & Color Tokens

ASCI Academy is built on an **80% Neutral / 15% Dark / 5% Accent** color distribution.

### Color Palette

| Token Name | Hex Code | Role & Application |
| :--- | :--- | :--- |
| **Canvas Primary** | `#FFFFFF` | Primary page background, navbar, default cards |
| **Canvas Secondary**| `#FAFAF8` | Alternating section backgrounds, subtle module containers |
| **Text Primary**   | `#171717` | High-contrast headings, active titles, prominent labels |
| **Text Secondary** | `#667085` | Descriptions, supporting body text, metadata |
| **Text Muted**     | `#8C95A6` | Captions, timestamps, disabled labels |
| **Border Subtle**  | `#E6E6E3` | Standard structural borders, card perimeters, dividers |
| **Border Strong**  | `#D0D0CB` | Hover states, active tabs, focused input outlines |
| **ASCI Orange**    | `#F05A00` | Primary CTA buttons, key active indicators, badges |
| **Orange Hover**   | `#D94F00` | Hover state for primary buttons |
| **Dark Canvas**    | `#111111` | Technical modules, terminal embeds, code previews, footer |
| **Dark Secondary** | `#1C1C1C` | Dark card surface, terminal top bars |

### Prohibited Styles:
- ❌ No neon greens, cyans, or cyberpunk purple glows.
- ❌ No continuous animated gradient backgrounds.
- ❌ No heavy glassmorphism (`backdrop-blur-3xl` with white opacity overlays).
- ❌ No pill-shaped buttons (pills are strictly reserved for status badges/tags).

---

## 4. Typography Hierarchy (Inter)

Use **Inter** exclusively across UI, display headings, and body copy. (Code snippets and compiler output use `monospace` / `JetBrains Mono`).

### Type Scale

| Level | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Title** | `48–56px` | 700 (Bold) | `1.12` | `-0.025em` | Hero main proposition |
| **Section Title** | `32–38px` | 700 (Bold) | `1.20` | `-0.02em` | Section headers |
| **Card Title** | `18–20px` | 600 (Semi-bold) | `1.30` | `-0.01em` | Course and project card titles |
| **Body Large** | `17–19px` | 400 (Regular) | `1.55` | `normal` | Hero subheadings, intro paragraphs |
| **Body Regular** | `15–16px` | 400 / 500 | `1.50` | `normal` | General descriptions, card copy |
| **Metadata / UI**| `13–14px` | 500 (Medium) | `1.40` | `0.01em` | Course duration, level, tags |
| **Micro Label** | `11–12px` | 600 (Semi-bold)| `1.30` | `0.04em` | Status badges, category tags |

---

## 5. Spacing, Grid & Container System

### Spacing Scale
All margins, paddings, and gaps must strictly use values from the 8px grid:
`4px` · `8px` · `12px` · `16px` · `24px` · `32px` · `40px` · `48px` · `64px` · `80px` · `96px`

### Container Rules
- **Maximum Width:** `1240px` (`max-w-[1240px] mx-auto`)
- **Desktop Horizontal Padding:** `px-6 lg:px-8` (24–32px)
- **Mobile Horizontal Padding:** `px-4` (16px)
- **Section Vertical Rhythm:**
  - Hero: `pt-16 pb-20 lg:pt-20 lg:pb-24`
  - Standard Sections: `py-16 lg:py-20`
  - Compact Dividers / CTA: `py-12 lg:py-16`

### Grid Breakpoints
- **Course & Project Grids:**
  - Desktop (`lg` ≥ 1024px): 4 columns (`grid-cols-4`) or 3 columns (`grid-cols-3`)
  - Tablet (`md` 768px–1023px): 2 columns (`grid-cols-2`)
  - Mobile (`< 768px`): 1 column (`grid-cols-1`)

---

## 6. Component System Standards

### Button System
- **Primary:** Background `#F05A00`, text `#FFFFFF`, hover `#D94F00`. Height `44px`, radius `8px` (`rounded-lg`).
- **Secondary / Outline:** Background `#FFFFFF`, border `1px solid #E6E6E3`, text `#171717`, hover bg `#FAFAF8`. Height `44px`, radius `8px`.
- **Ghost:** Text `#667085`, hover text `#171717`, hover bg `#FAFAF8`. Height `40px`.
- **No pill buttons:** Never use `rounded-full` for interactive action buttons.

### Card System
- **Background:** `#FFFFFF` on `#FAFAF8` canvas, or `#FAFAF8` on `#FFFFFF` canvas.
- **Border:** `1px solid #E6E6E3` (Hover: border `#D0D0CB`).
- **Border Radius:** `12px` or `14px` (`rounded-xl`).
- **Shadow:** Minimal `shadow-[0_1px_3px_rgba(0,0,0,0.04)]` (Hover: `shadow-[0_4px_12px_rgba(0,0,0,0.06)]`).
- **Hover Motion:** Subtle translation `-2px` on Y axis; border darkens slightly.

### Badge System
- Small pill tags (`rounded-full`, height 24px, text 12px, font-medium).
- Neutral: bg `#F2F2EF`, text `#555555`, border `#E6E6E3`.
- Accent: bg `#FFF2EB`, text `#F05A00`, border `#FED7AA`.

---

## 7. The 7 Homepage Sections

The ASCI homepage strictly consists of **these 7 core sections** — no superfluous marketing pages or fluff:

```
┌────────────────────────────────────────────────────────────────────────┐
│ HEADER: ASCI Logo · Explore · Learning Paths · Career · Search · Login │
├────────────────────────────────────────────────────────────────────────┤
│ 1. HERO + SEARCH + REAL PRODUCT PREVIEW                                │
│    Headline: "Build the skills companies actually need."               │
│    Search: [ Search courses, skills and learning paths... ]            │
│    Product Visual: Real Course Dashboard / Learning Progress Interface │
├────────────────────────────────────────────────────────────────────────┤
│ 2. LEARNING PATHS (5–6 Focused Career Tracks)                          │
│    AI & ML · Software Eng · Data Science · Web · Cloud/DevOps · Cyber  │
├────────────────────────────────────────────────────────────────────────┤
│ 3. FEATURED COURSES (Information-Dense, Quiet Discovery Grid)          │
│    Course Image · Title · Description · Rating · Level · Hours · Price │
├────────────────────────────────────────────────────────────────────────┤
│ 4. LEARN BY BUILDING (Practical Differentiation)                       │
│    [ Projects: Real Apps ] [ Simulators: Interactive ] [ Challenges ]  │
├────────────────────────────────────────────────────────────────────────┤
│ 5. CAREER ECOSYSTEM (Unstop Advantage with Quiet Polish)               │
│    Resume / ATS · Jobs & Internships · Hackathons · Interview Prep     │
├────────────────────────────────────────────────────────────────────────┤
│ 6. TRUST & PROOF (Evidence-based, Zero Fake Stats)                     │
│    Curriculum Standards · Production Projects · Verifiable Credentials │
├────────────────────────────────────────────────────────────────────────┤
│ 7. FINAL CTA                                                           │
│    "Ready to start building?" → [ Explore courses ]                    │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER: Learn · Career · Opportunities · ASCI · Legal · Socials        │
└────────────────────────────────────────────────────────────────────────┘
```

### Detailed Section Specs

#### Section 0: Header
- **Height:** 68–72px.
- **Background:** White `#FFFFFF`, border-bottom `1px solid #EAEAEA`.
- **Navigation Items:**
  - Left: ASCI Logo (Clean typography + geometric symbol).
  - Center/Left: `Explore` · `Learning Paths` · `Opportunities` · `Career`.
  - Search: Clean embedded input `[ Search courses, skills... ]` (260–300px width).
  - Right: `Log in` (ghost) · `Join ASCI` (primary button).
- **Mobile:** ASCI Logo + Search trigger + simple hamburger menu drawer.

#### Section 1: Hero & Search
- **Headline:** *Build the skills companies actually need.*
- **Subheading:** *Learn technical skills through structured courses, practical projects, and career-focused experiences.*
- **Action CTAs:** `Explore courses` (Primary Orange) · `Explore learning paths` (Outline).
- **Search Bar:** High-intent search input with auto-suggestions: `Python` · `AI & ML` · `DSA` · `Web Development` · `Cloud`.
- **Product Visual:** A crisp, authentic product interface preview (e.g., Learning Path progress: AI Engineering 38% completed, Python track, Machine Learning track, Projects 3/8, "Continue learning" button). **Zero 3D robots or floating particles.**

#### Section 2: Learning Paths
- **Section Heading:** *Learn by Career Path*
- **Subheading:** *Follow end-to-end curriculums designed to take you from foundational syntax to production deployment.*
- **6 Clean Track Cards:**
  1. **AI & Machine Learning** (Python → ML Foundations → Deep Learning → LLMs & Agents)
  2. **Software Engineering** (DSA → System Design → Concurrency → Production APIs)
  3. **Data Science & Analytics** (Python → SQL & Warehouses → Statistical Analysis → BI)
  4. **Full-Stack Web Development** (Modern TypeScript → React/Next.js → Database Systems)
  5. **Cloud & DevOps Engineering** (Linux → Docker & Containers → Kubernetes → CI/CD)
  6. **Cybersecurity & Systems** (Network Security → AppSec → Cryptography → Threat Modeling)
- **Card Style:** Title, clear course progression chain, course count & difficulty range, "Explore path →" link.

#### Section 3: Featured Courses (Course Discovery)
- **Section Heading:** *Featured Courses*
- **Subheading:** *Industry-reviewed courses with hands-on labs and project milestones.*
- **Course Grid:** 4-column desktop responsive grid.
- **Card Anatomy:**
  - Crisp thumbnail image (16:9 ratio).
  - Track / Category label (e.g., "AI Engineering").
  - Clear Course Title.
  - Concise 2-line description.
  - Essential metadata row: Star rating (4.8+), Level (Beginner / Intermediate), Duration (8 weeks).
  - Pricing & Action: Real price (`₹499` / Free) and primary `View course` button.

#### Section 4: Learn by Building
- **Section Heading:** *Don't just learn. Build.*
- **Subheading:** *Passive video watching doesn't produce engineers. ASCI reinforces every concept through execution.*
- **3 Modes:**
  1. **Projects:** Build real, deployable applications with code reviews.
  2. **Simulators:** Visualize data structures, algorithms, and networks interactively.
  3. **Challenges:** Test your skills with timed coding environments and test suites.

#### Section 5: Career Ecosystem
- **Section Heading:** *Your learning should lead somewhere.*
- **Subheading:** *Connect your coursework directly to job opportunities, portfolio verification, and technical interviews.*
- **4 Clear Destinations:**
  1. **Resume & ATS Builder:** Benchmark your technical resume against real job requirements.
  2. **Jobs & Internships:** Curated opportunities matched to your verified course projects.
  3. **Hackathons:** Build high-impact projects with peers under realistic timelines.
  4. **Interview Prep:** Socratic mock interviews covering DSA, System Design, and behavioral questions.

#### Section 6: Trust & Credibility
- **Section Heading:** *Built for practical engineering competence.*
- **Rule:** Never invent metrics like "50,000+ Students" or fake corporate partner logos.
- **Pillars of Real Credibility:**
  1. **Production-Grade Curriculum:** Modeled after actual engineering team tech stacks.
  2. **Verifiable Project Artifacts:** Public GitHub repos, live deployments, code quality scores.
  3. **Structured Skill Benchmarking:** Standardized assessments that prove competence.
  4. **Cryptographic Credentials:** Shareable certificates with verifiable project hashes.

#### Section 7: Final CTA
- **Headline:** *Ready to start building?*
- **Copy:** *Learn the skills. Build the projects. Move your career forward.*
- **Action:** `Explore courses` button.

#### Section 8: Footer
- **Layout:** 5 structured columns:
  - **Learn:** Courses, Learning Paths, Simulators, Projects.
  - **Career:** Jobs, Internships, Resume Analyzer, Interview Prep.
  - **Opportunities:** Hackathons, Competitions, Tech Events.
  - **ASCI:** About Us, Editorial Principles, Teach at ASCI, Contact.
  - **Legal:** Privacy Policy, Terms of Service, Honor Code.
- **Bottom Bar:** Copyright, status indicator, social links (GitHub, LinkedIn, Discord, X).

---

## 8. Anti-AI-Slop Writing & Copy Rules

Never generate startup clichés or vague AI adjectives.

### Banned Clichés vs. Approved Product Copy:
| ❌ Never Write | ✅ Write Instead |
| :--- | :--- |
| "Empowering the next generation of revolutionary innovators" | "Build the skills companies actually need." |
| "Unlock your infinite potential with AI-driven transformation" | "Learn technical skills through structured courses and projects." |
| "A cutting-edge paradigm for holistic learning" | "Don't just learn. Build." |
| "Next-gen ecosystem powering limitless possibilities" | "Your learning should lead somewhere." |
| "Revolutionize your coding journey today" | "Ready to start building?" |

---

## 9. Code Architecture

All UI components must be organized cleanly:

```
components/
├── ui/                     # Atoms & base primitives
│   ├── button.tsx          # Standardized button variants
│   ├── input.tsx           # Clean input fields
│   ├── badge.tsx           # Category & status pills
│   ├── card.tsx            # Standard border/surface cards
│   ├── tabs.tsx            # Clean horizontal tabs
│   └── modal.tsx           # Accessible dialogs
│
├── navigation/             # App shell
│   ├── asci-header.tsx     # 68–72px clean navbar with search
│   ├── mobile-nav.tsx      # Clean drawer navigation
│   └── asci-footer.tsx     # 5-column compact footer
│
├── course/                 # Course domain components
│   ├── course-card.tsx     # Quiet, metadata-rich course card
│   ├── course-grid.tsx     # Responsive 4/2/1 grid
│   └── course-metadata.tsx # Ratings, level, duration badges
│
├── learning/               # Learning modality components
│   ├── path-card.tsx       # Step-by-step career path card
│   ├── project-card.tsx    # Hands-on build card
│   └── challenge-card.tsx  # Interactive test card
│
├── career/                 # Opportunity domain components
│   ├── career-card.tsx     # Job/internship opportunity preview
│   └── resume-preview.tsx  # ATS score visualizer
│
└── home/                   # The 7 canonical sections
    ├── asci-home-hero.tsx  # Hero + search + realistic product visual
    ├── learning-paths.tsx  # Section 1: Career paths
    ├── featured-courses.tsx# Section 2: Course discovery
    ├── learn-by-building.tsx# Section 3: Projects & simulators
    ├── career-ecosystem.tsx# Section 4: Jobs, resume, hackathons
    ├── trust-proof.tsx     # Section 5: Grounded credibility
    └── final-cta.tsx       # Section 6: Simple conversion
```

---

## 10. Execution Roadmap

- **Phase 1: Freeze Design System & Guidelines**  
  Establish `ASCI_DESIGN_SYSTEM.md` and lock down tokens, container widths, and copy rules.
- **Phase 2: Foundation & Navigation Shell**  
  Clean 68–72px header with inline search, mobile drawer, and standardized button/input/card primitives.
- **Phase 3: The 7 Core Homepage Sections**  
  Implement the exact wireframe with real course data and realistic product UI preview.
- **Phase 4: Course Discovery & Learning Path Catalog**  
  Connect search and course cards to filterable catalog views.
- **Phase 5: Student Learning Experience**  
  Interactive project sandbox, curriculum player, and career tools.
