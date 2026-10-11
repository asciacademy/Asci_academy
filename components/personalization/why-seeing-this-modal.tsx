"use client"

import React from "react"
import {
  X,
  Sparkles,
  Target,
  GraduationCap,
  Code2,
  MapPin,
  SlidersHorizontal,
  TrendingUp,
  Info,
  CheckCircle2,
} from "lucide-react"
import type { WhySeeingThisDetail } from "@/lib/personalization/types"

export interface WhySeeingThisModalProps {
  isOpen: boolean
  onClose: () => void
  onOpenPreferences: () => void
  details: WhySeeingThisDetail | null
  opportunityTitle: string
}

export function WhySeeingThisModal({
  isOpen,
  onClose,
  onOpenPreferences,
  details,
  opportunityTitle,
}: WhySeeingThisModalProps) {
  if (!isOpen || !details) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="why-seeing-this-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in-50"
    >
      <div className="w-full max-w-xl bg-card border border-border rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary border border-primary/20">
              <Sparkles className="w-3 h-3" />
              <span>Transparent AI Personalization</span>
            </div>
            <h3 id="why-seeing-this-title" className="text-xl font-sans font-bold font-normal text-foreground">
              Why am I seeing this?
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-1">
              For: <span className="font-semibold text-foreground">{opportunityTitle}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl border border-border hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Primary Explanation Box */}
        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary">
            <Info className="w-3.5 h-3.5" />
            <span>Primary Recommendation Signal</span>
          </div>
          <blockquote className="text-sm font-medium text-foreground leading-relaxed italic border-l-2 border-primary pl-3">
            &ldquo;{details.primaryReason}&rdquo;
          </blockquote>
        </div>

        {/* Transparent Triggers Breakdown */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
            Contributing Factors
          </h4>

          <div className="space-y-2.5">
            {details.triggers.map((trigger: any, idx: number) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-border bg-card/60 flex items-start gap-3 hover:border-primary/30 transition-colors"
              >
                <div className="p-2 rounded-lg bg-secondary text-primary shrink-0 mt-0.5">
                  {trigger.type === "target_role" && <Target className="w-4 h-4" />}
                  {trigger.type === "course_completed" && <GraduationCap className="w-4 h-4" />}
                  {trigger.type === "dsa_activity" && <Code2 className="w-4 h-4" />}
                  {trigger.type === "behavior_adaptation" && <TrendingUp className="w-4 h-4" />}
                  {trigger.type === "location" && <MapPin className="w-4 h-4" />}
                  {!["target_role", "course_completed", "dsa_activity", "behavior_adaptation", "location"].includes(
                    trigger.type
                  ) && <CheckCircle2 className="w-4 h-4" />}
                </div>

                <div className="space-y-0.5 text-xs">
                  <div className="font-semibold text-foreground">{trigger.title}</div>
                  <div className="text-muted-foreground leading-relaxed">{trigger.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Note */}
        <div className="p-3 rounded-xl bg-secondary/50 border border-border/60 text-[11px] text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">ASCI Privacy Commitment:</span> We only personalize based on
          your active career goals, completed courses, projects, and learning behaviors. We never infer sensitive
          demographic or personal attributes.
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-border">
          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenPreferences()
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-foreground cursor-pointer transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
            <span>Update my preferences</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold cursor-pointer shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
