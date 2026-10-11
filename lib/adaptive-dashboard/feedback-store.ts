/**
 * ASCI ACADEMY — PHASE 8: Adaptive Feedback Store
 *
 * Persists user feedback on recommendations:
 * - Useful
 * - Not relevant
 * - Already know this
 * - Not interested
 * - Save
 *
 * Informs adaptive prioritization without invasive profiling.
 */

import type { FeedbackAction, AdaptiveFeedbackRecord } from "./types"

const FEEDBACK_STORAGE_KEY = "asci_adaptive_feedback_v1"

export class AdaptiveFeedbackStore {
  /**
   * Retrieves all recorded feedback safely across client and SSR.
   */
  public static getAllFeedback(): AdaptiveFeedbackRecord[] {
    if (typeof window === "undefined") return []

    try {
      const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY)
      if (!raw) return []
      return JSON.parse(raw) as AdaptiveFeedbackRecord[]
    } catch {
      return []
    }
  }

  /**
   * Records a user feedback event for a recommended item.
   */
  public static recordFeedback(
    itemId: string,
    itemType: AdaptiveFeedbackRecord["itemType"],
    itemTitle: string,
    feedback: FeedbackAction,
    topic?: string
  ): AdaptiveFeedbackRecord {
    const list = this.getAllFeedback()
    // Upsert feedback for this item
    const existingIndex = list.findIndex((f) => f.itemId === itemId)
    const newRecord: AdaptiveFeedbackRecord = {
      id: `fb-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      itemId,
      itemType,
      itemTitle,
      topic,
      feedback,
      timestamp: new Date().toISOString(),
    }

    if (existingIndex >= 0) {
      list[existingIndex] = newRecord
    } else {
      list.unshift(newRecord)
    }

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(list.slice(0, 100)))

        // Dispatch reactive event
        if (typeof CustomEvent !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("asci-adaptive-feedback-updated", { detail: newRecord })
          )
        } else if (typeof Event !== "undefined") {
          window.dispatchEvent(new Event("asci-adaptive-feedback-updated"))
        }

        // If "Save", also add to saved recommendations
        if (feedback === "Save") {
          const rawSaved = localStorage.getItem("asci_saved_recommendations")
          const saved: string[] = rawSaved ? JSON.parse(rawSaved) : []
          if (!saved.includes(itemId)) {
            saved.push(itemId)
            localStorage.setItem("asci_saved_recommendations", JSON.stringify(saved))
          }
        }

        // If "Already know this", update skill taxonomy/profile if topic provided
        if (feedback === "Already know this" && topic) {
          const rawProfile = localStorage.getItem("asci_student_skills_override")
          const overrides: Record<string, string> = rawProfile ? JSON.parse(rawProfile) : {}
          overrides[topic] = "mastered"
          localStorage.setItem("asci_student_skills_override", JSON.stringify(overrides))
        }
      } catch (e) {
        console.warn("Could not save adaptive feedback:", e)
      }
    }

    return newRecord
  }

  /**
   * Gets specific feedback for a recommended item if present.
   */
  public static getFeedbackForItem(itemId: string): FeedbackAction | null {
    const list = this.getAllFeedback()
    const match = list.find((f) => f.itemId === itemId)
    return match ? match.feedback : null
  }

  /**
   * Calculates multiplier penalty or boost for an item based on its feedback history.
   */
  public static calculateFeedbackMultiplier(itemId: string, topic?: string): number {
    const feedback = this.getFeedbackForItem(itemId)
    if (feedback === "Already know this") return 0.0 // Suppress completely
    if (feedback === "Not interested") return 0.1 // Strong demotion
    if (feedback === "Not relevant") return 0.2 // Strong demotion
    if (feedback === "Useful") return 1.5 // Positive reinforcement
    if (feedback === "Save") return 1.3 // Positive reinforcement

    // Check topic-level feedback
    if (topic) {
      const list = this.getAllFeedback()
      const topicMatches = list.filter((f) => f.topic?.toLowerCase() === topic.toLowerCase())
      const negativeCount = topicMatches.filter(
        (f) => f.feedback === "Not interested" || f.feedback === "Not relevant"
      ).length
      if (negativeCount >= 2) return 0.3 // Suppress topic if repeatedly disliked
    }

    return 1.0
  }

  /**
   * Resets all feedback store (for testing or user control).
   */
  public static clearFeedback(): void {
    if (typeof window === "undefined") return
    try {
      localStorage.removeItem(FEEDBACK_STORAGE_KEY)
      if (typeof CustomEvent !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("asci-adaptive-feedback-updated", { detail: null })
        )
      } else if (typeof Event !== "undefined") {
        window.dispatchEvent(new Event("asci-adaptive-feedback-updated"))
      }
    } catch {}
  }
}
