/**
 * ASCI Academy — Phase 5: Opportunity User Actions & Local State Store
 * 
 * Manages the six core user actions:
 * 1. save: Bookmark opportunity for review
 * 2. dismiss: Hide opportunity from recommendation feed
 * 3. apply: Record application action and redirect
 * 4. track: Add to Application Tracker with status & custom notes
 * 5. share: Copy canonical link or invoke Web Share API
 * 6. prepare: Open tailored interview, skill & resume preparation
 */

import type { Opportunity, AsciOpportunityModel } from "@/types/opportunities"
import { addApplicationRecord } from "@/lib/application-tracker/tracker-store"
import type { ApplicationTrackingStatus } from "@/lib/application-tracker/types"

const SAVED_OPPORTUNITIES_KEY = "asci_saved_opportunities_v1"
const DISMISSED_OPPORTUNITIES_KEY = "asci_dismissed_opportunities_v1"
const APPLIED_OPPORTUNITIES_KEY = "asci_applied_opportunities_v1"

const inMemorySavedIds = new Set<string>()
const inMemoryDismissedIds = new Set<string>()
const inMemoryAppliedIds = new Set<string>()

export interface OpportunityUserActionsState {
  savedIds: string[]
  dismissedIds: string[]
  appliedIds: string[]
}

export class OpportunityUserActions {
  /**
   * Reads saved opportunity IDs from storage.
   */
  public static getSavedIds(): string[] {
    if (typeof window === "undefined") return Array.from(inMemorySavedIds)
    try {
      const data = localStorage.getItem(SAVED_OPPORTUNITIES_KEY)
      return data ? JSON.parse(data) : Array.from(inMemorySavedIds)
    } catch {
      return Array.from(inMemorySavedIds)
    }
  }

  /**
   * Reads dismissed opportunity IDs from storage.
   */
  public static getDismissedIds(): string[] {
    if (typeof window === "undefined") return Array.from(inMemoryDismissedIds)
    try {
      const data = localStorage.getItem(DISMISSED_OPPORTUNITIES_KEY)
      return data ? JSON.parse(data) : Array.from(inMemoryDismissedIds)
    } catch {
      return Array.from(inMemoryDismissedIds)
    }
  }

  /**
   * Reads applied opportunity IDs from storage.
   */
  public static getAppliedIds(): string[] {
    if (typeof window === "undefined") return Array.from(inMemoryAppliedIds)
    try {
      const data = localStorage.getItem(APPLIED_OPPORTUNITIES_KEY)
      return data ? JSON.parse(data) : Array.from(inMemoryAppliedIds)
    } catch {
      return Array.from(inMemoryAppliedIds)
    }
  }

  /**
   * Action 1: Toggle save/bookmark state for an opportunity.
   */
  public static toggleSave(oppId: string): boolean {
    const saved = this.getSavedIds()
    let isSaved = false

    const set = new Set(saved)
    if (set.has(oppId)) {
      set.delete(oppId)
      inMemorySavedIds.delete(oppId)
      isSaved = false
    } else {
      set.add(oppId)
      inMemorySavedIds.add(oppId)
      isSaved = true
    }

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(SAVED_OPPORTUNITIES_KEY, JSON.stringify(Array.from(set)))
        window.dispatchEvent(
          new CustomEvent("asci_opportunity_action", {
            detail: { action: "save", opportunityId: oppId, isSaved },
          })
        )
      } catch {
        // storage error
      }
    }

    return isSaved
  }

  /**
   * Action 2: Dismiss an opportunity (removes from active feeds and recommendations).
   */
  public static dismiss(oppId: string): void {
    if (typeof window === "undefined") return
    const dismissed = new Set(this.getDismissedIds())
    dismissed.add(oppId)

    try {
      localStorage.setItem(DISMISSED_OPPORTUNITIES_KEY, JSON.stringify(Array.from(dismissed)))
      window.dispatchEvent(
        new CustomEvent("asci_opportunity_action", {
          detail: { action: "dismiss", opportunityId: oppId },
        })
      )
    } catch {
      // storage error
    }
  }

  /**
   * Action 3: Record apply action.
   */
  public static recordApply(opp: Opportunity | AsciOpportunityModel): void {
    if (typeof window === "undefined") return
    const applied = new Set(this.getAppliedIds())
    applied.add(opp.id)

    try {
      localStorage.setItem(APPLIED_OPPORTUNITIES_KEY, JSON.stringify(Array.from(applied)))
      window.dispatchEvent(
        new CustomEvent("asci_opportunity_action", {
          detail: { action: "apply", opportunityId: opp.id },
        })
      )
    } catch {
      // storage error
    }
  }

  /**
   * Action 4: Track opportunity in Application Tracker with status & custom notes.
   */
  public static trackApplication(
    opp: Opportunity | AsciOpportunityModel,
    status: ApplicationTrackingStatus = "Applied",
    notes: string = ""
  ): string {
    const orgName =
      "organization" in opp ? opp.organization : (opp.organizer?.name || opp.company?.name || "Organization")
    const appUrl =
      "application_url" in opp ? opp.application_url : (opp.registration_url || opp.source_url || "")
    const sourceName =
      "source" in opp
        ? (typeof opp.source === "string" ? opp.source : opp.source?.name || "Direct")
        : "Direct"

    const newApp = addApplicationRecord({
      opportunityId: opp.id,
      company: orgName,
      role: opp.title,
      source: sourceName,
      location: opp.location || "Remote",
      status,
      notes: notes || `Discovered on ASCI Academy via ${sourceName}.`,
      next_action: status === "Applied" ? "Await recruiter screening response" : "Complete preparation steps",
      next_action_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    })

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("asci_opportunity_action", {
          detail: { action: "track", opportunityId: opp.id, applicationId: newApp.id, status },
        })
      )
    }

    return newApp.id
  }

  /**
   * Action 5: Share opportunity via Web Share API or clipboard copy.
   */
  public static async share(opp: Opportunity | AsciOpportunityModel): Promise<{ shared: boolean; text: string }> {
    const url = typeof window !== "undefined" ? `${window.location.origin}/opportunities/${opp.id}` : ""
    const shareData = {
      title: `${opp.title} | ASCI Academy`,
      text: `Check out this opportunity: ${opp.title}`,
      url,
    }

    if (typeof navigator !== "undefined" && navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData)
        return { shared: true, text: "Shared successfully" }
      } catch (err: any) {
        if (err.name === "AbortError") {
          return { shared: false, text: "Share cancelled" }
        }
      }
    }

    // Fallback: copy to clipboard
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(url)
        return { shared: true, text: "Opportunity link copied to clipboard!" }
      } catch {
        return { shared: false, text: "Could not copy link" }
      }
    }

    return { shared: false, text: "Sharing unavailable" }
  }

  /**
   * Action 6: Get tailored prepare URL for an opportunity.
   */
  public static getPrepareUrl(oppId: string): string {
    return `/career?prepare=${encodeURIComponent(oppId)}`
  }
}
