// ==============================================================================
// ASCI Academy: Competitive Rating, Division & Star Hierarchy Engine
// Inspired by CodeChef Division tiers, Elo calibration, and Star ratings.
// Follows ASCI Design System: Crisp borders, zero-shadows, Inter typography.
// ==============================================================================

export type DivisionTier = "Div 1" | "Div 2" | "Div 3" | "Div 4"

export interface DivisionInfo {
  division: DivisionTier
  title: string
  minRating: number
  maxRating: number
  badgeColor: string
  description: string
}

export interface StarRatingInfo {
  stars: number
  label: string
  minRating: number
  maxRating: number
  badgeColor: string
}

export interface RatingHistoryPoint {
  contestOrProblem: string
  rating: number
  delta: number
  timestamp: string
}

export const DIVISIONS: Record<DivisionTier, DivisionInfo> = {
  "Div 4": {
    division: "Div 4",
    title: "Foundations Division",
    minRating: 0,
    maxRating: 1399,
    badgeColor: "bg-neutral-100 text-neutral-700 border-neutral-300 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700",
    description: "Foundational coders mastering language syntax, arrays, and standard recursion.",
  },
  "Div 3": {
    division: "Div 3",
    title: "Specialist Division",
    minRating: 1400,
    maxRating: 1599,
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60",
    description: "Competent practitioners handling two pointers, binary search, and elementary trees.",
  },
  "Div 2": {
    division: "Div 2",
    title: "Architect Division",
    minRating: 1600,
    maxRating: 1999,
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60",
    description: "Proficient engineers architecting DP optimizations, graphs, and greedy proofs.",
  },
  "Div 1": {
    division: "Div 1",
    title: "Grandmaster Division",
    minRating: 2000,
    maxRating: 3500,
    badgeColor: "bg-[#F05A00]/10 text-[#F05A00] border-[#F05A00]/30 dark:bg-[#F05A00]/15 dark:text-[#F05A00] dark:border-[#F05A00]/40",
    description: "Elite algorithmic architects tackling segment trees, max flows, and hard competitive sprints.",
  },
}

export const STAR_RATINGS: StarRatingInfo[] = [
  { stars: 1, label: "1★ Coder", minRating: 0, maxRating: 1399, badgeColor: "text-neutral-600 dark:text-neutral-400" },
  { stars: 2, label: "2★ Coder", minRating: 1400, maxRating: 1599, badgeColor: "text-emerald-600 dark:text-emerald-400" },
  { stars: 3, label: "3★ Coder", minRating: 1600, maxRating: 1799, badgeColor: "text-blue-600 dark:text-blue-400" },
  { stars: 4, label: "4★ Coder", minRating: 1800, maxRating: 1999, badgeColor: "text-purple-600 dark:text-purple-400" },
  { stars: 5, label: "5★ Master", minRating: 2000, maxRating: 2199, badgeColor: "text-amber-600 dark:text-amber-400" },
  { stars: 6, label: "6★ Grandmaster", minRating: 2200, maxRating: 2499, badgeColor: "text-orange-600 dark:text-orange-400" },
  { stars: 7, label: "7★ Legend", minRating: 2500, maxRating: 9999, badgeColor: "text-rose-600 dark:text-rose-400" },
]

export function getDivision(rating: number): DivisionInfo {
  const r = Math.max(0, Math.round(rating))
  if (r >= 2000) return DIVISIONS["Div 1"]
  if (r >= 1600) return DIVISIONS["Div 2"]
  if (r >= 1400) return DIVISIONS["Div 3"]
  return DIVISIONS["Div 4"]
}

export function getStarRating(rating: number): StarRatingInfo {
  const r = Math.max(0, Math.round(rating))
  for (let i = STAR_RATINGS.length - 1; i >= 0; i--) {
    if (r >= STAR_RATINGS[i].minRating) {
      return STAR_RATINGS[i]
    }
  }
  return STAR_RATINGS[0]
}

/**
 * Calibrates problem rating based on difficulty and A2Z curriculum step number.
 */
export function calculateProblemRating(difficulty: string, stepNumber: number = 1): number {
  const diffLower = (difficulty || "easy").toLowerCase()
  const step = Math.min(Math.max(1, stepNumber), 18)

  if (diffLower === "easy") {
    // 800 to 1180
    return Math.round(800 + step * 21)
  } else if (diffLower === "medium") {
    // 1200 to 1750
    return Math.round(1200 + step * 30)
  } else {
    // Hard: 1750 to 2400
    return Math.round(1750 + step * 36)
  }
}

/**
 * Calculates rating delta when a user solves a problem.
 * If user rating is far higher than problem rating, delta diminishes.
 * If problem rating is higher, reward is higher.
 */
export function calculateSolveRatingDelta(userRating: number, problemRating: number): number {
  const diff = problemRating - userRating
  // Logistic expectation: when problemRating > userRating, expected win rate is low (< 0.5)
  const expected = 1 / (1 + Math.pow(10, diff / 400))
  // Solve implies actual score = 1.0
  const kFactor = 24
  const delta = Math.round(kFactor * (1 - expected))
  // Minimum +2 rating on novel solve, capped at +30
  return Math.min(30, Math.max(2, delta))
}

/**
 * Rating bucket definitions for the Practice Arena
 */
export interface RatingBucket {
  id: string
  label: string
  minRating: number
  maxRating: number
  description: string
}

export const RATING_BUCKETS: RatingBucket[] = [
  { id: "all", label: "All Ratings", minRating: 0, maxRating: 9999, description: "Full problem catalog across all tiers" },
  { id: "sub-1000", label: "< 1000", minRating: 0, maxRating: 999, description: "Language fundamentals, basic math & array iteration" },
  { id: "1000-1200", label: "1000 – 1200", minRating: 1000, maxRating: 1199, description: "Elementary data structures, strings & two pointers" },
  { id: "1200-1400", label: "1200 – 1400", minRating: 1200, maxRating: 1399, description: "Binary search, sorting, hashing & simple recursion" },
  { id: "1400-1600", label: "1400 – 1600", minRating: 1400, maxRating: 1599, description: "Stacks, queues, sliding window & greedy patterns" },
  { id: "1600-1800", label: "1600 – 1800", minRating: 1600, maxRating: 1799, description: "Binary trees, BST, heaps & 1D dynamic programming" },
  { id: "1800-plus", label: "1800+", minRating: 1800, maxRating: 9999, description: "Advanced graphs, 2D DP, segment trees & bit manipulation" },
]
