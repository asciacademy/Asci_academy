"use client"

import React from "react"
import {
  Target,
  Code2,
  BookOpen,
  FolderGit2,
  Sparkles,
  Send,
  Trophy,
  ArrowRight,
  ChevronDown,
} from "lucide-react"

export interface CareerRoadmapStep {
  id: string
  label: string
  sublabel: string
  icon: React.ComponentType<{ className?: string }>
  status: "completed" | "current" | "upcoming"
}

const ROADMAP_STEPS: CareerRoadmapStep[] = [
  {
    id: "goal",
    label: "Goal",
    sublabel: "AI Engineer",
    icon: Target,
    status: "completed",
  },
  {
    id: "skills",
    label: "Skills",
    sublabel: "Skill Gap Analysis",
    icon: Code2,
    status: "current",
  },
  {
    id: "courses",
    label: "Courses",
    sublabel: "Targeted Learning",
    icon: BookOpen,
    status: "current",
  },
  {
    id: "projects",
    label: "Projects",
    sublabel: "Production Proofs",
    icon: FolderGit2,
    status: "upcoming",
  },
  {
    id: "opportunities",
    label: "Opportunities",
    sublabel: "Matched Roles",
    icon: Sparkles,
    status: "upcoming",
  },
  {
    id: "applications",
    label: "Applications",
    sublabel: "Track & Apply",
    icon: Send,
    status: "upcoming",
  },
  {
    id: "career",
    label: "Career",
    sublabel: "Offer & Growth",
    icon: Trophy,
    status: "upcoming",
  },
]

export interface CareerRoadmapProps {
  className?: string
  activeStepId?: string
  onStepClick?: (stepId: string) => void
}

export function CareerRoadmap({
  className = "",
  activeStepId = "skills",
  onStepClick,
}: CareerRoadmapProps) {
  return (
    <div
      data-testid="career-roadmap-visual"
      className={`rounded-2xl border border-border/80 bg-card p-4 sm:p-6 space-y-3 shadow-xs ${className}`}
    >
      <div className="flex items-center justify-between pb-2 border-b border-border/60">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <h2 className="text-xs sm:text-sm font-bold font-sans text-foreground">
            Career Operating Roadmap
          </h2>
        </div>
        <span className="text-[11px] font-mono text-muted-foreground">
          Goal → Skills → Courses → Projects → Opportunities → Applications → Career
        </span>
      </div>

      {/* Visual Sequence: Horizontal on desktop, wrapping gracefully */}
      <div className="flex items-center justify-between overflow-x-auto py-2 scrollbar-none gap-2">
        {ROADMAP_STEPS.map((step, idx) => {
          const Icon = step.icon
          const isCurrent = step.id === activeStepId || step.status === "current"
          const isCompleted = step.status === "completed"
          const isLast = idx === ROADMAP_STEPS.length - 1

          return (
            <React.Fragment key={step.id}>
              <button
                type="button"
                onClick={() => onStepClick?.(step.id)}
                className={`group flex items-center gap-2.5 p-2 sm:px-3 sm:py-2 rounded-full transition-all text-left shrink-0 cursor-pointer ${
                  isCurrent
                    ? "bg-primary/10 border border-primary/30 text-foreground"
                    : isCompleted
                    ? "bg-secondary/40 border border-border/60 text-foreground"
                    : "bg-secondary/20 border border-border/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-mono ${
                    isCurrent
                      ? "bg-primary text-primary-foreground font-bold shadow-xs"
                      : isCompleted
                      ? "bg-primary/10 text-primary dark:text-sky-400 border border-primary/20"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>

                <div className="min-w-0 pr-1">
                  <div className="text-xs font-bold leading-tight truncate">
                    {step.label}
                  </div>
                  <div className="text-[10px] font-mono text-muted-foreground truncate hidden md:block">
                    {step.sublabel}
                  </div>
                </div>
              </button>

              {!isLast && (
                <div className="text-muted-foreground/60 shrink-0 px-0.5 flex items-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}
