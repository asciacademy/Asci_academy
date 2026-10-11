import { describe, it, expect } from "vitest"
import {
  APPLICATION_LIFECYCLE_STATUSES,
  ALL_APPLICATION_STATUSES,
  type ApplicationRecord,
  type ApplicationTrackingStatus,
} from "@/lib/application-tracker/types"
import {
  calculateTrackerMetrics,
  SEED_APPLICATION_RECORDS,
  addApplicationRecord,
  updateApplicationStatus,
  updateApplicationNotesAndAction,
  addTimelineEvent,
} from "@/lib/application-tracker/tracker-store"
import { canSyncSource, syncApplicationStatus } from "@/lib/application-tracker/sync-engine"

describe("ASCI Application Tracking System - Lifecycle & Rules", () => {
  it("1. State System: Exactly supports all 11 canonical application states", () => {
    expect(APPLICATION_LIFECYCLE_STATUSES).toHaveLength(11)
    expect(APPLICATION_LIFECYCLE_STATUSES).toEqual([
      "Saved",
      "Preparing",
      "Ready",
      "Submitted",
      "Under Review",
      "Assessment",
      "Interview",
      "Offer",
      "Rejected",
      "Withdrawn",
      "Closed",
    ])
  })

  it("2. Application Record Integrity: Stores opportunity, company, role, source, resume version, cover letter, submitted_at, status, notes, next_action, and next_action_date", () => {
    const seed = SEED_APPLICATION_RECORDS[0]
    expect(seed.opportunity.title).toBe("AI Systems & Inference Engineer")
    expect(seed.company).toBe("Google")
    expect(seed.role).toBe("AI Systems & Inference Engineer")
    expect(seed.source).toBe("Greenhouse")
    expect(seed.resume_version.name).toBe("AI Engineer Resume")
    expect(seed.cover_letter.draftText).toBeTruthy()
    expect(seed.submitted_at).toBeTruthy()
    expect(seed.status).toBe("Interview")
    expect(seed.notes).toBeTruthy()
    expect(seed.next_action).toBeTruthy()
    expect(seed.next_action_date).toBeTruthy()
    expect(seed.timeline.length).toBeGreaterThanOrEqual(3)
  })

  it("3. Dashboard Action Focus: Calculates useful actionable metrics instead of vanity analytics", () => {
    const metrics = calculateTrackerMetrics(SEED_APPLICATION_RECORDS)
    expect(metrics.totalApplications).toBeGreaterThan(0)
    expect(metrics.interviewsCount).toBeGreaterThan(0)
    expect(metrics.assessmentsCount).toBeGreaterThan(0)
    expect(metrics.offersCount).toBeGreaterThan(0)
    expect(metrics.responseRatePercent).toBeGreaterThan(0)

    // Must identify applications needing follow-up this week
    expect(metrics.actionItems.length).toBeGreaterThan(0)
    const msftFollowUp = metrics.actionItems.find((item) => item.company === "Microsoft")
    expect(msftFollowUp).toBeTruthy()
    expect(msftFollowUp?.action).toContain("Follow up")
  })

  it("4. Timeline Management: Appends chronological events on status updates", () => {
    const target = { ...SEED_APPLICATION_RECORDS[1] } // Amazon
    expect(target.status).toBe("Assessment")
    const initialTimelineLength = target.timeline.length

    // Advance status to Interview
    const updated = updateApplicationStatus(target.id, "Interview", "Passed coding simulation with flying colors")
    expect(updated).toBeTruthy()
    expect(updated?.status).toBe("Interview")
    expect(updated?.timeline.length).toBe(initialTimelineLength + 1)
    expect(updated?.timeline[0].title).toBe("Status changed to Interview")
  })

  it("5. Manual Timeline & Notes Updates: Allows candidate to set custom events and schedule next actions", () => {
    const target = { ...SEED_APPLICATION_RECORDS[2] } // Razorpay
    const updated = updateApplicationNotesAndAction(
      target.id,
      "Recruiter confirmed next round is Low-Level Design with Tech Lead",
      "Practice concurrency in Go channels",
      "2026-10-02"
    )

    expect(updated?.notes).toContain("Low-Level Design")
    expect(updated?.next_action).toBe("Practice concurrency in Go channels")
    expect(updated?.next_action_date).toBe("2026-10-02")

    // Add manual timeline event
    const withEvent = addTimelineEvent(target.id, "Interview scheduled", "LLD panel with Lead Architect", "2026-10-02")
    expect(withEvent?.timeline[0].title).toBe("Interview scheduled")
  })

  it("6. Legitimate Source Synchronization: Syncs authorized sources like Unstop while refusing unauthorized access to private applicant systems", () => {
    // Unstop supports legitimate public/candidate API
    expect(canSyncSource("Unstop")).toBe(true)
    expect(canSyncSource("Unstop Campus")).toBe(true)

    // Private corporate applicant systems without authorized API
    expect(canSyncSource("Workday")).toBe(false)
    expect(canSyncSource("Taleo")).toBe(false)
    expect(canSyncSource("SuccessFactors")).toBe(false)

    // Unstop sync should succeed legitimately
    const unstopRecord = SEED_APPLICATION_RECORDS.find((r) => r.source === "Unstop")!
    const syncSuccess = syncApplicationStatus(unstopRecord)
    expect(syncSuccess.success).toBe(true)

    // Workday private portal sync must refuse unauthorized access and inform candidate
    const workdayRecord = SEED_APPLICATION_RECORDS.find((r) => r.source === "Workday")!
    const syncBlocked = syncApplicationStatus(workdayRecord)
    expect(syncBlocked.success).toBe(false)
    expect(syncBlocked.message).toContain("Direct status sync unavailable")
    expect(syncBlocked.message).toContain("never accesses private applicant systems without authorization")
  })
})
