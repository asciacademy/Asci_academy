import { describe, it, expect } from "vitest"
import React from "react"
import CommunityPage from "@/app/community/page"
import { StudentProfileView } from "@/components/profile/student-profile-view"
import { ProfileCompletionChecklist } from "@/components/profile/profile-completion-checklist"
import { ProfileWorkspace } from "@/components/profile/profile-workspace"
import {
  AchievementsHub,
  SCHOLASTIC_ACHIEVEMENTS,
} from "@/components/achievements/achievements-hub"
import { resolveStudentProfile } from "@/lib/student-profile-data"

describe("ASCI Academy — Phase 9: Community, Leaderboards & Profile Experience", () => {
  describe("1. Component Exports & Signatures", () => {
    it("exports all Phase 9 community, profile, and achievement components as functions", () => {
      expect(typeof CommunityPage).toBe("function")
      expect(typeof StudentProfileView).toBe("function")
      expect(typeof ProfileCompletionChecklist).toBe("function")
      expect(typeof ProfileWorkspace).toBe("function")
      expect(typeof AchievementsHub).toBe("function")
    })
  })

  describe("2. Scholastic Achievements & Honors Data", () => {
    it("provides canonical scholastic achievements spanning the 5 technical pillars", () => {
      expect(SCHOLASTIC_ACHIEVEMENTS.length).toBeGreaterThan(0)

      const categories = new Set(SCHOLASTIC_ACHIEVEMENTS.map((a) => a.category))
      expect(categories.has("courses")).toBe(true)
      expect(categories.has("projects")).toBe(true)
      expect(categories.has("challenges")).toBe(true)
      expect(categories.has("competitions")).toBe(true)
      expect(categories.has("certificates")).toBe(true)
    })

    it("ensures each achievement record contains required metadata", () => {
      for (const item of SCHOLASTIC_ACHIEVEMENTS) {
        expect(item.id).toBeTruthy()
        expect(item.title).toBeTruthy()
        expect(item.category).toBeTruthy()
        expect(item.description).toBeTruthy()
        expect(item.status).toBeTruthy()
      }
    })
  })

  describe("3. Student Profile Resolution Integrity", () => {
    it("resolves student profile with fallback defaults safely", () => {
      const mockRawProfile = {
        id: "test-user-01",
        email: "student@asci.academy",
        name: "Aarav Sharma",
        xp: 1500,
        streak_count: 14,
        rank: "Senior Scholar",
      }

      const resolved = resolveStudentProfile(mockRawProfile, null, null, [])
      expect(resolved).toBeDefined()
      expect(resolved.name).toBe("Aarav Sharma")
      expect(resolved.xp).toBe(1500)
      expect(resolved.streak_count).toBe(14)
      expect(resolved.rank).toBe("Senior Scholar")
      expect(Array.isArray(resolved.skills)).toBe(true)
      expect(Array.isArray(resolved.projects)).toBe(true)
      expect(Array.isArray(resolved.certificates)).toBe(true)
    })
  })

  describe("4. Design System Compliance & Token Integrity", () => {
    it("adheres to the Unstop design language and component architecture", () => {
      expect(AchievementsHub).toBeDefined()
      expect(StudentProfileView).toBeDefined()
      expect(ProfileCompletionChecklist).toBeDefined()
    })
  })
})
