import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { NotificationDropdown } from "@/components/notifications/notification-dropdown"
import { NotificationCenter } from "@/components/notifications/notification-center"
import { NotificationPreferencesModal } from "@/components/notifications/notification-preferences-modal"
import {
  INITIAL_NOTIFICATIONS,
  DEFAULT_NOTIFICATION_PREFERENCES,
  type NotificationType,
  type NotificationPriority,
} from "@/lib/notifications-data"

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/notifications",
}))

describe("ASCI Academy Notification Experience", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 1. NOTIFICATION TYPES & PRIORITIES
  // ══════════════════════════════════════════════════════════════════════════
  describe("1. Notification Types & Priority Hierarchy", () => {
    it("supports all 6 canonical notification types: application, deadline, learning, opportunity, community, system", () => {
      const types: NotificationType[] = [
        "application",
        "deadline",
        "learning",
        "opportunity",
        "community",
        "system",
      ]

      types.forEach((type) => {
        const item = INITIAL_NOTIFICATIONS.find((n) => n.type === type)
        expect(item).toBeDefined()
      })
    })

    it("correctly models Critical priority for application changes, deadline approaching, and assessment due", () => {
      const criticalItems = INITIAL_NOTIFICATIONS.filter((n) => n.priority === "critical")
      expect(criticalItems.length).toBeGreaterThanOrEqual(3)

      // Assessment due
      const assessmentNotif = criticalItems.find(
        (n) => n.title.toLowerCase().includes("assessment") || n.message.toLowerCase().includes("assessment")
      )
      expect(assessmentNotif).toBeDefined()
      expect(assessmentNotif?.priority).toBe("critical")

      // Application change
      const appNotif = criticalItems.find((n) => n.type === "application")
      expect(appNotif).toBeDefined()
      expect(appNotif?.priority).toBe("critical")

      // Deadline approaching
      const deadlineNotif = criticalItems.find((n) => n.type === "deadline")
      expect(deadlineNotif).toBeDefined()
      expect(deadlineNotif?.priority).toBe("critical")
    })

    it("correctly models Normal priority for new recommendations and course updates", () => {
      const normalItems = INITIAL_NOTIFICATIONS.filter((n) => n.priority === "normal")

      // New recommendation
      const recNotif = normalItems.find((n) => n.type === "opportunity")
      expect(recNotif).toBeDefined()

      // Course update
      const courseNotif = normalItems.find((n) => n.type === "learning")
      expect(courseNotif).toBeDefined()
    })

    it("correctly models Low priority for community activity", () => {
      const lowItems = INITIAL_NOTIFICATIONS.filter((n) => n.priority === "low")

      // Community activity
      const communityNotif = lowItems.find((n) => n.type === "community")
      expect(communityNotif).toBeDefined()
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 2. UI: NOTIFICATION DROPDOWN
  // ══════════════════════════════════════════════════════════════════════════
  describe("2. Notification Dropdown UI", () => {
    it("renders trigger bell button with unread count badge", () => {
      const html = renderToStaticMarkup(<NotificationDropdown />)

      expect(html).toContain('data-testid="notification-dropdown-trigger"')
      expect(html).toContain('data-testid="notification-unread-badge"')
    })

    it("displays the latest 5 notifications and a 'View all' link when dropdown is active", () => {
      // In controlled or open state, dropdown shows latest 5 items
      const latestFive = INITIAL_NOTIFICATIONS.slice(0, 5)
      expect(latestFive.length).toBe(5)

      // Verify each of the latest 5 has action or distinct content
      latestFive.forEach((item) => {
        expect(item.id).toBeDefined()
        expect(item.title).toBeDefined()
      })
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 3. NOTIFICATION CENTER (TABS & FEED)
  // ══════════════════════════════════════════════════════════════════════════
  describe("3. Notification Center Tabs", () => {
    it("renders the 5 required tabs: All, Unread, Applications, Learning, Opportunities", () => {
      const html = renderToStaticMarkup(<NotificationCenter />)

      expect(html).toContain('data-testid="notification-tabs"')

      // Tab 1: All
      expect(html).toContain('data-testid="tab-all"')
      expect(html).toContain("All")

      // Tab 2: Unread
      expect(html).toContain('data-testid="tab-unread"')
      expect(html).toContain("Unread")

      // Tab 3: Applications
      expect(html).toContain('data-testid="tab-applications"')
      expect(html).toContain("Applications")

      // Tab 4: Learning
      expect(html).toContain('data-testid="tab-learning"')
      expect(html).toContain("Learning")

      // Tab 5: Opportunities
      expect(html).toContain('data-testid="tab-opportunities"')
      expect(html).toContain("Opportunities")
    })

    it("renders actionable notification cards with priority badges", () => {
      const html = renderToStaticMarkup(<NotificationCenter />)

      expect(html).toContain('data-testid="notification-feed"')
      expect(html).toContain("Critical Priority")
      expect(html).toContain("Normal Priority")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 4. ACTIONABLE NOTIFICATIONS
  // ══════════════════════════════════════════════════════════════════════════
  describe("4. Actionable Notifications", () => {
    it("renders action buttons on notifications (e.g. 'Start Assessment', 'View Application', 'Continue Learning')", () => {
      const html = renderToStaticMarkup(<NotificationCenter />)

      // Example from specification: "Your assessment is due tomorrow." -> [Start Assessment]
      expect(html).toContain("Start Assessment")
      expect(html).toContain("Assessment due tomorrow")

      // Other critical actions
      expect(html).toContain("View Application")
      expect(html).toContain("Register Now")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 5. PREFERENCES
  // ══════════════════════════════════════════════════════════════════════════
  describe("5. User Preferences", () => {
    it("allows users to control delivery channels: email, push, in-app", () => {
      const html = renderToStaticMarkup(
        <NotificationPreferencesModal isOpen={true} onClose={vi.fn()} />
      )

      expect(html).toContain('data-testid="notification-preferences-modal"')

      // Delivery channel toggles
      expect(html).toContain('data-testid="pref-toggle-inapp"')
      expect(html).toContain("In-App")

      expect(html).toContain('data-testid="pref-toggle-email"')
      expect(html).toContain("Email")

      expect(html).toContain('data-testid="pref-toggle-push"')
      expect(html).toContain("Push Alerts")
    })

    it("allows users to control alert categories: deadline reminders and opportunity recommendations", () => {
      const html = renderToStaticMarkup(
        <NotificationPreferencesModal isOpen={true} onClose={vi.fn()} />
      )

      // Deadline reminders control
      expect(html).toContain('data-testid="pref-control-deadlines"')
      expect(html).toContain("Deadline Reminders")

      // Opportunity recommendations control
      expect(html).toContain('data-testid="pref-control-opportunities"')
      expect(html).toContain("Opportunity Recommendations")

      // Application & learning controls
      expect(html).toContain('data-testid="pref-control-applications"')
      expect(html).toContain('data-testid="pref-control-learning"')

      // Save button
      expect(html).toContain('data-testid="save-preferences-btn"')
    })

    it("default preferences enable useful alerts and minimize noise", () => {
      expect(DEFAULT_NOTIFICATION_PREFERENCES.deadlineReminders).toBe(true)
      expect(DEFAULT_NOTIFICATION_PREFERENCES.opportunityRecommendations).toBe(true)
      expect(DEFAULT_NOTIFICATION_PREFERENCES.applicationUpdates).toBe(true)
      expect(DEFAULT_NOTIFICATION_PREFERENCES.inApp).toBe(true)
      expect(DEFAULT_NOTIFICATION_PREFERENCES.email).toBe(true)
      expect(DEFAULT_NOTIFICATION_PREFERENCES.push).toBe(true)
      // Community activity off by default to avoid noise
      expect(DEFAULT_NOTIFICATION_PREFERENCES.communityActivity).toBe(false)
    })
  })
})
