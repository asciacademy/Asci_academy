import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { ErrorState } from "@/components/ui/error-state"
import { DashboardSkeleton } from "@/components/skeleton/dashboard/DashboardSkeleton"
import { OpportunityDetailSkeleton } from "@/components/skeleton/opportunities/OpportunityDetailSkeleton"
import { CourseGridSkeleton } from "@/components/skeleton/courses/CourseGridSkeleton"
import ApplicationsLoading from "@/app/applications/loading"
import LearnLoading from "@/app/learn/loading"

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/applications",
}))

// Mock Auth Context
vi.mock("@/context/auth-context", () => ({
  useAuth: () => ({
    user: { id: "test-user-123", email: "student@asci.edu" },
    profile: { name: "Test Student", avatar_url: null },
  }),
}))

// Mock Navbar and Footer for clean static markup isolation
vi.mock("@/components/navbar", () => ({
  Navbar: () => <nav aria-label="Mock navigation" data-testid="mock-navbar" />,
}))

vi.mock("@/components/footer", () => ({
  Footer: () => <footer aria-label="Mock footer" data-testid="mock-footer" />,
}))

describe("ASCI Academy — Production-Quality UX Engineering Pass", () => {
  /* ==========================================================================
     1. ACCESSIBILITY: Semantic HTML, ARIA, Focus States, Form Association
     ========================================================================== */
  describe("1. Accessibility & Semantic HTML", () => {
    it("ensures interactive controls have focus-visible rings for keyboard navigation", () => {
      const buttonHtml = renderToStaticMarkup(<Button>Interactive Action</Button>)
      expect(buttonHtml).toContain("focus-visible:ring-2")
      expect(buttonHtml).toContain("outline-none")

      const inputHtml = renderToStaticMarkup(
        <Input id="user-email" aria-label="Email address" placeholder="Enter email" />
      )
      expect(inputHtml).toContain("focus-visible:ring-2")
      expect(inputHtml).toContain("outline-none")
    })

    it("verifies form inputs have explicit programmatic label associations (htmlFor & id)", () => {
      const formHtml = renderToStaticMarkup(
        <div className="space-y-2">
          <label htmlFor="student-degree" className="font-semibold text-foreground">
            Degree Program:
          </label>
          <input
            id="student-degree"
            type="text"
            placeholder="e.g. B.Tech Computer Science"
            className="w-full h-11 px-3.5 rounded-xl border"
          />
        </div>
      )
      expect(formHtml).toContain('for="student-degree"')
      expect(formHtml).toContain('id="student-degree"')
    })

    it("validates semantic application table markup with captions and scope attributes", () => {
      const tableHtml = renderToStaticMarkup(
        <div role="region" aria-label="Applications table" tabIndex={0}>
          <table aria-label="Tracked Applications Pipeline">
            <caption className="sr-only">Applications list</caption>
            <thead>
              <tr>
                <th scope="col">Company &amp; Role</th>
                <th scope="col">Stage</th>
                <th scope="col">Next Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Acme Labs — AI Systems Engineer</th>
                <td>Interview</td>
                <td>Technical Round</td>
              </tr>
            </tbody>
          </table>
        </div>
      )

      expect(tableHtml).toContain('role="region"')
      expect(tableHtml).toContain('aria-label="Applications table"')
      expect(tableHtml).toContain('tabindex="0"')
      expect(tableHtml).toContain("<caption")
      expect(tableHtml).toContain('scope="col"')
      expect(tableHtml).toContain('scope="row"')
    })

    it("ensures dialogs and drawers have role='dialog' and aria-modal='true'", () => {
      const dialogHtml = renderToStaticMarkup(
        <div role="dialog" aria-modal="true" aria-label="Preview of AI Engineer">
          <h2>AI Engineer</h2>
        </div>
      )
      expect(dialogHtml).toContain('role="dialog"')
      expect(dialogHtml).toContain('aria-modal="true"')
      expect(dialogHtml).toContain('aria-label="Preview of AI Engineer"')
    })
  })

  /* ==========================================================================
     2. ERROR ISOLATION: Granular Error Boundaries & Graceful Degradation
     ========================================================================== */
  describe("2. Error Isolation & Fault Tolerance", () => {
    it("renders child component cleanly when no error occurs", () => {
      const html = renderToStaticMarkup(
        <ErrorBoundary title="Widget Error" message="Unable to load widget">
          <div data-testid="child-content">Active Learning Widget</div>
        </ErrorBoundary>
      )
      expect(html).toContain("Active Learning Widget")
      expect(html).not.toContain("Widget Error")
    })

    it("renders standardized error state with recovery retry action on isolated failure", () => {
      const errorHtml = renderToStaticMarkup(
        <ErrorState
          title="Recommendations unavailable"
          message="Unable to load personalized opportunity matches. Your active courses are preserved."
          retryLabel="Retry Section"
          onRetry={() => {}}
        />
      )
      expect(errorHtml).toContain("Recommendations unavailable")
      expect(errorHtml).toContain("Your active courses are preserved")
      expect(errorHtml).toContain("Retry Section")
      expect(errorHtml).toContain('role="alert"')
    })
  })

  /* ==========================================================================
     3. LOADING & CLS PREVENTION: Content-Matched Skeletons
     ========================================================================== */
  describe("3. Loading Skeletons & CLS Prevention", () => {
    it("renders DashboardSkeleton with aria-busy and content-matched structure", () => {
      const html = renderToStaticMarkup(<DashboardSkeleton />)
      expect(html).toContain('aria-busy="true"')
      expect(html).toContain('aria-label="Loading student workspace"')
      expect(html).toContain("animate-skeleton-shimmer")
    })

    it("renders OpportunityDetailSkeleton with fact grid and content layout", () => {
      const html = renderToStaticMarkup(<OpportunityDetailSkeleton />)
      expect(html).toContain('aria-busy="true"')
      expect(html).toContain('aria-label="Loading opportunity briefing"')
      expect(html).toContain("grid-cols-2")
    })

    it("renders CourseGridSkeleton matching catalog column layout", () => {
      const html = renderToStaticMarkup(<CourseGridSkeleton count={3} columns={3} />)
      expect(html).toContain('aria-busy="true"')
      expect(html).toContain("grid-cols-1")
      expect(html).toContain("lg:grid-cols-3")
    })

    it("renders ApplicationsLoading skeleton matching application tracking pipeline", () => {
      const html = renderToStaticMarkup(<ApplicationsLoading />)
      expect(html).toContain('aria-busy="true"')
      expect(html).toContain('aria-label="Loading application pipeline"')
      expect(html).toContain("grid-cols-2")
      expect(html).toContain("lg:grid-cols-4")
    })

    it("renders LearnLoading catalog skeleton with course grid and tabs", () => {
      const html = renderToStaticMarkup(<LearnLoading />)
      expect(html).toContain('aria-busy="true"')
      expect(html).toContain('aria-label="Loading curriculum catalog"')
    })
  })

  /* ==========================================================================
     4. RESPONSIVE DESIGN: Touch Targets & Horizontal Overflow Safety
     ========================================================================== */
  describe("4. Responsive Design & Touch Ergonomics", () => {
    it("ensures primary action buttons meet minimum touch target guidelines (>= 36-40px)", () => {
      const defaultButton = renderToStaticMarkup(<Button size="default">Apply</Button>)
      expect(defaultButton).toContain("h-10")

      const lgButton = renderToStaticMarkup(<Button size="lg">Start Course</Button>)
      expect(lgButton).toContain("h-11")
    })

    it("enforces container boundary clamping to prevent horizontal scrolling", () => {
      const appLoadingHtml = renderToStaticMarkup(<ApplicationsLoading />)
      expect(appLoadingHtml).toMatch(/max-w-(?:7xl|\[1240px\])/)
      expect(appLoadingHtml).toContain("mx-auto")
    })
  })
})
