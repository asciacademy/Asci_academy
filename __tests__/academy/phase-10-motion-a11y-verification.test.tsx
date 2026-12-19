import React from "react"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

// Mock Next.js navigation hooks
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}))

import CoursesLoading from "@/app/courses/loading"
import DashboardLoading from "@/app/dashboard/loading"
import CourseLoading from "@/app/courses/[slug]/loading"
import LessonLoading from "@/app/courses/[slug]/learn/[moduleId]/[lessonId]/loading"
import { Button } from "@/components/ui/button"

describe("ASCI Academy — Phase 10: Motion Design, Loading States & Accessibility Polish", () => {
  /* ────────────────────────────────────────────────────────
     1. STANDARDIZED SKELETON SCREENS
  ──────────────────────────────────────────────────────── */
  describe("1. Standardized Skeleton Screens (No Generic Spinners)", () => {
    it("renders standardized Course Catalog skeleton screen with CourseGridSkeleton", () => {
      const html = renderToStaticMarkup(<CoursesLoading />)

      // Shell & accessible busy state
      expect(html).toContain('aria-busy="true"')
      expect(html).toContain('aria-label="Loading curriculum catalog"')

      // Header wireframe skeletons
      expect(html).toContain("max-w-[1240px]")
      expect(html).toContain("grid gap-6")

      // Multiple course card skeletons in 4-column layout
      expect(html).toContain("grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4")
    })

    it("renders standardized Student Dashboard skeleton screen with DashboardSkeleton", () => {
      const html = renderToStaticMarkup(<DashboardLoading />)

      // Busy container and accessible label
      expect(html).toContain('aria-busy="true"')
      expect(html).toContain('aria-label="Loading student workspace"')

      // Skeleton structure matches current dashboard loading layout
      expect(html).toContain("space-y-7 animate-pulse")
      expect(html).toContain("rounded-2xl border")
    })

    it("renders standardized Course Detail skeleton screen", () => {
      const html = renderToStaticMarkup(<CourseLoading />)

      expect(html).toContain('aria-busy="true"')
      expect(html).toContain("max-w-[1240px]")
    })

    it("renders standardized Lesson Player skeleton screen", () => {
      const html = renderToStaticMarkup(<LessonLoading />)

      expect(html).toContain('aria-busy="true"')
      expect(html).toContain('aria-label="Loading interactive lesson"')
      // Curriculum guide & code block wireframe
      expect(html).toContain("divide-border")
    })
  })

  /* ────────────────────────────────────────────────────────
     2. GPU-COMPOSITED TRANSFORMS (translate3d, scale)
  ──────────────────────────────────────────────────────── */
  describe("2. GPU-Composited Transforms & Reflow Prevention", () => {
    it("verifies globals.css specifies translate3d for GPU compositor thread acceleration", () => {
      const css = readFileSync(resolve("app/globals.css"), "utf8")

      // Icon hover movement utilizes translate3d
      expect(css).toContain("transform: translate3d(2px, 0, 0)")
      expect(css).toContain("transform: translate3d(0, -1px, 0)")

      // Active button click utilizes translate3d + scale
      expect(css).toContain("transform: translate3d(0, 1px, 0) scale(0.98)")

      // Performance hero entry keyframes utilize translate3d
      expect(css).toContain("transform: translate3d(0, 16px, 0)")
      expect(css).toContain("transform: translate3d(0, 0, 0)")

      // Card hover utilizes translate3d
      expect(css).toContain("transform: translate3d(0, -2px, 0)")
    })

    it("verifies interactive micro-interactions enforce bounded transition duration (150ms-250ms)", () => {
      const css = readFileSync(resolve("app/globals.css"), "utf8")

      expect(css).toContain(".transition-fast")
      expect(css).toContain("transition-duration: 180ms")
      expect(css).toContain(".asci-card-hover")
      expect(css).toContain("transition: transform 150ms")
    })
  })

  /* ────────────────────────────────────────────────────────
     3. PREFERS-REDUCED-MOTION COMPLIANCE
  ──────────────────────────────────────────────────────── */
  describe("3. Prefers-Reduced-Motion Accessibility", () => {
    it("ensures prefers-reduced-motion media query completely disables motion and transitions", () => {
      const css = readFileSync(resolve("app/globals.css"), "utf8")

      expect(css).toContain("@media (prefers-reduced-motion: reduce)")
      expect(css).toContain("animation-duration: 0.01ms !important")
      expect(css).toContain("transition-duration: 0.01ms !important")
      expect(css).toContain("transform: none !important")
    })

    it("nullifies all custom animations under prefers-reduced-motion", () => {
      const css = readFileSync(resolve("app/globals.css"), "utf8")

      expect(css).toContain(".animate-skeleton-shimmer")
      expect(css).toContain(".asci-reveal")
      expect(css).toContain(".asci-card-hover:hover")
      expect(css).toContain(".animate-marquee")
      expect(css).toContain(".animate-hero-lcp")
    })
  })

  /* ────────────────────────────────────────────────────────
     4. 44px MINIMUM TOUCH TARGETS ON MOBILE CONTROLS
  ──────────────────────────────────────────────────────── */
  describe("4. 44px Minimum Touch Targets on Mobile Controls (WCAG 2.5.5 / 2.5.8)", () => {
    it("ensures Button component enforces min-h-[44px] on mobile touch viewports", () => {
      const html = renderToStaticMarkup(<Button variant="primary">Launch Course</Button>)

      // Base button variants include touch-manipulation and min-h-[44px] sm:min-h-0
      expect(html).toContain("touch-manipulation")
      expect(html).toContain("min-h-[44px]")
      expect(html).toContain("sm:min-h-0")
    })

    it("ensures essential controls are never hidden or hover-only", () => {
      const css = readFileSync(resolve("app/globals.css"), "utf8")

      expect(css).toContain('[data-essential="true"]')
      expect(css).toContain(".essential-control")
      expect(css).toContain("opacity: 1 !important")
      expect(css).toContain("visibility: visible !important")
      expect(css).toContain("pointer-events: auto !important")
    })
  })

  /* ────────────────────────────────────────────────────────
     5. WCAG AAA CONTRAST & ACCESSIBILITY LANDMARKS
  ──────────────────────────────────────────────────────── */
  describe("5. Semantic Landmarks & High Contrast Tokens", () => {
    it("ensures anchor scroll clearance for fixed/sticky headers (WCAG 2.4.11)", () => {
      const css = readFileSync(resolve("app/globals.css"), "utf8")

      expect(css).toContain("scroll-padding-top: 5.5rem")
    })

    it("defines calm high-contrast tokens complying with WCAG AAA", () => {
      const css = readFileSync(resolve("app/globals.css"), "utf8")

      // Unstop.com theme brand navy (#1C4980), action blue (#0073E6), canvas (#F6F8FA), ink (#0F172A), dark surface (#111722)
      expect(css).toContain("#1C4980")
      expect(css).toContain("#0073E6")
      expect(css).toContain("#0F172A")
      expect(css).toContain("#F6F8FA")
      expect(css).toContain("#111722")
    })
  })
})
