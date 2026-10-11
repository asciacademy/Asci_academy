/**
 * Phase 0 — Design System, Alignment & Visual Refinement
 *
 * Barrel export for all Phase 0/1 components.
 */

// Design system
export * from "./design-tokens"
export * from "./tech-logos"

// Shared primitives
export {
  P1Container,
  P1Section,
  P1SectionHeader,
  P1Button,
  P1Badge,
  P1Card,
  P1Rating,
  P1CategoryChip,
  P1Avatar,
  P1Progress,
  P1Reveal,
  P1Divider,
} from "./shared"

// Page sections
export { P1Navbar } from "./navbar"
export { P1Hero } from "./hero"
export { P1SearchSection, P1TrustStrip, P1Categories } from "./search-trust-categories"
export { P1CourseDiscovery, CourseCard, type CourseItem, COURSES_CATALOG } from "./course-discovery"
export { P1LearningPaths } from "./learning-paths"
export { P1Projects } from "./projects"
export { P1Community, P1Instructors, P1Testimonials } from "./community-instructors-testimonials"
export { P1CareerCTA, P1Footer } from "./cta-and-footer"

// Full page
export { Phase1LandingPage } from "./phase1-landing"
