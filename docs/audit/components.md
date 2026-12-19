# ASCI Academy — Component Architecture & Duplication Audit

> Generated during **Phase 0 (Read & Record Only)** by tracing transitive imports from every `app/**/page.tsx` and `app/**/layout.tsx` across all **66 component folders** and **48 root component files**.

## 1. Summary

| Metric | Count | Notes |
|---|---:|---|
| Subfolders under `components/` | 66 | Covers modular UI, landing iterations, admin, skeletons, and career widgets |
| Files inside `components/*/` subfolders | 986 | Only **418** (42.4%) are reachable from any `app/` route or layout |
| Completely Orphaned Folders (0 active files) | 15 | `components/adaptive/`, `components/career-intelligence/`, `components/certificates/`, `components/contact/`, `components/discovery/`, `components/doodle/`, `components/editorial/`, `components/glass/`, `components/header/`, `components/illustrations/`, `components/onboarding/`, `components/practice/`, `components/security/`, `components/splash/`, `components/visuals/` |
| Root files directly inside `components/*.tsx` | 48 | **22** imported by routes; **26** completely orphaned |
| Matched Duplicate Component Basenames | 69 | Massive duplication across skeletons, landing sections, cards, primitives, and nav/footers |

## 2. Completely Orphaned Component Folders (15 Folders)

These folders have **zero transitive imports** from any `app/**/page.tsx` or `app/**/layout.tsx`:

- `components/adaptive/` (4 files)
- `components/career-intelligence/` (11 files)
- `components/certificates/` (1 files)
- `components/contact/` (1 files)
- `components/discovery/` (11 files)
- `components/doodle/` (1 files)
- `components/editorial/` (14 files)
- `components/glass/` (10 files)
- `components/header/` (1 files)
- `components/illustrations/` (28 files)
- `components/onboarding/` (1 files)
- `components/practice/` (3 files)
- `components/security/` (1 files)
- `components/splash/` (3 files)
- `components/visuals/` (5 files)

## 3. Mostly-Unused / Legacy Accumulation in Imported Folders

- `components/home/`: Only **1** of **57** files reachable from active routes (56 dormant).
- `components/landing/`: Only **32** of **244** files reachable across multiple historical redesign trees (`phase1/`, `redesign/`, `neo-brutalist/`, `unstop/`, `premium/`, `design-system/`, `foundation/`).
- `components/dashboard/`: Only **3** of **31** files reachable.
- `components/ui/`: Only **37** of **78** files reachable, competing with root `components/ui.tsx` (imported by 62 routes!).
- `components/skeleton/` vs `components/skeletons/`: `components/skeleton/` has 81/84 files re-exported via barrel into `/applications`, duplicating `components/skeletons/` (1/25 active, `/discover`), root `components/CraftSkeletons.tsx` (0 routes), and `components/ui/skeleton.tsx`.

## 4. Major Duplicate Component Families

1. **Navigation Bars:** `components/navigation/UnifiedNavbar.tsx`, `components/tactile-landing/TactileNavbar.tsx`, `components/navbar.tsx`, `components/landing/navbar.tsx`, `components/landing/phase1/navbar.tsx`, `components/landing/redesign/navbar.tsx`, `components/landing/unstop/unstop-navbar.tsx`
2. **Footers:** `components/footer.tsx`, `components/landing/footer.tsx`, `components/landing/neo-brutalist/footer.tsx`, `components/landing/phase1/cta-and-footer.tsx`, `components/landing/redesign/cta-and-footer.tsx`, `components/unstop-landing/UnstopFooter.tsx`, `components/editorial/editorial-footer.tsx`
3. **UI Primitives & Design Systems (5+ competing libraries):** `components/ui/`, root `components/ui.tsx`, `components/design-system/`, `components/foundation/`, `components/tactile/`, `components/landing/design-system/`, `components/landing/foundation/`
4. **Course Cards (5 copies):** `components/cards/course-card.tsx`, `components/design-system/cards/course-card.tsx`, `components/landing/learning-paths/course-card.tsx`, `components/learn/course-card.tsx`, `components/learn/CourseCard.tsx` (casing variant!)
5. **Opportunity Cards (8 copies):** `components/cards/opportunity-card.tsx`, `components/design-system/cards/opportunity-card.tsx`, `components/discover/opportunity-card.tsx`, `components/landing/design-system/cards/opportunity-card.tsx`, `components/landing/unstop/opportunity-card.tsx`, `components/opportunities/opportunity-card.tsx`, `components/OpportunityCard.tsx`, `components/ui/opportunity-card.tsx`
6. **Splash Screens (3 copies, all dormant):** `components/splash-screen.tsx`, `components/splash/AsciSplashScreen.tsx`, `components/splash/asci-splash-screen.tsx`

