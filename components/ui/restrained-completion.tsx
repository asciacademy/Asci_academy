"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { CheckCircle2, ArrowRight, ShieldCheck, X, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

export type CompletionType = "milestone" | "lesson" | "challenge"

export interface RestrainedCompletionProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  type?: CompletionType
  title?: string
  skillEvidence: string
  nextItem?: {
    label?: string
    title: string
    href?: string
    onClick?: () => void
  }
  onContinue?: () => void
  className?: string
}

/**
 * Restrained Completion Modal
 * Replaces noisy confetti cannons with calm, dignified editorial confirmation.
 * Exactly adheres to Phase 10 specs:
 *   Milestone complete
 *   * skill evidence
 *   Next: Model Evaluation
 */
export function RestrainedCompletionModal({
  open,
  onOpenChange,
  type = "milestone",
  title,
  skillEvidence,
  nextItem,
  onContinue,
  className,
}: RestrainedCompletionProps) {
  // Listen for Escape key
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onOpenChange])

  if (!open) return null

  const resolvedTitle =
    title ||
    (type === "milestone"
      ? "Milestone complete"
      : type === "lesson"
      ? "Lesson complete"
      : "Challenge complete")

  const handleContinue = () => {
    if (onContinue) {
      onContinue()
    } else if (nextItem?.onClick) {
      nextItem.onClick()
    }
    onOpenChange(false)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="completion-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        className={cn(
          "w-full max-w-md rounded-2xl border border-primary/25 bg-card p-6 sm:p-7 shadow-xl space-y-5 animate-in zoom-in-95 duration-150 select-none",
          className
        )}
      >
        {/* Header with dismiss */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-primary">
              Evidence Verified
            </span>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-150 cursor-pointer"
            aria-label="Dismiss completion dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Core Restrained Confirmation */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h2 id="completion-title" className="text-xl font-bold tracking-tight text-foreground font-sans font-bold">
              {resolvedTitle}
            </h2>
          </div>

          {/* * Skill Evidence */}
          <div className="p-3.5 rounded-xl bg-secondary/50 border border-border/70 text-xs font-mono space-y-1">
            <div className="flex items-start gap-2 text-foreground">
              <span className="text-primary font-bold text-sm leading-none mt-0.5">*</span>
              <span className="font-semibold text-foreground leading-relaxed">{skillEvidence}</span>
            </div>
            <span className="text-[10px] text-muted-foreground block pl-3">
              Recorded to student profile & portfolio
            </span>
          </div>

          {/* Next: Model Evaluation */}
          {nextItem && (
            <div className="p-3 rounded-xl border border-border/80 bg-card space-y-1 text-xs">
              <span className="text-[10px] font-mono uppercase text-muted-foreground font-semibold">
                {nextItem.label || "Next:"}
              </span>
              <div className="font-semibold text-foreground text-sm flex items-center justify-between">
                <span>{nextItem.title}</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary" />
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-border/60">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-3.5 py-2 rounded-xl border border-border text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-150 cursor-pointer"
          >
            Close
          </button>

          {nextItem?.href ? (
            <Link
              href={nextItem.href}
              onClick={handleContinue}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-hover active:scale-[0.98] text-xs font-semibold transition-all duration-150 shadow-xs"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleContinue}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-hover active:scale-[0.98] text-xs font-semibold transition-all duration-150 shadow-xs cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export interface RestrainedCompletionBannerProps {
  type?: CompletionType
  title?: string
  skillEvidence: string
  nextItem?: {
    label?: string
    title: string
    href?: string
    onClick?: () => void
  }
  onContinue?: () => void
  className?: string
}

/**
 * Inline Restrained Completion Banner
 * Placed inline inside problem runner results or milestone checklists.
 */
export function RestrainedCompletionBanner({
  type = "milestone",
  title,
  skillEvidence,
  nextItem,
  onContinue,
  className,
}: RestrainedCompletionBannerProps) {
  const resolvedTitle =
    title ||
    (type === "milestone"
      ? "Milestone complete"
      : type === "lesson"
      ? "Lesson complete"
      : "Challenge complete")

  return (
    <div
      role="status"
      className={cn(
        "p-5 rounded-2xl border border-primary/25 bg-primary/5 space-y-3.5 select-none transition-all duration-180",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
          <h3 className="font-sans font-bold text-base text-foreground">
            {resolvedTitle}
          </h3>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 font-bold">
          Verified Evidence
        </span>
      </div>

      <div className="pl-6 space-y-1">
        <div className="flex items-start gap-1.5 text-xs font-mono text-foreground">
          <span className="text-primary font-bold">*</span>
          <span>{skillEvidence}</span>
        </div>
      </div>

      {nextItem && (
        <div className="pt-2 border-t border-primary/15 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground font-mono uppercase text-[10px]">
              {nextItem.label || "Next:"}
            </span>
            <span className="font-bold text-foreground">{nextItem.title}</span>
          </div>

          {nextItem.href ? (
            <Link
              href={nextItem.href}
              className="inline-flex items-center gap-1 text-primary hover:underline font-semibold font-mono text-xs"
            >
              <span>Proceed</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={onContinue || nextItem.onClick}
              className="inline-flex items-center gap-1 text-primary hover:underline font-semibold font-mono text-xs cursor-pointer"
            >
              <span>Proceed</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
