"use client"

import React from "react"
import Link from "next/link"
import {
  Clock,
  Play,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Sparkles,
} from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import { detectTechIcon } from "@/components/cards/course-card"

export interface CourseCardProps {
  id?: string
  slug: string
  title: string
  level?: "Beginner" | "Intermediate" | "Advanced" | "All Levels" | string
  duration?: string
  progress?: number // 0 - 100
  currentLesson?: string
  currentLessonId?: string
  currentModuleId?: string
  thumbnailUrl?: string
  iconName?: string
  category?: string
  lessonsCount?: number
  completedLessonsCount?: number
  className?: string
  onContinue?: () => void
}

export function CourseCard({
  slug,
  title,
  level = "Intermediate",
  duration = "40 Hours",
  progress = 0,
  currentLesson,
  currentLessonId,
  currentModuleId,
  thumbnailUrl,
  iconName,
  category = "Programming",
  lessonsCount = 12,
  completedLessonsCount,
  className = "",
  onContinue,
}: CourseCardProps) {
  const techIcon = iconName || detectTechIcon(slug, category)
  const isCompleted = progress >= 100
  const activeLessonLabel =
    currentLesson ||
    (isCompleted
      ? "Course Completed"
      : progress > 0
      ? `Lesson ${completedLessonsCount ? completedLessonsCount + 1 : 2}: Core Implementation`
      : "Lesson 1: Introduction & Fundamentals")

  // Target learning URL
  const learnUrl = currentModuleId && currentLessonId
    ? `/courses/${slug}/learn/${currentModuleId}/${currentLessonId}`
    : `/courses/${slug}/learn`

  return (
    <div
      data-testid={`learn-course-card-${slug}`}
      className={`group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:bg-secondary/15 transition-all duration-200 shadow-2xs hover:shadow-xs p-5 ${className}`}
    >
      <div>
        {/* Top Header: Thumbnail/Icon + Level + Duration */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            {/* Thumbnail / Tech Icon */}
            <div className="w-11 h-11 rounded-xl bg-secondary/80 border border-border/70 flex items-center justify-center shrink-0 overflow-hidden shadow-2xs group-hover:scale-105 transition-transform">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <BrandIcon name={techIcon} className="w-6 h-6" />
              )}
            </div>

            <div className="space-y-0.5 min-w-0">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                  level === "Beginner"
                    ? "bg-[var(--tertiary-action)]/10 text-[var(--tertiary-action)] border-[var(--tertiary-action)]/20"
                    : level === "Advanced"
                    ? "bg-[var(--error)]/10 text-[var(--error)] border-[var(--error)]/20"
                    : level === "Intermediate"
                    ? "bg-[var(--warning)]/10 text-amber-700 dark:text-amber-400 border-[var(--warning)]/20"
                    : "bg-secondary text-secondary-foreground border-border"
                }`}
              >
                {level}
              </span>
              <div className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3 text-muted-foreground" />
                <span>{duration}</span>
              </div>
            </div>
          </div>

          {isCompleted && (
            <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Done</span>
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/courses/${slug}`} className="block group-hover:text-primary transition-colors mb-3">
          <h3 className="font-bold text-base sm:text-lg text-foreground tracking-tight leading-snug line-clamp-2">
            {title}
          </h3>
        </Link>

        {/* Progress Bar & Percentage */}
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-bold text-foreground">{progress}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-secondary/80 overflow-hidden border border-border/40">
            <div
              className={`h-full transition-all duration-500 rounded-full ${
                isCompleted
                  ? "bg-primary"
                  : progress > 0
                  ? "bg-primary"
                  : "bg-transparent"
              }`}
              style={{ width: `${Math.max(progress, 0)}%` }}
            />
          </div>
        </div>

        {/* Current Lesson */}
        <div className="p-3 rounded-xl border border-border/60 bg-secondary/30 text-xs space-y-1 mb-5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-primary shrink-0" />
            <span>Current Lesson</span>
          </div>
          <div className="font-semibold text-foreground truncate" title={activeLessonLabel}>
            {activeLessonLabel}
          </div>
        </div>
      </div>

      {/* Continue CTA */}
      <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-3">
        <Link
          href={`/courses/${slug}`}
          className="text-xs text-muted-foreground hover:text-foreground font-mono transition-colors"
        >
          View Details
        </Link>

        <Link
          href={learnUrl}
          onClick={onContinue}
          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-xs cursor-pointer ${
            isCompleted
              ? "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
              : "bg-primary hover:bg-[var(--primary-hover,#0B5ED7)] text-primary-foreground"
          }`}
        >
          <span>{isCompleted ? "Review" : progress > 0 ? "Continue" : "Start Learning"}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
