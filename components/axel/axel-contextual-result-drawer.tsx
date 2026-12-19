"use client"

import React from "react"
import Link from "next/link"
import {
  Sparkles,
  X,
  ArrowRight,
  HelpCircle,
  Lightbulb,
  Compass,
  Shield,
  FileText,
  Target,
  CheckCircle2,
} from "lucide-react"
import type { AxelActionResult } from "@/lib/axel-contextual/types"

export interface AxelContextualResultDrawerProps {
  result: AxelActionResult | null
  isOpen: boolean
  onClose: () => void
  onOpenExplanation?: () => void
}

export function AxelContextualResultDrawer({
  result,
  isOpen,
  onClose,
  onOpenExplanation,
}: AxelContextualResultDrawerProps) {
  if (!isOpen || !result) return null

  const renderActionIcon = () => {
    switch (result.surface) {
      case "course":
        return <Lightbulb className="w-4 h-4" />
      case "practice":
        return <Sparkles className="w-4 h-4" />
      case "project":
        return <Compass className="w-4 h-4" />
      case "opportunity":
        return <Shield className="w-4 h-4" />
      case "resume":
        return <FileText className="w-4 h-4" />
      case "roadmap":
        return <Target className="w-4 h-4" />
      default:
        return <HelpCircle className="w-4 h-4" />
    }
  }

  return (
    <div
      data-testid="axel-contextual-result-drawer"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in"
    >
      <div className="w-full max-w-xl rounded-3xl border border-border bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-6 border-b border-border bg-secondary/30 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-primary/10 border border-primary/20 text-primary">
              {renderActionIcon()}
            </span>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Axel Contextual Intelligence · {result.actionLabel}
              </div>
              <h2 className="text-lg font-bold text-foreground">
                {result.headline}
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

        {/* Scrollable Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          <p className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
            {result.content}
          </p>

          {result.structuredPoints && result.structuredPoints.length > 0 && (
            <div className="space-y-3 p-4 rounded-2xl border border-border bg-secondary/20">
              <div className="text-[11px] font-mono uppercase text-muted-foreground font-bold">
                Key Insights &amp; Guidelines:
              </div>
              <div className="space-y-2.5">
                {result.structuredPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border">
            {onOpenExplanation && (
              <button
                type="button"
                onClick={onOpenExplanation}
                className="text-xs font-mono text-muted-foreground hover:text-primary flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Why this recommendation?</span>
              </button>
            )}

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Close
              </button>

              {result.suggestedNextStep && (
                <Link
                  href={result.suggestedNextStep.href}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold shadow-xs cursor-pointer"
                >
                  <span>{result.suggestedNextStep.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
