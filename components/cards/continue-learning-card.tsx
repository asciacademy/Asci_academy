"use client"

import React from "react"
import Link from "next/link"
import { Play, Clock, ArrowRight, BookOpen, Layers } from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import { detectTechIcon } from "@/components/cards/course-card"

export interface ContinueLearningCardProps {
  id: string
  slug: string
  courseTitle: string
  currentModule: string
  currentLesson: string
  progress: number
  timeRemaining?: string
  skill: string
  href?: string
  ctaText?: string
  category?: string
}

/**
 * Phase 4 Continue Learning Card
 * Prioritizes active in-progress courses with:
 * - course title
 * - current module
 * - current lesson
 * - progress bar & percentage
 * - time remaining
 * - primary skill
 * - direct action CTA
 */
export function ContinueLearningCard({
  id,
  slug,
  courseTitle,
  currentModule,
  currentLesson,
  progress,
  timeRemaining = "25 min remaining",
  skill,
  href,
  ctaText = "Continue Lesson",
  category = "Engineering",
}: ContinueLearningCardProps) {
  const targetHref = href || `/courses/${slug}/learn`
  const iconName = detectTechIcon(slug || courseTitle, category)

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-4 sm:p-5 transition-all duration-200 hover:border-primary/50">
      <div className="space-y-3">
        {/* Top: Tech Badge & Skill Tag */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-secondary/80 border border-border flex items-center justify-center shrink-0">
              <BrandIcon name={iconName} size={18} />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 truncate">
              {skill}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-mono text-muted-foreground shrink-0">
            <Clock className="w-3 h-3 text-muted-foreground" />
            <span>{timeRemaining}</span>
          </div>
        </div>

        {/* Course Title */}
        <Link href={targetHref} className="block group-hover:text-primary transition-colors">
          <h3 className="font-semibold text-sm sm:text-base text-foreground tracking-tight line-clamp-1">
            {courseTitle}
          </h3>
        </Link>

        {/* Current Module & Current Lesson Context */}
        <div className="p-2.5 rounded-xl bg-secondary/40 border border-border/60 space-y-1 text-xs">
          <div className="flex items-center gap-1.5 text-muted-foreground font-mono text-[11px] truncate">
            <Layers className="w-3 h-3 text-primary shrink-0" />
            <span className="font-medium text-foreground truncate">{currentModule}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground font-mono text-[11px] truncate pl-4">
            <span className="text-primary font-bold">▸</span>
            <span className="truncate">{currentLesson}</span>
          </div>
        </div>

        {/* Progress Bar & Percentage */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-muted-foreground">Course Completion</span>
            <span className="font-semibold text-primary">{progress}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300 rounded-full"
              style={{ width: `${Math.max(5, progress)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Primary CTA */}
      <div className="mt-4 pt-3 border-t border-border/60">
        <Link
          href={targetHref}
          className="inline-flex items-center justify-center w-full gap-2 py-2 px-3 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold transition-all active:scale-[0.98]"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{ctaText}</span>
          <ArrowRight className="w-3.5 h-3.5 ml-auto" />
        </Link>
      </div>
    </div>
  )
}
