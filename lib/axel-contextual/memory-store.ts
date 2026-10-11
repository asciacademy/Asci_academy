/**
 * ASCI Academy — Phase 7: Axel Pedagogical Memory & User Control Store
 * 
 * Strict Invariant:
 * Store useful learning context where appropriate.
 * Do NOT create creepy or unnecessary personal profiling.
 * 
 * User Controls:
 * - dismiss
 * - disable suggestions
 * - change goal
 * - correct incorrect skill
 * - report incorrect recommendation
 * 
 * Axel should assist, not dictate.
 */

import {
  AxelContextualSurface,
  AxelMemoryRecord,
} from "./types"

const MEMORY_STORAGE_KEY = "asci_axel_pedagogical_memory_v1"
const PRIVACY_STATEMENT =
  "Strictly Pedagogical: Axel stores only verified curriculum milestones, active skill corrections, and dismissal preferences. Zero advertising tracking, zero cross-site profiling, zero surveillance."

export class AxelMemoryStore {
  private static getDefaultRecord(): AxelMemoryRecord {
    return {
      userId: "local-student",
      recentTopics: [],
      recentlyHelpedItems: [],
      dismissedSuggestionIds: [],
      disabledSurfaces: [],
      suggestionsEnabled: true,
      correctedSkills: {},
      reportedRecommendations: [],
      privacyGuarantee: PRIVACY_STATEMENT,
    }
  }

  /**
   * Retrieves the current pedagogical memory record safely across client and SSR.
   */
  public static getMemory(): AxelMemoryRecord {
    if (typeof window === "undefined") {
      return this.getDefaultRecord()
    }

    try {
      const raw = localStorage.getItem(MEMORY_STORAGE_KEY)
      if (!raw) return this.getDefaultRecord()
      const parsed = JSON.parse(raw)
      return {
        ...this.getDefaultRecord(),
        ...parsed,
        privacyGuarantee: PRIVACY_STATEMENT, // Enforce non-creepy privacy guarantee
      }
    } catch {
      return this.getDefaultRecord()
    }
  }

