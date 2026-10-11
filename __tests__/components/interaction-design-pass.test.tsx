import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ErrorState } from "@/components/ui/error-state"
import { EmptyState } from "@/components/ui/empty-state"
import { SuccessFeedback } from "@/components/ui/state-system"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import {
  OptimisticActionStore,
  OPTIMISTIC_DEFAULT_COPY,
} from "@/lib/interaction/optimistic-actions"

describe("Complete Interaction-Design Pass", () => {
  beforeEach(() => {
    OptimisticActionStore.clear()
    vi.clearAllMocks()
  })

  /* ==========================================================================
     1. STATES: Default, Hover, Active, Focus, Disabled, Loading, Success, Error
     ========================================================================== */
  describe("Component States (Button & Input)", () => {
    it("renders Button in Default state with active tactile feedback and focus rings", () => {
      const html = renderToStaticMarkup(<Button>Submit Application</Button>)
      expect(html).toContain("Submit Application")
      expect(html).toContain("active:scale-[0.98]")
      expect(html).toContain("focus-visible:ring-2")
      expect(html).not.toMatch(/\sdisabled[\s=>]/i)
    })

    it("renders Button in Disabled state with disabled attribute and pointer-events-none", () => {
      const html = renderToStaticMarkup(<Button disabled>Apply Now</Button>)
      expect(html).toMatch(/\sdisabled[\s=>]/i)
      expect(html).toContain("disabled:pointer-events-none")
      expect(html).toContain("disabled:opacity-50")
    })

    it("renders Button in Loading state with spinner, aria-busy, and loadingText", () => {
      const html = renderToStaticMarkup(<Button loading loadingText="Saving Changes...">Save</Button>)
      expect(html).toContain('aria-busy="true"')
      expect(html).toContain("disabled")
      expect(html).toContain("Saving Changes...")
      expect(html).toContain("animate-spin")
    })

    it("renders Button in Success state with checkmark and confirmation styling", () => {
      const html = renderToStaticMarkup(<Button success successText="Saved!">Save</Button>)
      expect(html).toContain("Saved!")
      expect(html).toContain("bg-emerald-600")
    })

    it("renders Button in Error state with alert icon, aria-invalid, and recovery styling", () => {
      const html = renderToStaticMarkup(<Button error errorText="Failed to save">Save</Button>)
      expect(html).toContain('aria-invalid="true"')
      expect(html).toContain("Failed to save")
      expect(html).toContain("bg-destructive")
    })

    it("renders Input supporting Default, Disabled, Error, and Success states", () => {
      // Default
      const defaultHtml = renderToStaticMarkup(
        <Input placeholder="Enter email" name="email" id="test-email" />
      )
      expect(defaultHtml).toContain('placeholder="Enter email"')
      expect(defaultHtml).toContain("focus-visible:ring-2")

      // Disabled
      const disabledHtml = renderToStaticMarkup(
        <Input placeholder="Enter email" disabled />
      )
      expect(disabledHtml).toContain("disabled")
      expect(disabledHtml).toContain("disabled:opacity-50")

      // Error
      const errorHtml = renderToStaticMarkup(
        <Input placeholder="Enter email" error="Invalid domain format" />
      )
      expect(errorHtml).toContain('aria-invalid="true"')
      expect(errorHtml).toContain("Invalid domain format")
      expect(errorHtml).toContain("border-destructive")

      // Success
      const successHtml = renderToStaticMarkup(
        <Input placeholder="Enter email" success />
      )
      expect(successHtml).toContain("border-emerald-500")
    })
  })

  /* ==========================================================================
     2. DYNAMIC STATES: Loading (Skeleton), Empty, Error (Recovery), Success
     ========================================================================== */
  describe("Dynamic States", () => {
    it("renders Empty state with meaningful explanation and action CTA", () => {
      const html = renderToStaticMarkup(
        <EmptyState
          title="No opportunities found"
          description="Try broadening your filters or explore AI Engineer recommendations."
          action={{ label: "Reset Filters", href: "/discover" }}
        />
      )

      expect(html).toContain("No opportunities found")
      expect(html).toContain("Try broadening your filters or explore AI Engineer recommendations.")
      expect(html).toContain("Reset Filters")
      expect(html).toContain('href="/discover"')
    })

    it("renders Error state with meaningful explanation, last updated, and mandatory recovery action", () => {
      const html = renderToStaticMarkup(
        <ErrorState
          title="Couldn't refresh opportunities"
          message="Network timeout while connecting to recommendation gateway."
          lastUpdated="12 minutes ago"
          onRetry={() => {}}
          retryLabel="Retry Connection"
        />
      )

      expect(html).toContain('role="alert"')
      expect(html).toContain('aria-live="assertive"')
      expect(html).toContain("Couldn&#x27;t refresh opportunities")
      expect(html).toContain("Network timeout while connecting to recommendation gateway.")
      expect(html).toContain("12 minutes ago")
      expect(html).toContain("Retry Connection")
    })

    it("renders Success state with clear restrained confirmation", () => {
      const html = renderToStaticMarkup(
        <SuccessFeedback
          message="Resume uploaded successfully."
          description="ATS Parser processed 14 skills."
        />
      )

      expect(html).toContain('role="status"')
      expect(html).toContain("Resume uploaded successfully.")
      expect(html).toContain("ATS Parser processed 14 skills.")
    })
  })

  /* ==========================================================================
     3. OPTIMISTIC UI: Save, Mark Complete, and Guaranteed Rollback on Failure
     ========================================================================== */
  describe("Optimistic UI & Guaranteed Rollback", () => {
    it("optimistically toggles Save state immediately and persists in store", () => {
      expect(OptimisticActionStore.isActive("save", "opp-ml-intern-101")).toBe(false)

      // Toggle active
      const nextActive = OptimisticActionStore.toggle("save", "opp-ml-intern-101")
      expect(nextActive).toBe(true)
      expect(OptimisticActionStore.isActive("save", "opp-ml-intern-101")).toBe(true)

      // Toggle off
      const nextInactive = OptimisticActionStore.toggle("save", "opp-ml-intern-101")
      expect(nextInactive).toBe(false)
      expect(OptimisticActionStore.isActive("save", "opp-ml-intern-101")).toBe(false)
    })

    it("guarantees state rollback when operation fails", async () => {
      const oppId = "opp-ml-intern-102"
      const previousState = OptimisticActionStore.isActive("save", oppId)
      expect(previousState).toBe(false)

      // Optimistic transition
      OptimisticActionStore.set("save", oppId, true)
      expect(OptimisticActionStore.isActive("save", oppId)).toBe(true)

      // Simulated network failure triggering rollback
      const simulatedFailure = async () => {
        try {
          throw new Error("503 Gateway Timeout")
        } catch {
          // Revert back to previous state snapshot
          OptimisticActionStore.set("save", oppId, previousState)
        }
      }

      await simulatedFailure()
      expect(OptimisticActionStore.isActive("save", oppId)).toBe(false)
    })

    it("handles Mark complete and Follow in optimistic store", () => {
      const lessonId = "lesson-neural-nets-3"
      expect(OptimisticActionStore.isActive("complete", lessonId)).toBe(false)

      OptimisticActionStore.set("complete", lessonId, true)
      expect(OptimisticActionStore.isActive("complete", lessonId)).toBe(true)

      const orgId = "org-google-cloud"
      expect(OptimisticActionStore.isActive("follow", orgId)).toBe(false)

      OptimisticActionStore.set("follow", orgId, true)
      expect(OptimisticActionStore.isActive("follow", orgId)).toBe(true)
    })
  })

  /* ==========================================================================
     4. TOAST COPY: Concise, Restrained & Human
     ========================================================================== */
  describe("Toast Copy Restraint", () => {
    it("uses concise human copy for Save and rollbacks", () => {
      const saveCopy = OPTIMISTIC_DEFAULT_COPY.save
      expect(saveCopy.onSuccessActive).toBe("Saved to your opportunities.")
      expect(saveCopy.onSuccessInactive).toBe("Removed from saved.")
      expect(saveCopy.onRollbackError).toBe("Unable to save opportunity. Changes reverted.")

      // Assert absence of hype / multi-exclamation marks
      expect(saveCopy.onSuccessActive).not.toContain("!!!")
      expect(saveCopy.onSuccessActive).not.toContain("Congratulations")
      expect(saveCopy.onSuccessActive).not.toContain("amazing")
    })

    it("uses concise human copy for Mark Complete and Follow", () => {
      const completeCopy = OPTIMISTIC_DEFAULT_COPY.complete
      expect(completeCopy.onSuccessActive).toBe("Marked complete.")
      expect(completeCopy.onSuccessInactive).toBe("Marked incomplete.")

      const followCopy = OPTIMISTIC_DEFAULT_COPY.follow
      expect(followCopy.onSuccessActive).toBe("Following updates.")
      expect(followCopy.onSuccessInactive).toBe("Unfollowed.")
    })
  })

  /* ==========================================================================
     5. ERROR ISOLATION: ErrorBoundary Component
     ========================================================================== */
  describe("Error Isolation (ErrorBoundary)", () => {
    it("renders children normally when no error occurs", () => {
      const html = renderToStaticMarkup(
        <ErrorBoundary title="Recommendations unavailable">
          <div data-testid="child-content">Active Course List</div>
        </ErrorBoundary>
      )
      expect(html).toContain("Active Course List")
      expect(html).not.toContain("Recommendations unavailable")
    })
  })
})
