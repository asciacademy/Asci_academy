import { describe, it, expect } from "vitest"
import {
  getDivision,
  getStarRating,
  calculateProblemRating,
  calculateSolveRatingDelta,
  DIVISIONS,
  STAR_RATINGS,
  RATING_BUCKETS,
} from "@/lib/rating-system"
import { applyStreakFreezeLogic, type UserGamificationStats } from "@/lib/gamification"
import { saveSubmission } from "@/lib/submissions-store"

describe("ASCI Competitive Coding & Rating Engine (CodeChef Architecture)", () => {
  describe("Division & Star Ratings", () => {
    it("assigns correct Division tier based on Elo rating boundaries", () => {
      expect(getDivision(1100).division).toBe("Div 4")
      expect(getDivision(1399).division).toBe("Div 4")
      expect(getDivision(1400).division).toBe("Div 3")
      expect(getDivision(1599).division).toBe("Div 3")
      expect(getDivision(1600).division).toBe("Div 2")
      expect(getDivision(1999).division).toBe("Div 2")
      expect(getDivision(2000).division).toBe("Div 1")
      expect(getDivision(2800).division).toBe("Div 1")
    })

    it("assigns correct Star rating tiers (1★ to 7★)", () => {
      expect(getStarRating(1200).stars).toBe(1)
      expect(getStarRating(1450).stars).toBe(2)
      expect(getStarRating(1650).stars).toBe(3)
      expect(getStarRating(1850).stars).toBe(4)
      expect(getStarRating(2050).stars).toBe(5)
      expect(getStarRating(2250).stars).toBe(6)
      expect(getStarRating(2600).stars).toBe(7)
    })
  })

  describe("Problem Elo Rating Calibration", () => {
    it("calibrates Easy problems between 800 and 1200", () => {
      const r1 = calculateProblemRating("Easy", 1)
      const r2 = calculateProblemRating("Easy", 10)
      expect(r1).toBeGreaterThanOrEqual(800)
      expect(r1).toBeLessThanOrEqual(1200)
      expect(r2).toBeGreaterThanOrEqual(r1)
    })

    it("calibrates Medium problems between 1200 and 1750", () => {
      const r = calculateProblemRating("Medium", 4)
      expect(r).toBeGreaterThanOrEqual(1200)
      expect(r).toBeLessThanOrEqual(1750)
    })

    it("calibrates Hard problems between 1750 and 2400", () => {
      const r = calculateProblemRating("Hard", 8)
      expect(r).toBeGreaterThanOrEqual(1750)
      expect(r).toBeLessThanOrEqual(2400)
    })

    it("calculates realistic Elo deltas upon solving", () => {
      // User rating 1400 solving a 1400 problem
      const deltaSame = calculateSolveRatingDelta(1400, 1400)
      expect(deltaSame).toBe(12)

      // User rating 1200 solving a harder 1600 problem
      const deltaHarder = calculateSolveRatingDelta(1200, 1600)
      expect(deltaHarder).toBeGreaterThan(deltaSame)
      expect(deltaHarder).toBeLessThanOrEqual(30)

      // User rating 2000 solving an easy 900 problem
      const deltaEasy = calculateSolveRatingDelta(2000, 900)
      expect(deltaEasy).toBeGreaterThanOrEqual(2)
      expect(deltaEasy).toBeLessThan(deltaSame)
    })
  })

  describe("Streak Freeze Protection Economy", () => {
    const baseStats: UserGamificationStats = {
      totalXp: 1200,
      streakCount: 10,
      lessonsCompleted: 8,
      coursesCompleted: 1,
      challengesSolved: 12,
      dailyTasksCompletedTotal: 15,
      consecutivePerfectDays: 4,
      streakFreezesAvailable: 2,
      streakFreezesUsed: 0,
      lastActiveDate: "2026-10-07",
    }

    it("increments streak when active on consecutive days", () => {
      const result = applyStreakFreezeLogic(baseStats, "2026-10-08")
      expect(result.streakBroken).toBe(false)
      expect(result.freezeUsed).toBe(false)
      expect(result.updatedStats.streakCount).toBe(11)
      expect(result.updatedStats.streakFreezesAvailable).toBe(2)
    })

    it("preserves streak using freeze token when 1 day is missed", () => {
      // Missed Oct 8, solving on Oct 9 (2 days difference)
      const result = applyStreakFreezeLogic(baseStats, "2026-10-09")
      expect(result.streakBroken).toBe(false)
      expect(result.freezeUsed).toBe(true)
      expect(result.updatedStats.streakFreezesAvailable).toBe(1)
      expect(result.updatedStats.streakFreezesUsed).toBe(1)
      expect(result.updatedStats.streakCount).toBe(11)
    })

    it("resets streak to 1 if user missed too many days (3+ days)", () => {
      const result = applyStreakFreezeLogic(baseStats, "2026-10-12")
      expect(result.streakBroken).toBe(true)
      expect(result.freezeUsed).toBe(false)
      expect(result.updatedStats.streakCount).toBe(1)
    })
  })

  describe("Rating Buckets Coverage", () => {
    it("contains comprehensive rating bands for the Practice Arena", () => {
      const bucketIds = RATING_BUCKETS.map((b) => b.id)
      expect(bucketIds).toContain("all")
      expect(bucketIds).toContain("sub-1000")
      expect(bucketIds).toContain("1000-1200")
      expect(bucketIds).toContain("1200-1400")
      expect(bucketIds).toContain("1400-1600")
      expect(bucketIds).toContain("1600-1800")
      expect(bucketIds).toContain("1800-plus")
    })
  })

  describe("Submissions Store Logging", () => {
    it("properly constructs a submission entry with timestamp and id", () => {
      const sub = saveSubmission({
        problemId: "test-prob-1",
        problemTitle: "Reverse String",
        problemSlug: "reverse-string",
        difficulty: "Easy",
        rating: 820,
        language: "javascript",
        status: "ACCEPTED",
        runtimeMs: 12,
        memoryMB: 14.2,
        testsPassed: 5,
        totalTests: 5,
      })

      expect(sub.id).toBeDefined()
      expect(sub.timestamp).toBeDefined()
      expect(sub.status).toBe("ACCEPTED")
      expect(sub.runtimeMs).toBe(12)
    })
  })
})
