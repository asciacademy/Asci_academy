"use client"

import React, { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import {
  Sparkles,
  Lightbulb,
  Compass,
  Shield,
  FileText,
  Target,
  HelpCircle,
  SlidersHorizontal,
  X,
  ChevronRight,
  EyeOff,
} from "lucide-react"
import { AxelContextEngine } from "@/lib/axel-contextual/context-engine"
import { AxelContextualService } from "@/lib/axel-contextual/service"
import { AxelExplainer } from "@/lib/axel-contextual/explainer"
import { AxelMemoryStore } from "@/lib/axel-contextual/memory-store"
import type {
  AxelContextualSurface,
  AxelStudentContext,
  AxelActionResult,
  AxelExplanation,
} from "@/lib/axel-contextual/types"
import { AxelExplanationModal } from "./axel-explanation-modal"
import { AxelUserControlModal } from "./axel-user-control-modal"
import { AxelContextualResultDrawer } from "./axel-contextual-result-drawer"

export interface AxelContextualBarProps {
  surfaceOverride?: AxelContextualSurface
  contextOverride?: Partial<AxelStudentContext>
  className?: string
}

export function AxelContextualBar({
  surfaceOverride,
  contextOverride,
  className = "",
}: AxelContextualBarProps) {
  const pathname = usePathname() || "/"
  const [isDismissed, setIsDismissed] = useState(false)
  const [isSuggestionsEnabled, setIsSuggestionsEnabled] = useState(true)

  // Modals state
  const [activeResult, setActiveResult] = useState<AxelActionResult | null>(null)
  const [isResultOpen, setIsResultOpen] = useState(false)
  const [activeExplanation, setActiveExplanation] = useState<AxelExplanation | null>(null)
  const [isExplanationOpen, setIsExplanationOpen] = useState(false)
  const [isControlModalOpen, setIsControlModalOpen] = useState(false)

  // Resolve active surface & contextual action
  const surface: AxelContextualSurface =
    surfaceOverride || AxelContextEngine.detectSurface(pathname, contextOverride)
  const action = AxelContextEngine.getContextualAction(surface)
  const fullContext = AxelContextEngine.resolveFullContext(pathname, contextOverride)

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (active) setIsSuggestionsEnabled(AxelMemoryStore.areSuggestionsEnabled())
    })
    return () => { active = false }
  }, [])

  if (isDismissed || !isSuggestionsEnabled) {
    return null
  }

  const renderActionIcon = () => {
    switch (surface) {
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

  const handleExecuteAction = () => {
    const result = AxelContextualService.executeAction(surface, fullContext)
    setActiveResult(result)
    setIsResultOpen(true)
  }

  const handleOpenExplanation = () => {
    const expl = AxelExplainer.explainRecommendation(
      {
        itemTitle:
          fullContext.currentProject?.title ||
          fullContext.currentCourse?.title ||
          fullContext.currentOpportunity?.title ||
          "Target Milestone",
        itemType: surface === "project" ? "project" : surface === "opportunity" ? "opportunity" : "recommendation",
        targetRole: fullContext.careerGoal,
      },
      fullContext
    )
    setActiveExplanation(expl)
    setIsExplanationOpen(true)
  }

  return (
    <>
      <div
        data-testid="axel-contextual-bar"
        className={`rounded-2xl border border-border bg-card/90 backdrop-blur-md p-3 sm:p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${className}`}
      >
        {/* Left: Non-Dominating Context Badge & Label */}
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 shadow-2xs">
            {renderActionIcon()}
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-primary" />
          </div>

          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
                Axel Intelligence
              </span>
              <span className="text-[10px] font-mono text-muted-foreground uppercase">
                • {surface} context
              </span>
            </div>
            <div className="text-xs font-semibold text-foreground truncate max-w-xs sm:max-w-md">
              {action.subtext}
            </div>
          </div>
        </div>

        {/* Right: 1-Click Action & Sovereignty Controls */}
        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          {/* Primary Contextual Action Button */}
          <button
            type="button"
            onClick={handleExecuteAction}
            data-testid="axel-primary-action-btn"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold shadow-xs transition-all cursor-pointer active:scale-98"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>&ldquo;{action.actionLabel}&rdquo;</span>
          </button>

          {/* Why this recommendation button */}
          <button
            type="button"
            onClick={handleOpenExplanation}
            data-testid="axel-why-btn"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-border bg-secondary/40 hover:bg-secondary text-muted-foreground hover:text-foreground text-xs font-mono transition-all cursor-pointer"
            title="Explain why this is recommended"
          >
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            <span className="hidden md:inline">Why this?</span>
          </button>

          {/* Student Sovereignty Controls Modal Button */}
          <button
            type="button"
            onClick={() => setIsControlModalOpen(true)}
            data-testid="axel-controls-btn"
            className="p-1.5 rounded-xl border border-border bg-secondary/40 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer"
            title="Axel controls &amp; preferences"
            aria-label="Controls"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          {/* Dismiss button */}
          <button
            type="button"
            onClick={() => setIsDismissed(true)}
            data-testid="axel-dismiss-btn"
            className="p-1.5 rounded-xl border border-transparent hover:border-border text-muted-foreground hover:text-foreground transition-all cursor-pointer"
            title="Dismiss for now"
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Action Execution Result Drawer */}
      <AxelContextualResultDrawer
        result={activeResult}
        isOpen={isResultOpen}
        onClose={() => setIsResultOpen(false)}
        onOpenExplanation={() => {
          setIsResultOpen(false)
          handleOpenExplanation()
        }}
      />

      {/* 3-Point Grounded Explanation Modal */}
      {activeExplanation && (
        <AxelExplanationModal
          explanation={activeExplanation}
          isOpen={isExplanationOpen}
          onClose={() => setIsExplanationOpen(false)}
        />
      )}

      {/* Student Sovereignty Controls Modal */}
      <AxelUserControlModal
        isOpen={isControlModalOpen}
        onClose={() => setIsControlModalOpen(false)}
        currentGoal={fullContext.careerGoal}
        activeItemTitle={
          fullContext.currentProject?.title ||
          fullContext.currentCourse?.title ||
          fullContext.currentOpportunity?.title ||
          "Current Milestone"
        }
      />
    </>
  )
}
