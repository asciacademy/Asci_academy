"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import {
  OptimisticActionStore,
  OPTIMISTIC_DEFAULT_COPY,
  OPTIMISTIC_STATE_CHANGE_EVENT,
  type OptimisticActionType,
} from "./optimistic-actions"
import { showConciseToast } from "@/components/ui/concise-toast"

export interface UseOptimisticToggleOptions {
  id: string
  type: OptimisticActionType
  initialActive?: boolean
  onAsyncMutation?: (nextActive: boolean) => Promise<void>
  customSuccessToast?: {
    on?: string
    off?: string
  }
  customRollbackToast?: string
  suppressToast?: boolean
  onSuccess?: (nextActive: boolean) => void
  onError?: (error: unknown, rolledBackState: boolean) => void
}

export interface UseOptimisticToggleReturn {
  isActive: boolean
  isPending: boolean
  hasError: boolean
  isRollback: boolean
  status: "idle" | "loading" | "success" | "error"
  toggle: () => Promise<boolean>
  retry: () => Promise<boolean>
  setActive: (active: boolean) => void
}

/**
 * Hook for optimistic toggles (Save, Like, Follow, Mark Complete).
 * Instantly transitions UI, provides rollback on rejection, and emits concise human feedback.
 */
export function useOptimisticToggle({
  id,
  type,
  initialActive,
  onAsyncMutation,
  customSuccessToast,
  customRollbackToast,
  suppressToast = false,
  onSuccess,
  onError,
}: UseOptimisticToggleOptions): UseOptimisticToggleReturn {
  const [isActive, setIsActive] = useState<boolean>(() => {
    if (typeof initialActive === "boolean") return initialActive
    return OptimisticActionStore.isActive(type, id)
  })

  const [isPending, setIsPending] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isRollback, setIsRollback] = useState(false)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  // Keep ref of onAsyncMutation to avoid stale closures
  const mutationRef = useRef(onAsyncMutation)
  useEffect(() => {
    mutationRef.current = onAsyncMutation
  }, [onAsyncMutation])

  // Sync when initialActive changes from parent
  const [prevInitialActive, setPrevInitialActive] = useState(initialActive)
  if (initialActive !== prevInitialActive) {
    setPrevInitialActive(initialActive)
    if (typeof initialActive === "boolean") {
      setIsActive(initialActive)
    }
  }

  // Sync with global store changes across other components
  useEffect(() => {
    const handleGlobalChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ type: OptimisticActionType; id: string; active: boolean }>
      if (customEvent.detail && customEvent.detail.type === type && customEvent.detail.id === id) {
        setIsActive(customEvent.detail.active)
      }
    }

    if (typeof window !== "undefined") {
      window.addEventListener(OPTIMISTIC_STATE_CHANGE_EVENT, handleGlobalChange)
      return () => window.removeEventListener(OPTIMISTIC_STATE_CHANGE_EVENT, handleGlobalChange)
    }
  }, [type, id])

  const executeToggle = useCallback(
    async (targetNextState?: boolean): Promise<boolean> => {
      const previousState = isActive
      const nextState = typeof targetNextState === "boolean" ? targetNextState : !previousState

      // 1. Instant optimistic update
      setIsActive(nextState)
      OptimisticActionStore.set(type, id, nextState)
      setIsPending(true)
      setHasError(false)
      setIsRollback(false)
      setStatus("loading")

      // 2. Concise human feedback on trigger
      if (!suppressToast) {
        const copyConfig = OPTIMISTIC_DEFAULT_COPY[type]
        const message = nextState
          ? customSuccessToast?.on || copyConfig.onSuccessActive
          : customSuccessToast?.off || copyConfig.onSuccessInactive
        showConciseToast(message, "success")
      }

      // 3. Async persistence with guaranteed rollback
      try {
        if (mutationRef.current) {
          await mutationRef.current(nextState)
        }
        setIsPending(false)
        setStatus("success")
        if (onSuccess) onSuccess(nextState)
        return nextState
      } catch (err) {
        // Rollback to previous state
        setIsActive(previousState)
        OptimisticActionStore.set(type, id, previousState)
        setIsPending(false)
        setHasError(true)
        setIsRollback(true)
        setStatus("error")

        const rollbackMessage =
          customRollbackToast || OPTIMISTIC_DEFAULT_COPY[type].onRollbackError
        showConciseToast(rollbackMessage, "error")

        if (onError) onError(err, previousState)
        return previousState
      }
    },
    [isActive, type, id, suppressToast, customSuccessToast, customRollbackToast, onSuccess, onError]
  )

  const toggle = useCallback(() => executeToggle(), [executeToggle])

  const retry = useCallback(() => {
    // Retry attempts to apply the opposite of current state (i.e. the one that failed)
    return executeToggle(!isActive)
  }, [executeToggle, isActive])

  const setExplicitActive = useCallback(
    (active: boolean) => {
      setIsActive(active)
      OptimisticActionStore.set(type, id, active)
    },
    [type, id]
  )

  return {
    isActive,
    isPending,
    hasError,
    isRollback,
    status,
    toggle,
    retry,
    setActive: setExplicitActive,
  }
}
