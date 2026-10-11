/**
 * ASCI ACADEMY — PHASE 8: Adaptive Recommendation Prioritizer
 *
 * Implements continuous optimization based on legitimate student signals:
 * 1. RECENCY RULE:
 *    Recent completion (e.g. "RAG Fundamentals") heavily boosts related project
 *    ("RAG Knowledge Assistant") while suppressing unrelated content (e.g. random Java).
 * 2. PRACTICE MOMENTUM RULE:
 *    Repeated coding practice increases priority of algorithmic challenges & practice drills.
 * 3. DEADLINE URGENCY RULE:
 *    Approaching deadlines (< 72h) temporarily elevate priority to the top.
 *    Expired deadlines are completely removed (disappear).
 * 4. REPEATED IGNORE / DISMISSAL RULE:
 *    Items ignored/dismissed >= 2 times or marked "Not interested" have priority strongly reduced.
 * 5. FEEDBACK INTEGRATION:
 *    - "Already know this" -> drops item and marks skill mastered.
 *    - "Not relevant" / "Not interested" -> heavily penalized.
 *    - "Useful" / "Save" -> boosted.
 * 6. CAREER GOAL CHANGE:
 *    Dynamic recalculation upon goal shift.
 */

import type {
  AdaptiveRecommendation,
  StudentInteractionSignals,
} from "./types"
import { SignalsAggregator } from "./signals-aggregator"
import { AdaptiveFeedbackStore } from "./feedback-store"
import { AdaptiveExplainer } from "./explainability-engine"

export interface CandidateItem {
  id: string
  type: "project" | "course" | "practice" | "opportunity" | "application"
  title: string
  subtitle: string
  topic: string
  baseScore: number // 0-100
  actionLabel: string
  actionHref: string
  deadline?: string // ISO date or string
  hoursRemaining?: number
  isExpired?: boolean
  estimatedMinutes?: number
  matchScore?: number
  tags?: string[]
}

export class AdaptivePrioritizer {
  /**
   * Prioritizes and ranks candidate items against student interaction signals.
   */
  public static prioritizeRecommendations(
    candidates: CandidateItem[],
    signals: StudentInteractionSignals
  ): AdaptiveRecommendation[] {
    const recentCompletion = SignalsAggregator.getMostRecentCompletion(signals, 48)
    const hasPractice = SignalsAggregator.hasPracticeMomentum(signals, 7)

    const processed: AdaptiveRecommendation[] = []

    for (const item of candidates) {
      // 1. DEADLINE CHECK: Expired items must disappear immediately
      if (item.isExpired || (item.hoursRemaining !== undefined && item.hoursRemaining <= 0)) {
        continue // Skip completely
      }

      // 2. Base Multipliers
      let recencyMultiplier = 1.0
      let deadlineMultiplier = 1.0
      let practiceMultiplier = 1.0

      // 3. RECENCY RULE:
      // If student just completed "RAG Fundamentals", boost related RAG project (2.5x)
      // and suppress completely unrelated courses (e.g. random Java when student is doing AI/RAG)
      const itemTopicLower = item.topic.toLowerCase()
      const itemTitleLower = item.title.toLowerCase()

      if (recentCompletion) {
        const recentTopicLower = recentCompletion.topic.toLowerCase()
        const recentTitleLower = recentCompletion.title.toLowerCase()

        const isDirectTopicMatch =
          itemTopicLower.includes(recentTopicLower) ||
          recentTopicLower.includes(itemTopicLower) ||
          (recentTopicLower.includes("rag") && (itemTopicLower.includes("rag") || itemTitleLower.includes("rag"))) ||
          (recentTopicLower.includes("vector") && (itemTopicLower.includes("rag") || itemTopicLower.includes("vector")))

        if (isDirectTopicMatch) {
          // Strongest boost for building a project right after learning fundamentals
          if (item.type === "project") {
            recencyMultiplier = 2.5
          } else if (item.type === "practice") {
            recencyMultiplier = 2.0
          } else {
            recencyMultiplier = 1.8
          }
        } else if (
          // Deprioritize totally irrelevant courses when in an active learning flow
          item.type === "course" &&
          !itemTopicLower.includes(signals.careerGoal.toLowerCase()) &&
          (itemTitleLower.includes("java") && recentTopicLower.includes("rag"))
        ) {
          recencyMultiplier = 0.2 // Heavily suppress random Java course
        }
      }

      // 4. DEADLINE URGENCY RULE:
      // Urgency (< 72 hours) temporarily increases priority.
      if (item.hoursRemaining !== undefined && item.hoursRemaining > 0) {
        if (item.hoursRemaining <= 24) {
          deadlineMultiplier = 2.8 // Urgent closing in < 24h
        } else if (item.hoursRemaining <= 72) {
          deadlineMultiplier = 2.2 // Urgent closing in < 72h
        } else if (item.hoursRemaining <= 168) {
          deadlineMultiplier = 1.4 // Closing in < 7 days
        }
      }

      // 5. PRACTICE MOMENTUM RULE:
      // If student repeatedly solves coding problems, increase practice recommendations
      if (hasPractice) {
        if (item.type === "practice") {
          practiceMultiplier = 1.8 // Boost practice drills
        }
      }

      // 6. REPEATED IGNORE / DISMISSAL RULE:
      // If user repeatedly ignores a recommendation (dismissed >= 2), reduce priority
      let ignorePenalty = 1.0
      if (SignalsAggregator.isRecommendationIgnored(signals, item.id)) {
        ignorePenalty = 0.15 // Strong dampener
      }

      // 7. USER FEEDBACK RULE:
      // Check explicit feedback recorded by user
      const feedbackMult = AdaptiveFeedbackStore.calculateFeedbackMultiplier(item.id, item.topic)
      const combinedFeedbackMultiplier = Math.min(ignorePenalty, feedbackMult)

      // If user marked "Already know this" or feedback dropped to 0, filter out
      if (combinedFeedbackMultiplier <= 0) {
        continue
      }

      // Calculate final score
      const finalScore = Math.round(
        item.baseScore *
          recencyMultiplier *
          deadlineMultiplier *
          practiceMultiplier *
          combinedFeedbackMultiplier
      )

      // Skip if suppressed
      if (finalScore <= 5) {
        continue
      }

      // Urgency Badge
      let urgencyBadge: string | undefined
      if (item.hoursRemaining !== undefined && item.hoursRemaining > 0 && item.hoursRemaining <= 72) {
        urgencyBadge =
          item.hoursRemaining <= 24
            ? `Closes in ${item.hoursRemaining}h · Urgent`
            : `Closes in ${Math.ceil(item.hoursRemaining / 24)} days`
      }

      // Build explainability
      const whyAmISeeingThis = AdaptiveExplainer.explainRecommendation(
        {
          id: item.id,
          type: item.type,
          title: item.title,
          topic: item.topic,
          recencyMultiplier,
          deadlineMultiplier,
          practiceMultiplier,
          feedbackMultiplier: combinedFeedbackMultiplier,
          finalScore,
          deadline: item.deadline,
        },
        signals,
        recentCompletion
      )

      processed.push({
        id: item.id,
        type: item.type,
        title: item.title,
        subtitle: item.subtitle,
        topic: item.topic,
        baseScore: item.baseScore,
        recencyMultiplier,
        deadlineMultiplier,
        practiceMultiplier,
        feedbackMultiplier: combinedFeedbackMultiplier,
        finalScore,
        whyAmISeeingThis,
        actionLabel: item.actionLabel,
        actionHref: item.actionHref,
        deadline: item.deadline,
        urgencyBadge,
        estimatedMinutes: item.estimatedMinutes || 30,
        matchScore: item.matchScore || Math.min(99, Math.round(item.baseScore)),
        tags: item.tags || [item.topic],
      })
    }

    // Sort descending by calculated final score
    processed.sort((a, b) => b.finalScore - a.finalScore)

    return processed
  }

