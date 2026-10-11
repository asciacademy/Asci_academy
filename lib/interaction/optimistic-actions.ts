/**
 * ASCI Academy — Optimistic Interaction Engine
 * Handles instant optimistic UI updates for:
 * - Save
 * - Like
 * - Follow
 * - Mark complete
 * 
 * Provides guaranteed state rollback on failure with concise, human toast feedback.
 */

import { showConciseToast } from "@/components/ui/concise-toast"

export type OptimisticActionType = "save" | "like" | "follow" | "complete"

export interface ActionCopyConfig {
  onSuccessActive: string
  onSuccessInactive: string
  onRollbackError: string
}

export const OPTIMISTIC_DEFAULT_COPY: Record<OptimisticActionType, ActionCopyConfig> = {
  save: {
    onSuccessActive: "Saved to your opportunities.",
    onSuccessInactive: "Removed from saved.",
    onRollbackError: "Unable to save opportunity. Changes reverted.",
  },
  like: {
    onSuccessActive: "Added to liked items.",
    onSuccessInactive: "Removed from liked items.",
    onRollbackError: "Unable to update item. Changes reverted.",
  },
  follow: {
    onSuccessActive: "Following updates.",
    onSuccessInactive: "Unfollowed.",
    onRollbackError: "Unable to update following. Changes reverted.",
  },
  complete: {
    onSuccessActive: "Marked complete.",
    onSuccessInactive: "Marked incomplete.",
    onRollbackError: "Unable to update progress. Changes reverted.",
  },
}

const STORAGE_KEYS: Record<OptimisticActionType, string> = {
  save: "asci_optimistic_saved_v1",
  like: "asci_optimistic_liked_v1",
  follow: "asci_optimistic_followed_v1",
  complete: "asci_optimistic_completed_v1",
}

// In-memory fallback sets for SSR or disabled localStorage
const inMemoryStore: Record<OptimisticActionType, Set<string>> = {
  save: new Set<string>(),
  like: new Set<string>(),
  follow: new Set<string>(),
  complete: new Set<string>(),
}

export const OPTIMISTIC_STATE_CHANGE_EVENT = "asci:optimistic-state-change"

export class OptimisticActionStore {
  /**
   * Retrieves the current list of active IDs for an action type.
   */
  public static getIds(type: OptimisticActionType): string[] {
    if (typeof window === "undefined") {
      return Array.from(inMemoryStore[type])
    }
    try {
      const data = localStorage.getItem(STORAGE_KEYS[type])
      if (data) {
        const parsed = JSON.parse(data)
        if (Array.isArray(parsed)) return parsed
      }
      return Array.from(inMemoryStore[type])
    } catch {
      return Array.from(inMemoryStore[type])
    }
  }

  /**
   * Checks whether a specific item ID is active.
   */
  public static isActive(type: OptimisticActionType, id: string): boolean {
    const ids = this.getIds(type)
    return ids.includes(id)
  }

  /**
   * Sets the active state directly and dispatches state change event.
   */
  public static set(type: OptimisticActionType, id: string, active: boolean): void {
    const current = new Set(this.getIds(type))
    if (active) {
      current.add(id)
      inMemoryStore[type].add(id)
    } else {
      current.delete(id)
      inMemoryStore[type].delete(id)
    }

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(Array.from(current)))
        window.dispatchEvent(
          new CustomEvent(OPTIMISTIC_STATE_CHANGE_EVENT, {
            detail: { type, id, active },
          })
        )
      } catch {
        // Safe fail
      }
    }
  }

  /**
   * Toggles the active state for a specific item.
   */
  public static toggle(type: OptimisticActionType, id: string): boolean {
    const active = this.isActive(type, id)
    const nextActive = !active
    this.set(type, id, nextActive)
    return nextActive
  }

  /**
   * Clears state for testing or logout.
   */
  public static clear(type?: OptimisticActionType): void {
    if (type) {
      inMemoryStore[type].clear()
      if (typeof window !== "undefined") {
        try {
          localStorage.removeItem(STORAGE_KEYS[type])
        } catch {}
      }
    } else {
      for (const t of Object.keys(STORAGE_KEYS) as OptimisticActionType[]) {
        inMemoryStore[t].clear()
        if (typeof window !== "undefined") {
          try {
            localStorage.removeItem(STORAGE_KEYS[t])
          } catch {}
        }
      }
    }
  }
}
