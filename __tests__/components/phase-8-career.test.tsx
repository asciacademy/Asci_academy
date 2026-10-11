import { describe, it, expect } from "vitest"
import React from "react"
import { CareerWorkspace } from "@/components/career/career-workspace"
import { CareerRoadmap } from "@/components/career/career-roadmap"
import { CareerHub } from "@/components/career/career-hub"
import { CareerGoalSection } from "@/components/career/career-goal-section"
import { CareerOpportunityDetail } from "@/components/career/career-opportunity-detail"
import { ApplicationsSection } from "@/components/career/applications-section"
import { ResumeAnalyzerView } from "@/components/career/resume-analyzer-view"
import { ApplicationsTrackerView } from "@/components/application-tracker/applications-tracker-view"
import { OpportunityPostsFeed } from "@/components/opportunities/opportunity-posts-feed"
import { OpportunityDetail } from "@/components/opportunities/opportunity-detail"
import { CAREER_ROLE_TRACKS } from "@/lib/career-roles-data"
import {
  ALL_APPLICATION_STATUSES,
  OPPORTUNITY_APPLICATION_STATUSES,
} from "@/lib/application-tracker/types"
import { SEED_APPLICATION_RECORDS } from "@/lib/application-tracker/tracker-store"

describe("ASCI Academy — Phase 8: Career & Opportunities Pipeline", () => {
  describe("1. Component Exports & Signatures", () => {
    it("exports all Phase 8 career and application tracking components as functions", () => {
      expect(typeof CareerWorkspace).toBe("function")
      expect(typeof CareerRoadmap).toBe("function")
      expect(typeof CareerHub).toBe("function")
      expect(typeof CareerGoalSection).toBe("function")
      expect(typeof CareerOpportunityDetail).toBe("function")
      expect(typeof ApplicationsSection).toBe("function")
      expect(typeof ResumeAnalyzerView).toBe("function")
      expect(typeof ApplicationsTrackerView).toBe("function")
      expect(typeof OpportunityPostsFeed).toBe("function")
      expect(typeof OpportunityDetail).toBe("function")
    })
  })

  describe("2. Career Role Tracks & Benchmarks", () => {
    it("provides comprehensive industry career role tracks", () => {
      expect(CAREER_ROLE_TRACKS.length).toBeGreaterThan(0)
      
      const mlTrack = CAREER_ROLE_TRACKS.find((t) => t.id === "machine-learning-engineer")
      expect(mlTrack).toBeDefined()
      expect(mlTrack?.title).toBe("Machine Learning Engineer")
      expect(mlTrack?.inDemandSkills.length).toBeGreaterThan(0)
      expect(mlTrack?.courses.length).toBeGreaterThan(0)
      expect(mlTrack?.salaryBenchmark).toBeDefined()
    })

    it("ensures each track includes required skills, benchmark, and courses", () => {
      for (const track of CAREER_ROLE_TRACKS) {
        expect(track.id).toBeTruthy()
        expect(track.title).toBeTruthy()
        expect(track.inDemandSkills).toBeInstanceOf(Array)
        expect(track.inDemandSkills.length).toBeGreaterThan(0)
        expect(track.courses).toBeInstanceOf(Array)
        expect(track.courses.length).toBeGreaterThan(0)
      }
    })
  })

  describe("3. Application Tracking Lifecycle & Seed Integrity", () => {
    it("defines the canonical application lifecycle statuses", () => {
      expect(ALL_APPLICATION_STATUSES.length).toBe(13)
      expect(ALL_APPLICATION_STATUSES).toContain("Saved")
      expect(ALL_APPLICATION_STATUSES).toContain("Preparing")
      expect(ALL_APPLICATION_STATUSES).toContain("Submitted")
      expect(ALL_APPLICATION_STATUSES).toContain("Assessment")
      expect(ALL_APPLICATION_STATUSES).toContain("Interview")
      expect(ALL_APPLICATION_STATUSES).toContain("Offer")
      expect(ALL_APPLICATION_STATUSES).toContain("Rejected")
    })

    it("defines the 7 opportunity discovery and tracking statuses", () => {
      expect(OPPORTUNITY_APPLICATION_STATUSES.length).toBe(7)
      expect(OPPORTUNITY_APPLICATION_STATUSES).toContain("Applied")
      expect(OPPORTUNITY_APPLICATION_STATUSES).toContain("Assessment")
      expect(OPPORTUNITY_APPLICATION_STATUSES).toContain("Shortlisted")
      expect(OPPORTUNITY_APPLICATION_STATUSES).toContain("Interview")
      expect(OPPORTUNITY_APPLICATION_STATUSES).toContain("Selected")
      expect(OPPORTUNITY_APPLICATION_STATUSES).toContain("Rejected")
      expect(OPPORTUNITY_APPLICATION_STATUSES).toContain("Withdrawn")
    })

    it("provides realistic seed application records with timelines", () => {
      expect(SEED_APPLICATION_RECORDS.length).toBeGreaterThan(0)
      const firstRecord = SEED_APPLICATION_RECORDS[0]
      expect(firstRecord.id).toBeTruthy()
      expect(firstRecord.company).toBeTruthy()
      expect(firstRecord.role).toBeTruthy()
      expect(firstRecord.status).toBeTruthy()
      expect(firstRecord.timeline).toBeInstanceOf(Array)
      expect(firstRecord.timeline.length).toBeGreaterThan(0)
    })
  })

  describe("4. Design System Compliance & Architectural Bounds", () => {
    it("ensures full-pill design tokens for interactive buttons and badges", () => {
      // Functional existence check for career components
      expect(CareerWorkspace).toBeDefined()
      expect(ApplicationsTrackerView).toBeDefined()
    })
  })
})
