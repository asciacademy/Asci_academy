"use client"

import React, { useState, useRef, useEffect } from "react"
import {
  MoreHorizontal,
  ThumbsDown,
  Check,
  Ban,
  Clock,
  Briefcase,
  TrendingDown,
  Navigation,
  XCircle,
} from "lucide-react"
import type { RecommendationFeedbackReason } from "@/lib/personalization/types"
import { ALL_FEEDBACK_REASONS } from "@/lib/personalization/types"
import { recordRecommendationFeedback } from "@/lib/personalization/store"

export interface RecommendationFeedbackMenuProps {
  opportunityId: string
  opportunityTitle: string
  company: string
  role: string
  category?: string
  onFeedbackGiven?: (reason: RecommendationFeedbackReason) => void
  className?: string
}

const FEEDBACK_ICONS: Record<RecommendationFeedbackReason, React.ReactNode> = {
  "Not interested": <Ban className="w-3.5 h-3.5 text-muted-foreground" />,
  "Not relevant": <XCircle className="w-3.5 h-3.5 text-muted-foreground" />,
  "Already applied": <Check className="w-3.5 h-3.5 text-primary" />,
  "Wrong role": <Briefcase className="w-3.5 h-3.5 text-amber-500" />,
  "Too advanced": <TrendingDown className="w-3.5 h-3.5 text-sky-500" />,
  "Too far away": <Navigation className="w-3.5 h-3.5 text-violet-500" />,
}

export function RecommendationFeedbackMenu({
  opportunityId,
  opportunityTitle,
  company,
  role,
  category,
  onFeedbackGiven,
  className = "",
}: RecommendationFeedbackMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [submittedReason, setSubmittedReason] = useState<RecommendationFeedbackReason | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const handleSelectReason = (reason: RecommendationFeedbackReason) => {
    recordRecommendationFeedback({
      opportunityId,
      opportunityTitle,
      company,
      role,
      category,
      reason,
    })
    setSubmittedReason(reason)
    setIsOpen(false)
    if (onFeedbackGiven) {
      onFeedbackGiven(reason)
    }
  }

  if (submittedReason) {
    return (
      <span className="text-[11px] font-mono text-muted-foreground bg-secondary/80 px-2 py-1 rounded-lg flex items-center gap-1">
        <Check className="w-3 h-3 text-primary" />
        <span>Feedback saved</span>
      </span>
    )
  }

  return (
    <div className={`relative inline-block text-left ${className}`} ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        title="Give feedback on this recommendation"
        aria-label="Give feedback on recommendation"
        className="p-1.5 rounded-lg border border-border/80 hover:border-border hover:bg-secondary/70 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
      >
        <ThumbsDown className="w-3.5 h-3.5" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-48 rounded-2xl border border-border bg-card p-1.5 shadow-xl z-40 text-xs animate-in fade-in-50 zoom-in-95">
          <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold border-b border-border/60 mb-1">
            Improve Recommendations
          </div>

          <div className="space-y-0.5">
            {ALL_FEEDBACK_REASONS.map((reason) => (
              <button
                key={reason}
                type="button"
                onClick={() => handleSelectReason(reason)}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-secondary text-foreground text-left transition-colors cursor-pointer"
              >
                {FEEDBACK_ICONS[reason]}
                <span>{reason}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
