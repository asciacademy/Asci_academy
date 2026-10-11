/**
 * ASCI Academy - Personalization Signal Persistence & Synchronization
 * 
 * Preserves user profile signals, enables user correction of recommendations,
 * and broadcasts custom events ("asci-personalization-updated") for reactive UI updates.
 */

import { UserProfileSignals, RelevanceWeights, DEFAULT_RELEVANCE_WEIGHTS } from "./types"
import { GenuinePersonalizationEngine } from "./engine"

export const PERSONALIZATION_STORAGE_KEY = "asci_personalization_signals_v1"
export const RELEVANCE_WEIGHTS_STORAGE_KEY = "asci_relevance_weights_v1"

/**
 * Read current signals from localStorage with safe fallback
 */
export function getStoredPersonalizationSignals(fallbackUserName = "Theja"): UserProfileSignals {
  if (typeof window === "undefined") {
    return GenuinePersonalizationEngine.getFallbackSignals(fallbackUserName)
  }

  try {
    const raw = localStorage.getItem(PERSONALIZATION_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        ...GenuinePersonalizationEngine.getFallbackSignals(fallbackUserName),
        ...parsed,
      }
    }
  } catch (e) {
    console.warn("Could not read personalization signals from storage:", e)
  }

  return GenuinePersonalizationEngine.getFallbackSignals(fallbackUserName)
}

/**
 * Save updated personalization signals to localStorage and broadcast event
 */
export function savePersonalizationSignals(
  updates: Partial<UserProfileSignals>
): UserProfileSignals {
  if (typeof window === "undefined") {
    return GenuinePersonalizationEngine.getFallbackSignals()
  }

  try {
    const existing = getStoredPersonalizationSignals()
    const updated: UserProfileSignals = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem(PERSONALIZATION_STORAGE_KEY, JSON.stringify(updated))
    window.dispatchEvent(new CustomEvent("asci-personalization-updated", { detail: updated }))
    return updated
  } catch (e) {
    console.warn("Could not save personalization signals to storage:", e)
    return GenuinePersonalizationEngine.getFallbackSignals()
  }
}

/**
 * Read configurable relevance weights from localStorage
 */
export function getStoredRelevanceWeights(): RelevanceWeights {
  if (typeof window === "undefined") {
    return DEFAULT_RELEVANCE_WEIGHTS
  }

  try {
    const raw = localStorage.getItem(RELEVANCE_WEIGHTS_STORAGE_KEY)
    if (raw) {
      return {
        ...DEFAULT_RELEVANCE_WEIGHTS,
        ...JSON.parse(raw),
      }
    }
  } catch (e) {
    console.warn("Could not read relevance weights from storage:", e)
  }

  return DEFAULT_RELEVANCE_WEIGHTS
}

/**
 * Save user-adjusted relevance weights
 */
export function saveRelevanceWeights(weights: Partial<RelevanceWeights>): RelevanceWeights {
  if (typeof window === "undefined") {
    return DEFAULT_RELEVANCE_WEIGHTS
  }

  try {
    const existing = getStoredRelevanceWeights()
    const updated: RelevanceWeights = {
      ...existing,
      ...weights,
    }
    localStorage.setItem(RELEVANCE_WEIGHTS_STORAGE_KEY, JSON.stringify(updated))
    window.dispatchEvent(new CustomEvent("asci-relevance-weights-updated", { detail: updated }))
    return updated
  } catch (e) {
    console.warn("Could not save relevance weights:", e)
    return DEFAULT_RELEVANCE_WEIGHTS
  }
}