<details>
<summary>Complete Duplicate Filename Matches (69 shared names)</summary>

| Normalized Filename | Copies in Repository |
|---|---|
| `analyticsskeleton.tsx` | `components/skeleton/analytics/AnalyticsSkeleton.tsx`, `components/skeletons/AnalyticsSkeleton.tsx` |
| `applicationcard.tsx` | `components/cards/application-card.tsx`, `components/design-system/cards/application-card.tsx` |
| `ascisplashscreen.tsx` | `components/splash/asci-splash-screen.tsx`, `components/splash/AsciSplashScreen.tsx` |
| `atsscannerskeleton.tsx` | `components/skeleton/ats/ATSScannerSkeleton.tsx`, `components/skeletons/ATSScannerSkeleton.tsx` |
| `avatar.tsx` | `components/foundation/avatar.tsx`, `components/landing/design-system/avatar.tsx`, `components/ui/avatar.tsx` |
| `axelskeleton.tsx` | `components/skeleton/ai/AxelSkeleton.tsx`, `components/skeletons/AxelSkeleton.tsx` |
| `badge.tsx` | `components/foundation/badge.tsx`, `components/landing/design-system/badge.tsx`, `components/ui/badge.tsx` |
| `button.tsx` | `components/design-system/actions/Button.tsx`, `components/foundation/button.tsx`, `components/landing/design-system/button.tsx`, `components/ui/button.tsx` |
| `card.tsx` | `components/foundation/card.tsx`, `components/landing/design-system/card.tsx`, `components/ui/card.tsx` |
| `certificatecard.tsx` | `components/cards/certificate-card.tsx`, `components/certificate/certificate-card.tsx` |
| `certificateskeleton.tsx` | `components/skeleton/certificates/CertificateSkeleton.tsx`, `components/skeletons/CertificateSkeleton.tsx` |
| `checkbox.tsx` | `components/design-system/inputs/checkbox.tsx`, `components/ui/checkbox.tsx` |
| `communitysection.tsx` | `components/landing/community/community-section.tsx`, `components/landing/community-section.tsx` |
| `coursecard.tsx` | `components/cards/course-card.tsx`, `components/design-system/cards/course-card.tsx`, `components/landing/learning-paths/course-card.tsx`, `components/learn/course-card.tsx`, `components/learn/CourseCard.tsx` |
| `coursecardskeleton.tsx` | `components/skeleton/courses/CourseCardSkeleton.tsx`, `components/skeletons/CourseCardSkeleton.tsx` |
| `coursedetailskeleton.tsx` | `components/skeleton/courses/CourseDetailSkeleton.tsx`, `components/skeletons/CourseDetailSkeleton.tsx` |
| `coursegridskeleton.tsx` | `components/skeleton/courses/CourseGridSkeleton.tsx`, `components/skeletons/CourseGridSkeleton.tsx` |
| `ctaandfooter.tsx` | `components/landing/phase1/cta-and-footer.tsx`, `components/landing/redesign/cta-and-footer.tsx` |
| `curriculumsection.tsx` | `components/landing/curriculum-section.tsx`, `components/learn/curriculum-section.tsx` |
| `dashboardskeleton.tsx` | `components/skeleton/dashboard/DashboardSkeleton.tsx`, `components/skeletons/DashboardSkeleton.tsx` |
| `datatableskeleton.tsx` | `components/skeleton/common/DataTableSkeleton.tsx`, `components/skeletons/DataTableSkeleton.tsx` |
| `dialogskeleton.tsx` | `components/skeleton/common/DialogSkeleton.tsx`, `components/skeletons/DialogSkeleton.tsx` |
| `divider.tsx` | `components/foundation/divider.tsx`, `components/landing/design-system/divider.tsx` |
| `ecosystemhero.tsx` | `components/ecosystem/ecosystem-hero.tsx`, `components/home/ecosystem-hero.tsx` |
| `ecosystemnav.tsx` | `components/ecosystem/ecosystem-nav.tsx`, `components/landing/ecosystem-nav.tsx` |
| `ecosystemsection.tsx` | `components/landing/ecosystem-section.tsx`, `components/landing/neo-brutalist/ecosystem-section.tsx` |
| `filterbar.tsx` | `components/discovery/filter-bar.tsx`, `components/ui/filter-bar.tsx` |
| `finalctasection.tsx` | `components/home/final-cta-section.tsx`, `components/landing/final-cta-section.tsx`, `components/landing/neo-brutalist/final-cta-section.tsx` |
| `footer.tsx` | `components/footer.tsx`, `components/landing/footer.tsx`, `components/landing/neo-brutalist/footer.tsx` |
| `formskeleton.tsx` | `components/skeleton/common/FormSkeleton.tsx`, `components/skeletons/FormSkeleton.tsx` |
| `hackathoncardskeleton.tsx` | `components/skeleton/hackathons/HackathonCardSkeleton.tsx`, `components/skeletons/HackathonCardSkeleton.tsx` |
| `hero.tsx` | `components/hero.tsx`, `components/landing/hero.tsx`, `components/landing/phase1/hero.tsx`, `components/landing/redesign/hero.tsx` |
| `herosection.tsx` | `components/landing/hero/hero-section.tsx`, `components/landing/neo-brutalist/hero-section.tsx` |
| `heroskeleton.tsx` | `components/skeleton/hero/HeroSkeleton.tsx`, `components/skeletons/HeroSkeleton.tsx` |
| `iconbutton.tsx` | `components/design-system/actions/IconButton.tsx`, `components/foundation/icon-button.tsx` |
| `input.tsx` | `components/design-system/inputs/input.tsx`, `components/landing/design-system/input.tsx`, `components/ui/input.tsx` |
| `jobcardskeleton.tsx` | `components/skeleton/jobs/JobCardSkeleton.tsx`, `components/skeletons/JobCardSkeleton.tsx` |
| `landingpage.tsx` | `components/landing/landing-page.tsx`, `components/landing/neo-brutalist/landing-page.tsx` |
| `layout.tsx` | `components/landing/design-system/layout.tsx`, `components/tactile/Layout.tsx` |
| `leaderboardskeleton.tsx` | `components/skeleton/profile/LeaderboardSkeleton.tsx`, `components/skeletons/LeaderboardSkeleton.tsx` |
| `learningpaths.tsx` | `components/landing/phase1/learning-paths.tsx`, `components/landing/redesign/learning-paths.tsx`, `components/learning-paths.tsx` |
| `listskeleton.tsx` | `components/skeleton/common/ListSkeleton.tsx`, `components/skeletons/ListSkeleton.tsx` |
| `navbar.tsx` | `components/landing/navbar.tsx`, `components/landing/phase1/navbar.tsx`, `components/landing/redesign/navbar.tsx`, `components/navbar.tsx` |
| `navbarskeleton.tsx` | `components/skeleton/navigation/NavbarSkeleton.tsx`, `components/skeletons/NavbarSkeleton.tsx` |
| `notificationsskeleton.tsx` | `components/skeleton/common/NotificationsSkeleton.tsx`, `components/skeletons/NotificationsSkeleton.tsx` |
| `opportunitycard.tsx` | `components/cards/opportunity-card.tsx`, `components/design-system/cards/opportunity-card.tsx`, `components/discover/opportunity-card.tsx`, `components/landing/design-system/cards/opportunity-card.tsx`, `components/landing/unstop/opportunity-card.tsx`, `components/opportunities/opportunity-card.tsx`, `components/OpportunityCard.tsx`, `components/ui/opportunity-card.tsx` |
| `opportunitylist.tsx` | `components/discovery/opportunity-list.tsx`, `components/opportunities/opportunity-list.tsx` |
| `primitives.tsx` | `components/landing/foundation/primitives.tsx`, `components/landing/neo-brutalist/primitives.tsx` |
| `profileskeleton.tsx` | `components/skeleton/profile/ProfileSkeleton.tsx`, `components/skeletons/ProfileSkeleton.tsx` |
| `projectcard.tsx` | `components/cards/project-card.tsx`, `components/landing/build-products/project-card.tsx`, `components/landing/design-system/cards/project-card.tsx` |
| `projects.tsx` | `components/landing/phase1/projects.tsx`, `components/landing/redesign/projects.tsx` |
| `projectssection.tsx` | `components/career/projects-section.tsx`, `components/landing/projects-section.tsx` |
| `radiogroup.tsx` | `components/design-system/inputs/radio-group.tsx`, `components/ui/radio-group.tsx` |
| `search.tsx` | `components/landing/design-system/search.tsx`, `components/ui/search.tsx` |
| `searchinput.tsx` | `components/design-system/inputs/search-input.tsx`, `components/ui/search-input.tsx` |
| `searchresultsskeleton.tsx` | `components/skeleton/search/SearchResultsSkeleton.tsx`, `components/skeletons/SearchResultsSkeleton.tsx` |
| `sectionheader.tsx` | `components/discovery/section-header.tsx`, `components/foundation/section-header.tsx` |
| `select.tsx` | `components/design-system/inputs/select.tsx`, `components/ui/select.tsx` |
| `shared.tsx` | `components/landing/phase1/shared.tsx`, `components/landing/redesign/shared.tsx` |
| `sidebarskeleton.tsx` | `components/skeleton/navigation/SidebarSkeleton.tsx`, `components/skeletons/SidebarSkeleton.tsx` |
| `skeleton.tsx` | `components/skeleton/Skeleton.tsx`, `components/skeletons/Skeleton.tsx`, `components/ui/skeleton.tsx` |
| `switch.tsx` | `components/design-system/inputs/switch.tsx`, `components/ui/switch.tsx` |
| `tabs.tsx` | `components/landing/design-system/tabs.tsx`, `components/ui/tabs.tsx` |
| `textarea.tsx` | `components/design-system/inputs/textarea.tsx`, `components/ui/textarea.tsx` |
| `tokens.ts` | `components/design-system/foundations/tokens.ts`, `components/foundation/tokens.ts`, `components/landing/design-system/tokens.ts`, `components/tactile/tokens.ts` |
| `typography.tsx` | `components/design-system/typography.tsx`, `components/landing/design-system/typography.tsx`, `components/tactile/Typography.tsx` |
| `unstophero.tsx` | `components/landing/unstop/unstop-hero.tsx`, `components/unstop-landing/UnstopHero.tsx` |
| `useravatar.tsx` | `components/auth/user-avatar.tsx`, `components/auth/UserAvatar.tsx` |
| `usermenu.tsx` | `components/auth/user-menu.tsx`, `components/auth/UserMenu.tsx` |