  /**
   * Generates default curated candidates for a given career goal.
   */
  public static getCanonicalCandidatesForGoal(goal: string = ""): CandidateItem[] {
    const isAi = goal ? (goal.toLowerCase().includes("ai") || goal.toLowerCase().includes("ml")) : false

    if (isAi) {
      return [
        {
          id: "cand-rag-proj",
          type: "project",
          title: "RAG Knowledge Assistant with Hybrid Search",
          subtitle: "Build production vector database retrieval and LLM synthesis",
          topic: "RAG & Vector Embeddings",
          baseScore: 92,
          actionLabel: "Build Project",
          actionHref: "/projects/build-a-job-portal",
          estimatedMinutes: 120,
          matchScore: 96,
          tags: ["RAG", "Python", "Vector DB"],
        },
        {
          id: "cand-dsa-drill",
          type: "practice",
          title: "Vector Similarity & Nearest Neighbor Indexing",
          subtitle: "Solve k-NN and cosine distance algorithm challenge",
          topic: "Algorithms",
          baseScore: 78,
          actionLabel: "Solve Problem",
          actionHref: "/practice",
          estimatedMinutes: 20,
          matchScore: 88,
          tags: ["Practice", "DSA"],
        },
        {
          id: "cand-opp-urgent",
          type: "opportunity",
          title: "AI Research Fellowship — Cohort 2026",
          subtitle: "Bengaluru AI Lab · Stipend & GPU Compute Grants",
          topic: "Fellowship",
          baseScore: 84,
          actionLabel: "View Opening",
          actionHref: "/career",
          deadline: "Tomorrow, 11:59 PM",
          hoursRemaining: 32, // Urgent deadline
          isExpired: false,
          estimatedMinutes: 15,
          matchScore: 94,
          tags: ["AI", "Urgent Deadline"],
        },
        {
          id: "cand-random-java",
          type: "course",
          title: "Java Enterprise Spring Boot Architecture",
          subtitle: "Microservices and Hibernate ORM Foundations",
          topic: "Java",
          baseScore: 70, // Generic course
          actionLabel: "Start Course",
          actionHref: "/courses/java",
          estimatedMinutes: 45,
          matchScore: 60,
          tags: ["Backend", "Java"],
        },
      ]
    }

    return [
      {
        id: "cand-fullstack-proj",
        type: "project",
        title: "Real-Time Collaborative Document Canvas",
        subtitle: "Build CRDT collaborative document editor in Next.js",
        topic: "Full Stack",
        baseScore: 90,
        actionLabel: "Build Project",
        actionHref: "/projects",
        estimatedMinutes: 120,
        matchScore: 92,
        tags: ["Full Stack", "TypeScript"],
      },
      {
        id: "cand-dsa-trees",
        type: "practice",
        title: "Binary Tree Inversion & BFS Traversal",
        subtitle: "Core algorithmic problem for frontend/backend interviews",
        topic: "Algorithms",
        baseScore: 80,
        actionLabel: "Solve Problem",
        actionHref: "/practice",
        estimatedMinutes: 20,
        matchScore: 85,
        tags: ["Practice", "DSA"],
      },
    ]
  }
}
