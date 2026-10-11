"use client"

import React from "react"
import Link from "next/link"
import { Sparkles, HelpCircle, CheckCircle2, ArrowRight, ShieldCheck, X } from "lucide-react"
import type { AxelExplanation } from "@/lib/axel-contextual/types"

export interface AxelExplanationModalProps {
  explanation: AxelExplanation
  isOpen: boolean
  onClose: () => void
}

export function AxelExplanationModal({
  explanation,
  isOpen,
  onClose,
}: AxelExplanationModalProps) {
  if (!isOpen) return null

  return (
    <div
      data-testid="axel-explanation-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in"
    >
      <div className="w-full max-w-lg rounded-3xl border border-border bg-card shadow-2xl overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="p-6 border-b border-border bg-secondary/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
              <HelpCircle className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Transparent AI Explanation
              </div>
              <h2 className="text-lg font-bold text-foreground">
                {explanation.headline}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl border border-border hover:bg-secondary text-muted-foreground hover:text-foreground text-xs font-mono cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="text-xs text-muted-foreground">
            Target Item: <strong className="text-foreground">{explanation.targetItemTitle}</strong> · Goal: <strong className="text-primary font-mono">{explanation.targetRole}</strong>
          </div>

          <div className="space-y-3 p-4 rounded-2xl border border-border bg-secondary/20">
            <div className="text-xs font-mono uppercase text-muted-foreground font-bold">
              Because:
            </div>
            <div className="space-y-2.5">
              {explanation.reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl border border-primary/20 bg-primary/5 text-xs text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-primary dark:text-sky-400 shrink-0" />
            <span>Grounded in your actual curriculum completion and verified skill signals. Zero hallucinated criteria.</span>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
            >
              Understood
            </button>
            {explanation.actionHref && (
              <Link
                href={explanation.actionHref}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <span>{explanation.actionLabel || "Proceed"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
