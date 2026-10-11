"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Clock,
  ArrowRight,
  HelpCircle,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  CheckCircle,
  EyeOff,
  MoreHorizontal,
  Zap,
} from "lucide-react"
import type { AdaptiveRecommendation, FeedbackAction } from "@/lib/adaptive-dashboard/types"
import { AdaptiveFeedbackStore } from "@/lib/adaptive-dashboard/feedback-store"
import { WhyAmISeeingThisModal } from "./why-am-i-seeing-this-modal"

interface AdaptiveRecommendationCardProps {
  recommendation: AdaptiveRecommendation
  onFeedbackAction?: (action: FeedbackAction, recId: string) => void
  ctaOverride?: string
}

export function AdaptiveRecommendationCard({
  recommendation,
  onFeedbackAction,
  ctaOverride,
}: AdaptiveRecommendationCardProps) {
  const [isWhyModalOpen, setIsWhyModalOpen] = useState(false)
  const [showFeedbackMenu, setShowFeedbackMenu] = useState(false)
  const [activeFeedback, setActiveFeedback] = useState<FeedbackAction | null>(() =>
    AdaptiveFeedbackStore.getFeedbackForItem(recommendation.id)
  )

  const handleFeedback = (action: FeedbackAction) => {
    setActiveFeedback(action)
    AdaptiveFeedbackStore.recordFeedback(
      recommendation.id,
      recommendation.type,
      recommendation.title,
      action,
      recommendation.topic
    )
    setShowFeedbackMenu(false)
    if (onFeedbackAction) {
      onFeedbackAction(action, recommendation.id)
    }
  }

  const badgeTypeLabel =
    recommendation.type === "project"
      ? "Capstone Project"
      : recommendation.type === "practice"
      ? "Algorithmic Challenge"
      : recommendation.type === "opportunity"
      ? "Verified Opening"
      : recommendation.type === "application"
      ? "Application Milestone"
      : "Milestone Course"

  return (
    <>
      <article
        aria-label={`${badgeTypeLabel}: ${recommendation.title}`}
        className="p-5 rounded-2xl border border-border/80 bg-card hover:border-foreground/20 transition-all flex flex-col justify-between gap-4 shadow-2xs relative group"
      >
        {/* Top Control Bar: Why Am I Seeing This? + Feedback Menu */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium uppercase bg-secondary text-foreground border border-border/60">
              {badgeTypeLabel}
            </span>
            <span className="text-[11px] font-mono text-muted-foreground">
              {recommendation.matchScore}% Match
            </span>
            {recommendation.urgencyBadge && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                {recommendation.urgencyBadge}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {/* Why Am I Seeing This button */}
            <button
              type="button"
              onClick={() => setIsWhyModalOpen(true)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-border/60 bg-secondary/40 hover:bg-secondary text-[11px] font-mono text-muted-foreground hover:text-foreground transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-primary outline-none"
              title="Explain recommendation"
              aria-label="Why am I seeing this?"
            >
              <HelpCircle className="w-3.5 h-3.5 text-primary" />
              <span className="hidden sm:inline">Why this?</span>
            </button>

            {/* Feedback Menu Button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowFeedbackMenu((prev) => !prev)}
                className={`p-1.5 rounded-lg border transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-primary outline-none ${
                  activeFeedback
                    ? "bg-primary/10 text-primary border-primary/30"
                    : "border-border/60 bg-secondary/40 text-muted-foreground hover:text-foreground"
                }`}
                title="Feedback on this recommendation"
                aria-label="Feedback options"
                aria-expanded={showFeedbackMenu}
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
              </button>

              {/* Feedback Dropdown */}
              {showFeedbackMenu && (
                <div
                  className="absolute right-0 top-full mt-1.5 w-44 rounded-xl border border-border bg-card p-1.5 shadow-lg z-20 space-y-0.5 text-xs font-mono animate-in fade-in zoom-in-95 duration-100"
                  role="menu"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleFeedback("Useful")}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-secondary text-left text-foreground cursor-pointer transition-colors"
                  >
                    <ThumbsUp className="w-3.5 h-3.5 text-primary" />
                    <span>Useful</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleFeedback("Save")}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-secondary text-left text-foreground cursor-pointer transition-colors"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-primary" />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleFeedback("Already know this")}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-secondary text-left text-foreground cursor-pointer transition-colors"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-500" />
                    <span>Already know this</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleFeedback("Not relevant")}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-secondary text-left text-foreground cursor-pointer transition-colors"
                  >
                    <ThumbsDown className="w-3.5 h-3.5 text-amber-500" />
                    <span>Not relevant</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleFeedback("Not interested")}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-secondary text-left text-destructive cursor-pointer transition-colors"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Not interested</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-2">
          <h3 className="text-base font-sans font-medium text-foreground leading-snug">
            {recommendation.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {recommendation.subtitle}
          </p>

          {/* Quick Grounded Reason */}
          <div className="p-2.5 rounded-xl bg-secondary/30 border border-border/40 space-y-1 text-[11px] font-mono">
            <p className="text-muted-foreground">
              <span className="text-primary font-medium">Why: </span>
              {recommendation.whyAmISeeingThis.primaryReason}
            </p>
          </div>
        </div>

        {/* Bottom CTA & Time Estimate */}
        <div className="flex items-center justify-between pt-2 border-t border-border/40">
          <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-primary" />
            ~{recommendation.estimatedMinutes} min
          </span>
          <Link
            href={recommendation.actionHref}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold shadow-xs transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 outline-none"
          >
            <span>{ctaOverride || recommendation.actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </article>

      {/* Explanation Modal */}
      <WhyAmISeeingThisModal
        isOpen={isWhyModalOpen}
        onClose={() => setIsWhyModalOpen(false)}
        recommendation={recommendation}
      />
    </>
  )
}