</details>

## 5. All Component Subfolders (66 Folders)

| Folder | Total Files | Active Files | Importing Routes Count | Sample Importing Routes |
|---|---:|---:|---:|---|
| `components/academy/` | 16 | 9 | 7 | `/courses/[slug]`, `/dashboard/practice/arena`, `/practice`, `/practice/[slug]`, … |
| `components/achievements/` | 1 | 1 | 1 | `/achievements` |
| `components/adaptive/` | 4 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/admin/` | 9 | 8 | 36 | `/admin`, `/admin/ambassadors`, `/admin/analytics`, `/admin/analytics-product`, … |
| `components/application-assistant/` | 1 | 1 | 2 | `/career/workspace`, `/career/workspace/[opportunityId]` |
| `components/application-tracker/` | 1 | 1 | 1 | `/career/applications` |
| `components/auth/` | 9 | 2 | 264 | `/`, `/about`, `/achievements`, `/admin`, … |
| `components/authorized-assistant/` | 1 | 1 | 2 | `/career/assistant`, `/career/auto-apply` |
| `components/axel/` | 16 | 5 | 264 | `/`, `/about`, `/achievements`, `/admin`, … |
| `components/build/` | 1 | 1 | 2 | `/dashboard/projects`, `/projects` |
| `components/cards/` | 16 | 10 | 11 | `/applications`, `/challenges`, `/competitions/[slug]`, `/courses/[slug]`, … |
| `components/career/` | 22 | 8 | 12 | `/career/goal-engine`, `/career/resume-analyzer`, `/internships`, `/internships/[id]`, … |
| `components/career-intelligence/` | 11 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/certificate/` | 2 | 1 | 1 | `/verify/[id]` |
| `components/certificates/` | 1 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/community/` | 1 | 1 | 1 | `/community` |
| `components/competitions/` | 3 | 2 | 2 | `/competitions`, `/competitions/[slug]` |
| `components/contact/` | 1 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/courses/` | 8 | 2 | 11 | `/admin/courses`, `/programs/c/course`, `/programs/cpp/course`, `/programs/css/course`, … |
| `components/curriculum/` | 6 | 5 | 17 | `/plus/[subjectSlug]`, `/plus/[subjectSlug]/course`, `/plus/home`, `/programs/c/course`, … |
| `components/dashboard/` | 31 | 3 | 2 | `/applications`, `/dashboard` |
| `components/design-system/` | 33 | 27 | 12 | `/applications`, `/auth/forgot`, `/auth/login`, `/auth/signup/employer`, … |
| `components/discover/` | 6 | 6 | 1 | `/discover` |
| `components/discovery/` | 11 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/doodle/` | 1 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/dsa/` | 24 | 21 | 14 | `/dsa`, `/dsa/a2z-sheet`, `/dsa/problem/[slug]`, `/dsa/problems/[problemId]`, … |
| `components/ecosystem/` | 11 | 11 | 1 | `/ecosystem` |
| `components/editorial/` | 14 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/explore/` | 1 | 1 | 1 | `/explore` |
| `components/foundation/` | 12 | 4 | 1 | `/design-system` |
| `components/gamification/` | 5 | 3 | 264 | `/`, `/about`, `/achievements`, `/admin`, … |
| `components/glass/` | 10 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/growth-crm/` | 3 | 2 | 20 | `/admin/ambassadors`, `/admin/analytics-product`, `/admin/campaigns`, `/admin/colleges`, … |
| `components/header/` | 1 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/home/` | 57 | 1 | 12 | `/`, `/career`, `/courses`, `/courses/[slug]`, … |
| `components/icons/` | 28 | 28 | 2 | `/dsa/problem/[slug]`, `/dsa/problems/[problemId]` |
| `components/illustrations/` | 28 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/landing/` | 244 | 32 | 8 | `/axel`, `/certificates`, `/community`, `/competitions`, … |
| `components/learn/` | 18 | 15 | 31 | `/`, `/about`, `/career`, `/code-of-conduct`, … |
| `components/learning/` | 1 | 1 | 2 | `/dashboard/paths/[slug]`, `/paths/[slug]` |
| `components/live-classes/` | 1 | 1 | 2 | `/admin/live-classes`, `/live-classes` |
| `components/marketplace/` | 5 | 5 | 7 | `/career`, `/compete`, `/dashboard/career`, `/dashboard/compete`, … |
| `components/motion/` | 10 | 2 | 144 | `/`, `/about`, `/achievements`, `/applications`, … |
| `components/navigation/` | 6 | 3 | 264 | `/`, `/about`, `/achievements`, `/admin`, … |
| `components/notifications/` | 3 | 3 | 86 | `/`, `/about`, `/achievements`, `/applications`, … |
| `components/onboarding/` | 1 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/opportunities/` | 22 | 22 | 9 | `/applications`, `/courses/[slug]`, `/courses/[slug]/learn`, `/courses/[slug]/learn/[moduleId]/[lessonId]`, … |
| `components/personalization/` | 6 | 6 | 3 | `/career/preferences`, `/opportunities`, `/opportunities/[slug]` |
| `components/popups/` | 1 | 1 | 1 | `/admin/announcements` |
| `components/practice/` | 3 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/profile/` | 3 | 2 | 3 | `/portfolio/[username]`, `/profile`, `/u/[username]` |
| `components/projects/` | 4 | 1 | 1 | `/projects/[slug]` |
| `components/resume-intelligence/` | 15 | 14 | 1 | `/career/resume-analyzer` |
| `components/resume-optimizer/` | 1 | 1 | 2 | `/career/resume-optimizer`, `/resume/optimizer` |
| `components/search/` | 4 | 3 | 2 | `/applications`, `/search` |
| `components/security/` | 1 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/seo/` | 1 | 1 | 264 | `/`, `/about`, `/achievements`, `/admin`, … |
| `components/skeleton/` | 84 | 81 | 1 | `/applications` |
| `components/skeletons/` | 25 | 1 | 1 | `/discover` |
| `components/skills/` | 1 | 1 | 1 | `/skills/[slug]` |
| `components/splash/` | 3 | 0 | 0 | **ORPHANED (0 routes)** |
| `components/tactile/` | 10 | 10 | 22 | `/`, `/about`, `/career`, `/code-of-conduct`, … |
| `components/tactile-landing/` | 7 | 2 | 15 | `/`, `/about`, `/career`, `/code-of-conduct`, … |
| `components/ui/` | 78 | 37 | 38 | `/about`, `/achievements`, `/admin/competitions`, `/admin/internships`, … |
| `components/unstop-landing/` | 17 | 8 | 84 | `/`, `/about`, `/achievements`, `/applications`, … |
| `components/visuals/` | 5 | 0 | 0 | **ORPHANED (0 routes)** |

## 6. Root Component Files (48 Files under `components/`)

| File | Active Route Count | Importing Routes / Status |
|---|---:|---|
| `components/admin-edit-toggle.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/ai-assistant-widget.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/asci-logo.tsx` | 7 | `/applications`, `/checkout`, `/design-system`, `/preview`, … |
| `components/AutoSubmitSelect.tsx` | 1 | `/dashboard/employer/applicants` |
| `components/BarList.tsx` | 2 | `/dashboard/admin/analytics`, `/dashboard/employer/analytics` |
| `components/code-flow.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/CodeBlock.tsx` | 5 | `/courses/[slug]`, `/dashboard/courses/[slug]`, `/dashboard/paths/[slug]`, `/learn/[slug]/[lessonId]`, `/paths/[slug]` |
| `components/CompanyLogoBadge.tsx` | 77 | `/`, `/about`, `/auth/forgot`, `/auth/login`, … |
| `components/CompanyLogos.tsx` | 77 | `/`, `/about`, `/auth/forgot`, `/auth/login`, … |
| `components/CopyLinkButton.tsx` | 1 | `/dashboard/opportunities/[id]` |
| `components/course-video-embed.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/courses.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/CraftIcons.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/CraftSkeletons.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/doodles.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/dsa-visualizer-wrapper.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/dsa-visualizer.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/enroll-modal.tsx` | 2 | `/courses/[slug]`, `/dashboard/courses/[slug]` |
| `components/faq.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/featured-dsa-course.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/featured-master-tracks.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/features.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/footer.tsx` | 57 | `/achievements`, `/applications`, `/career/applications`, `/career/assistant`, … |
| `components/forms.tsx` | 29 | `/dashboard/admin/classes`, `/dashboard/admin/courses`, `/dashboard/admin/instructors`, `/dashboard/admin/listings`, … |
| `components/hero.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/landing-marquee.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/learning-paths.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/lenis-provider.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/Logo.tsx` | 156 | `/`, `/about`, `/achievements`, `/applications`, … |
| `components/Markdown.tsx` | 5 | `/courses/[slug]`, `/dashboard/courses/[slug]`, `/dashboard/paths/[slug]`, `/learn/[slug]/[lessonId]`, `/paths/[slug]` |
| `components/navbar.tsx` | 72 | `/achievements`, `/applications`, `/axel`, `/career/applications`, … |
| `components/OpportunityCard.tsx` | 6 | `/dashboard`, `/dashboard/applications`, `/dashboard/opportunities`, `/dashboard/opportunities/[id]`, … |
| `components/pricing.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/python-concepts.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/r4x-robot.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/route-progress-bar.tsx` | 264 | `/`, `/about`, `/achievements`, `/admin`, … |
| `components/SaveButton.tsx` | 6 | `/dashboard`, `/dashboard/applications`, `/dashboard/opportunities`, `/dashboard/opportunities/[id]`, … |
| `components/scroll-robot-wrapper.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/search-command-dialog.tsx` | 1 | `/applications` |
| `components/splash-screen.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/stats-counter.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/tech-logo.tsx` | 4 | `/programs/git`, `/programs/react`, `/programs/sql`, `/programs/typescript` |
| `components/terminal-hud.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/testimonials.tsx` | 1 | `/results` |
| `components/theme-provider.tsx` | 264 | `/`, `/about`, `/achievements`, `/admin`, … |
| `components/theme-toggle.tsx` | 16 | `/applications`, `/checkout`, `/plus/[subjectSlug]`, `/plus/[subjectSlug]/course`, … |
| `components/trusted-by.tsx` | 0 | **ORPHANED (0 routes)** |
| `components/ui.tsx` | 62 | `/auth/forgot`, `/auth/login`, `/auth/signup/employer`, `/auth/signup/student`, … |
