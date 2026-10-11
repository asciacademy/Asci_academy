"use client"

import React, { useState } from "react"
import type { MergeReviewRecord } from "@/lib/intelligence/deduplication/types"
import { Check, X, Clock, ExternalLink, ShieldAlert, GitMerge, ArrowRight } from "lucide-react"

interface OpportunityMergeCardProps {
  review: MergeReviewRecord
  onResolve?: (decision: "merge" | "keep_separate" | "review_later", notes?: string) => Promise<void>
}

export function OpportunityMergeCard({ review, onResolve }: OpportunityMergeCardProps) {
  const [loading, setLoading] = useState(false)
  const [notes, setNotes] = useState("")
  const [resolvedStatus, setResolvedStatus] = useState<string | null>(null)

  const handleDecision = async (decision: "merge" | "keep_separate" | "review_later") => {
    if (loading) return
    setLoading(true)
    try {
      if (onResolve) {
        await onResolve(decision, notes)
      }
      setResolvedStatus(decision)
    } catch (err) {
      console.error("Failed to resolve review:", err)
    } finally {
      setLoading(false)
    }
  }

  if (resolvedStatus) {
    return (
      <div className="p-5 rounded-2xl border border-primary/30 bg-primary/10 text-primary text-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Check className="w-5 h-5 text-primary" />
          <span>
            Resolved as <strong>{resolvedStatus === "merge" ? "Merged" : resolvedStatus === "keep_separate" ? "Kept Separate" : "Deferred"}</strong>.
          </span>
        </div>
      </div>
    )
  }

  const candidatePayload = review.candidatePayload || {}
  const matchPercent = Math.round(review.similarityScore * 100)

  return (
    <div className="rounded-2xl border border-border bg-card/90 backdrop-blur-xl p-6 shadow-2xl transition-all duration-300 hover:border-primary/30">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-border/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <GitMerge className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                Possible Duplicate
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                {matchPercent}% Multi-Signal Match
              </span>
            </div>
            <h4 className="text-sm font-medium text-foreground mt-1">
              Entity Resolution Triage
            </h4>
          </div>
        </div>

        {/* Signal Breakdown Badges */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
          <span className="px-2 py-0.5 rounded bg-secondary text-foreground">
            Title: {Math.round((review.signalScores?.titleScore || 0) * 100)}%
          </span>
          <span className="px-2 py-0.5 rounded bg-secondary text-foreground">
            Organizer: {Math.round((review.signalScores?.organizerScore || 0) * 100)}%
          </span>
          <span className="px-2 py-0.5 rounded bg-secondary text-foreground">
            Dates: {Math.round((review.signalScores?.datesScore || 0) * 100)}%
          </span>
          <span className="px-2 py-0.5 rounded bg-secondary text-foreground">
            Prize: {Math.round((review.signalScores?.prizeScore || 0) * 100)}%
          </span>
        </div>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
        {/* Primary Opportunity (Canonical) */}
        <div className="p-4 rounded-xl bg-secondary/30 border border-border/40 flex flex-col justify-between">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
              <span>Canonical Opportunity (Primary)</span>
            </div>
            <h3 className="text-base font-semibold text-foreground leading-snug">
              {review.primaryOpportunityTitle || "Primary ASCI Opportunity"}
            </h3>
            <p className="text-xs text-muted-foreground mt-2 line-clamp-3">
              Canonical ID: <code className="text-foreground">{review.primaryOpportunityId}</code>
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-border/40 text-xs text-muted-foreground space-y-1.5 font-mono">
            <div>Status: <span className="text-primary">Active Canonical</span></div>
          </div>
        </div>

        {/* Candidate Opportunity (Discovered Source) */}
        <div className="p-4 rounded-xl bg-secondary/30 border border-border/40 flex flex-col justify-between">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-amber-400 mb-2 flex items-center justify-between">
              <span>Discovered Candidate Source</span>
              {review.candidateSourceUrl && review.candidateSourceUrl !== "N/A" && (
                <a
                  href={review.candidateSourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-[11px]"
                >
                  Source Link <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <h3 className="text-base font-semibold text-foreground leading-snug">
              {review.candidateTitle}
            </h3>
            <p className="text-xs text-muted-foreground mt-2 line-clamp-3">
              {(candidatePayload as any)?.description || "No description provided in raw discovery payload."}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-border/40 text-xs text-muted-foreground space-y-1.5 font-mono">
            <div>
              Organizer: <span className="text-foreground">{(candidatePayload as any)?.organizerName || (candidatePayload as any)?.organization || "N/A"}</span>
            </div>
            <div>
              Prize: <span className="text-foreground">{(candidatePayload as any)?.prizePool ? `₹${(candidatePayload as any).prizePool.toLocaleString()}` : "N/A"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Notes & Decision Actions */}
      <div className="pt-4 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add optional reviewer notes..."
          className="w-full sm:w-80 px-3 py-2 text-xs rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
        />

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          {/* [Review Later] */}
          <button
            type="button"
            disabled={loading}
            onClick={() => handleDecision("review_later")}
            className="px-3.5 py-2 rounded-xl text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors flex items-center gap-1.5"
          >
            <Clock className="w-3.5 h-3.5" />
            Review Later
          </button>

          {/* [Keep Separate] */}
          <button
            type="button"
            disabled={loading}
            onClick={() => handleDecision("keep_separate")}
            className="px-4 py-2 rounded-xl text-xs font-medium text-foreground bg-secondary hover:bg-secondary/80 border border-border transition-colors flex items-center gap-1.5"
          >
            <X className="w-3.5 h-3.5 text-muted-foreground" />
            Keep Separate
          </button>

          {/* [Merge] */}
          <button
            type="button"
            disabled={loading}
            onClick={() => handleDecision("merge")}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-primary-foreground bg-primary hover:bg-primary-active transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <GitMerge className="w-3.5 h-3.5" />
            Merge Into Canonical
          </button>
        </div>
      </div>
    </div>
  )
}
