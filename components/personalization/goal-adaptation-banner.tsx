"use client"

import React, { useState, useEffect } from "react"
import { Sparkles, ArrowRight, X, Check, BrainCircuit } from "lucide-react"
import type { SuggestedGoalShift } from "@/lib/personalization/types"
import {
  getPersonalizationState,
  confirmSuggestedGoalShift,
  dismissSuggestedGoalShift,
  PERSONALIZATION_EVENT_NAME,
} from "@/lib/personalization/store"

export interface GoalAdaptationBannerProps {
  className?: string
  onGoalUpdated?: (newGoal: string) => void
}

export function GoalAdaptationBanner({
  className = "",
  onGoalUpdated,
}: GoalAdaptationBannerProps) {
  const [shift, setShift] = useState<SuggestedGoalShift | null>(null)
  const [dismissedLocally, setDismissedLocally] = useState(false)

  useEffect(() => {
    const checkState = () => {
      const state = getPersonalizationState()
      setShift(state.affinities.suggestedGoalShift)
    }

    checkState()
    window.addEventListener(PERSONALIZATION_EVENT_NAME, checkState)
    return () => window.removeEventListener(PERSONALIZATION_EVENT_NAME, checkState)
  }, [])

  if (!shift || dismissedLocally) return null

  const handleConfirm = () => {
    confirmSuggestedGoalShift(shift.suggestedGoal)
    setDismissedLocally(true)
    if (onGoalUpdated) {
      onGoalUpdated(shift.suggestedGoal)
    }
  }

  const handleDismiss = () => {
    dismissSuggestedGoalShift()
    setDismissedLocally(true)
  }

  return (
    <div
      role="alert"
      className={`rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/15 via-secondary/50 to-primary/10 p-4 sm:p-5 shadow-sm transition-all duration-300 animate-in fade-in-50 ${className}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left: Explanation */}
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-primary text-primary-foreground shrink-0 mt-0.5 shadow-2xs">
            <BrainCircuit className="w-5 h-5" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20">
                Continuous Personalization Signal
              </span>
              <span className="text-xs text-muted-foreground">• Confirmation Required</span>
            </div>

            <p className="text-xs sm:text-sm font-medium text-foreground leading-relaxed">
              We noticed you&apos;ve been actively engaging with{" "}
              <strong className="text-primary font-semibold">{shift.suggestedGoal}</strong> opportunities and
              coursework while bypassing{" "}
              <span className="line-through text-muted-foreground">{shift.currentGoal}</span>.
            </p>

            <p className="text-[11px] text-muted-foreground">
              Would you like to update your primary target career role to{" "}
              <strong className="text-foreground">{shift.suggestedGoal}</strong>? ASCI never permanently changes your
              career goal without your explicit consent.
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
          <button
            type="button"
            onClick={handleDismiss}
            className="px-3.5 py-1.5 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          >
            Keep {shift.currentGoal}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold cursor-pointer shadow-xs transition-colors"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Update to {shift.suggestedGoal}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
