"use client"

import React from "react"
import { X, Sparkles, CheckCircle2, AlertCircle, Clock, Zap, Target } from "lucide-react"
import type { AdaptiveRecommendation, ExplainabilityBreakdown } from "@/lib/adaptive-dashboard/types"

interface WhyAmISeeingThisModalProps {
  isOpen: boolean
  onClose: () => void
  recommendation: AdaptiveRecommendation | null
}

export function WhyAmISeeingThisModal({
  isOpen,
  onClose,
  recommendation,
}: WhyAmISeeingThisModalProps) {
  if (!isOpen || !recommendation) return null

  const why = recommendation.whyAmISeeingThis

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="why-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-border/90 bg-card p-6 shadow-xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border/50 pb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="why-modal-title"
                className="text-base font-sans font-medium text-foreground tracking-tight truncate"
              >
                Why am I seeing this?
              </h2>
              <p className="text-xs text-muted-foreground font-mono truncate">
                {recommendation.title}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-border/60 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-primary outline-none"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Primary Grounded Rationale */}
        <div className="p-3.5 rounded-xl bg-secondary/40 border border-border/60 space-y-1">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary block">
            Primary Signal
          </span>
          <p className="text-sm font-medium text-foreground leading-relaxed">
            {why.primaryReason}
          </p>
        </div>

        {/* 3-Point Causal Breakdown */}
        <div className="space-y-2.5">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
            Adaptive Factors:
          </span>
          <ul className="space-y-2">
            {why.reasonsList.map((reason, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs text-foreground/90 font-mono leading-relaxed"
              >
                <div className="w-5 h-5 rounded-full bg-primary/10 text-primary dark:text-sky-400 flex items-center justify-center shrink-0 mt-0.5 border border-primary/20 text-[11px] font-bold">
                  {idx + 1}
                </div>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Signals Used */}
        {why.signalsUsed.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-border/40">
            <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider block">
              Active Signals:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {why.signalsUsed.map((sig, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-secondary text-foreground/80 border border-border/60"
                >
                  {sig}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Multipliers & Transparency Badges */}
        {(why.recencyBoost || why.deadlineUrgency || why.practiceMomentum) && (
          <div className="space-y-1.5 pt-2 border-t border-border/40 text-[11px] font-mono">
            {why.recencyBoost && (
              <div className="flex items-center gap-1.5 text-primary dark:text-sky-400">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>{why.recencyBoost}</span>
              </div>
            )}
            {why.deadlineUrgency && (
              <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{why.deadlineUrgency}</span>
              </div>
            )}
            {why.practiceMomentum && (
              <div className="flex items-center gap-1.5 text-primary">
                <Target className="w-3.5 h-3.5 shrink-0" />
                <span>{why.practiceMomentum}</span>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-border/50 flex items-center justify-between">
          <span className="text-[11px] font-mono text-muted-foreground">
            Dynamic Score: <strong className="text-foreground">{why.calculatedScore}</strong> pts
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-mono font-medium transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-primary outline-none"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