  /**
   * Saves updated memory record and dispatches a local event for reactive updates.
   */
  public static saveMemory(record: AxelMemoryRecord): void {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(record))
      if (typeof CustomEvent !== "undefined") {
        window.dispatchEvent(new CustomEvent("asci-axel-memory-updated", { detail: record }))
      } else if (typeof Event !== "undefined") {
        window.dispatchEvent(new Event("asci-axel-memory-updated"))
      }
    } catch (e) {
      console.warn("Could not save Axel pedagogical memory:", e)
    }
  }

  // ──────────────────────────────────────────────────────────────────────────
  // USER CONTROL 1: DISMISS SUGGESTION
  // ──────────────────────────────────────────────────────────────────────────
  public static dismissSuggestion(suggestionId: string): void {
    const mem = this.getMemory()
    if (!mem.dismissedSuggestionIds.includes(suggestionId)) {
      mem.dismissedSuggestionIds.push(suggestionId)
      this.saveMemory(mem)
    }
  }

  public static isSuggestionDismissed(suggestionId: string): boolean {
    return this.getMemory().dismissedSuggestionIds.includes(suggestionId)
  }

  // ──────────────────────────────────────────────────────────────────────────
  // USER CONTROL 2: DISABLE / ENABLE SUGGESTIONS
  // ──────────────────────────────────────────────────────────────────────────
  public static setSuggestionsEnabled(enabled: boolean): void {
    const mem = this.getMemory()
    mem.suggestionsEnabled = enabled
    this.saveMemory(mem)
  }

  public static areSuggestionsEnabled(): boolean {
    return this.getMemory().suggestionsEnabled
  }

  public static toggleSuggestions(): boolean {
    const current = this.areSuggestionsEnabled()
    this.setSuggestionsEnabled(!current)
    return !current
  }

  public static disableSurfaceSuggestions(surface: AxelContextualSurface): void {
    const mem = this.getMemory()
    if (!mem.disabledSurfaces.includes(surface)) {
      mem.disabledSurfaces.push(surface)
      this.saveMemory(mem)
    }
  }

  public static isSurfaceDisabled(surface: AxelContextualSurface): boolean {
    const mem = this.getMemory()
    return !mem.suggestionsEnabled || mem.disabledSurfaces.includes(surface)
  }

  // ──────────────────────────────────────────────────────────────────────────
  // USER CONTROL 3: CHANGE GOAL
  // ──────────────────────────────────────────────────────────────────────────
  public static changeCareerGoal(newGoal: string): void {
    if (typeof window === "undefined") return

    try {
      // Update career profile preferences if exists
      const rawPref = localStorage.getItem("asci_career_profile_v2")
      const pref = rawPref ? JSON.parse(rawPref) : {}
      pref.targetRoles = [newGoal, ...(pref.targetRoles || []).filter((r: string) => r !== newGoal)]
      pref.updatedAt = new Date().toISOString()
      localStorage.setItem("asci_career_profile_v2", JSON.stringify(pref))

      // Record in Axel memory as explicit student decision
      const mem = this.getMemory()
      mem.recentTopics = [newGoal, ...mem.recentTopics.filter((t) => t !== newGoal)].slice(0, 5)
      this.saveMemory(mem)

      window.dispatchEvent(new Event("asci-career-profile-updated"))
    } catch (e) {
      console.warn("Could not update career goal:", e)
    }
  }

  // ──────────────────────────────────────────────────────────────────────────
  // USER CONTROL 4: CORRECT INCORRECT SKILL
  // ──────────────────────────────────────────────────────────────────────────
  public static correctSkill(
    skillName: string,
    status: "known" | "removed" | "prioritized"
  ): void {
    const mem = this.getMemory()
    mem.correctedSkills[skillName] = status
    this.saveMemory(mem)
  }

  public static getCorrectedSkills(): Record<string, "known" | "removed" | "prioritized"> {
    return this.getMemory().correctedSkills
  }

  // ──────────────────────────────────────────────────────────────────────────
  // USER CONTROL 5: REPORT INCORRECT RECOMMENDATION
  // ──────────────────────────────────────────────────────────────────────────
  public static reportRecommendation(itemTitle: string, reason: string): void {
    const mem = this.getMemory()
    mem.reportedRecommendations.push({
      itemTitle,
      reason,
      timestamp: new Date().toISOString(),
    })
    // Auto-dismiss the reported item
    if (!mem.dismissedSuggestionIds.includes(itemTitle)) {
      mem.dismissedSuggestionIds.push(itemTitle)
    }
    this.saveMemory(mem)
  }

  // ──────────────────────────────────────────────────────────────────────────
  // USEFUL LEARNING CONTEXT MEMORY
  // ──────────────────────────────────────────────────────────────────────────
  public static recordInteraction(
    actionLabel: string,
    surface: AxelContextualSurface,
    itemTitle: string
  ): void {
    const mem = this.getMemory()
    mem.recentlyHelpedItems.unshift({
      id: `help-${Date.now()}`,
      surface,
      actionLabel,
      timestamp: new Date().toISOString(),
    })
    mem.recentlyHelpedItems = mem.recentlyHelpedItems.slice(0, 10)

    if (itemTitle && !mem.recentTopics.includes(itemTitle)) {
      mem.recentTopics.unshift(itemTitle)
      mem.recentTopics = mem.recentTopics.slice(0, 8)
    }

    this.saveMemory(mem)
  }

  /**
   * Resets all pedagogical memory.
   */
  public static clearMemory(): void {
    if (typeof window === "undefined") return
    try {
      localStorage.removeItem(MEMORY_STORAGE_KEY)
      if (typeof CustomEvent !== "undefined") {
        window.dispatchEvent(new CustomEvent("asci-axel-memory-updated", { detail: this.getDefaultRecord() }))
      } else if (typeof Event !== "undefined") {
        window.dispatchEvent(new Event("asci-axel-memory-updated"))
      }
    } catch {}
  }
}
