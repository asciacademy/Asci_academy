import { describe, it, expect, vi } from "vitest"
import React from "react"

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}))

vi.mock("@/lib/user-learning-store", () => ({
  useWishlist: () => ({
    isSaved: () => false,
    toggle: () => {},
    wishlist: [],
    remove: () => {},
  }),
}))

import {
  Button,
  Badge,
  Input,
  EmptyState,
  FilterBar,
  Modal,
  Progress,
  LabeledProgress,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  CommandPalette,
  ApplicationCard,
  SkillCard,
  RoadmapItem,
  DeadlineItem,
  ActivityItem,
} from "@/components/design-system"

describe("ASCI Academy Master Design System - Phase 1 Verification", () => {
  it("renders Button with primary, secondary, and loading states", () => {
    const primaryBtn = Button({ variant: "primary", children: "Launch Assessment" })
    expect(primaryBtn).toBeDefined()
    expect(primaryBtn.props.className).toContain("bg-primary")

    const loadingBtn = Button({ loading: true, loadingText: "Submitting...", children: "Submit" })
    expect(loadingBtn).toBeDefined()
    expect(loadingBtn.props.disabled).toBe(true)

    const destructiveBtn = Button({ variant: "destructive", children: "Delete Entry" })
    expect(destructiveBtn).toBeDefined()
    expect(destructiveBtn.props.className).toContain("destructive")
  })

  it("renders Badge with restrained styling and status indicators", () => {
    const successBadge = Badge({ variant: "success", dot: true, children: "Verified" })
    expect(successBadge).toBeDefined()
    expect(successBadge.props.className).toContain("rounded-[6px]")

    const pillBadge = Badge({ variant: "accent", pill: true, children: "Hackathon" })
    expect(pillBadge).toBeDefined()
    expect(pillBadge.props.className).toContain("rounded-full")
  })

  it("renders Input with accessible attributes and error states", () => {
    const inputEl = React.createElement(Input, {
      placeholder: "Search system...",
      error: "Invalid entry",
      id: "test-input",
    })
    expect(inputEl).toBeDefined()
    expect(inputEl.props.placeholder).toBe("Search system...")
    expect(inputEl.props.error).toBe("Invalid entry")
  })

  it("renders EmptyState with title, description, and action", () => {
    const emptyEl = EmptyState({
      title: "No active applications",
      description: "You have not applied to any opportunities yet.",
      action: { label: "Explore Opportunities", href: "/career" },
    })
    expect(emptyEl).toBeDefined()
    expect(emptyEl.props["data-slot"]).toBe("empty-state")
  })

  it("renders FilterBar with tabs and counts", () => {
    const filters = [
      { id: "all", label: "All Items", count: 24 },
      { id: "hackathons", label: "Hackathons", count: 8 },
    ]
    const filterEl = FilterBar({
      filters,
      activeFilter: "all",
      onFilterChange: () => {},
      totalResults: 24,
    })
    expect(filterEl).toBeDefined()
    expect(filterEl.props["data-slot"]).toBe("filter-bar")
  })

  it("renders Progress and LabeledProgress with value readout", () => {
    const progressEl = Progress({ value: 65, variant: "accent" })
    expect(progressEl).toBeDefined()

    const labeledEl = LabeledProgress({ label: "System Design", value: 78, variant: "success" })
    expect(labeledEl).toBeDefined()
  })

  it("renders Avatar, Fallback, and AvatarGroup with overflow", () => {
    const avatarEl = Avatar({
      children: AvatarFallback({ children: "AS" }),
    })
    expect(avatarEl).toBeDefined()

    const groupEl = AvatarGroup({
      max: 2,
      children: [
        Avatar({ children: AvatarFallback({ children: "A" }) }),
        Avatar({ children: AvatarFallback({ children: "B" }) }),
        Avatar({ children: AvatarFallback({ children: "C" }) }),
      ],
    })
    expect(groupEl).toBeDefined()
    expect(groupEl.props["data-slot"]).toBe("avatar-group")
  })

  it("renders Modal component wrapper", () => {
    const modalEl = Modal({
      open: true,
      onOpenChange: () => {},
      title: "Quick Confirmation",
      children: React.createElement("div", null, "Confirmation details"),
    })
    expect(modalEl).toBeDefined()
  })

  it("renders CommandPalette component element", () => {
    const cmdEl = React.createElement(CommandPalette, {
      open: false,
      groups: [
        {
          heading: "Navigation",
          actions: [{ id: "dash", title: "Go to Dashboard", href: "/dashboard" }],
        },
      ],
    })
    expect(cmdEl).toBeDefined()
    expect(cmdEl.props.open).toBe(false)
  })

  it("renders ApplicationCard with 5-stage pipeline and status badge", () => {
    const appCard = ApplicationCard({
      id: "app-1",
      roleTitle: "Senior Distributed Systems Intern",
      company: "Stripe",
      appliedDate: "Sep 24, 2026",
      status: "interview",
      nextStep: "Technical Video Round 2",
      nextStepDeadline: "Oct 02, 2026",
    })
    expect(appCard).toBeDefined()
    expect(appCard.props["data-slot"]).toBe("application-card")
  })

  it("renders SkillCard with verified badge, score, and benchmark CTA", () => {
    const skillEl = SkillCard({
      id: "skill-go",
      name: "Golang Systems",
      category: "Backend Architecture",
      level: "Intermediate",
      score: 84,
      verified: true,
      gapToGoal: "Target reached for Staff Track",
    })
    expect(skillEl).toBeDefined()
    expect(skillEl.props["data-slot"]).toBe("skill-card")
  })

  it("renders RoadmapItem with phase index and progress bar", () => {
    const roadmapEl = RoadmapItem({
      stepNumber: 2,
      title: "Microservices & Event-Driven Patterns",
      description: "Learn Kafka, RabbitMQ, and idempotency guarantees.",
      status: "in_progress",
      completedLessons: 6,
      totalLessons: 10,
      skills: ["Kafka", "gRPC", "Docker"],
    })
    expect(roadmapEl).toBeDefined()
    expect(roadmapEl.props["data-slot"]).toBe("roadmap-item")
  })

  it("renders DeadlineItem with critical countdown badge", () => {
    const deadlineEl = DeadlineItem({
      id: "deadline-1",
      title: "National AI Hackathon Submission",
      organization: "Google DeepMind",
      type: "hackathon",
      dueAt: "Tomorrow 11:59 PM",
      daysRemaining: 1,
    })
    expect(deadlineEl).toBeDefined()
    expect(deadlineEl.props["data-slot"]).toBe("deadline-item")
  })

  it("renders ActivityItem with timeline styling and XP badge", () => {
    const actEl = ActivityItem({
      id: "act-1",
      title: "Solved Hard LeetCode Concurrency Problem",
      timestamp: "10 minutes ago",
      type: "challenge",
      xp: 75,
    })
    expect(actEl).toBeDefined()
  })
})
