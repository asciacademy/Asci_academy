"use client"

import * as React from "react"
import Link from "next/link"
import { BookOpen, Clock, Users, ArrowRight, Play, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { BaseCard } from "./base-card"
import { Button } from "@/components/ui/button"

export interface CourseCardProps {
  id: string
  slug: string
  title: string
  description?: string
  category?: string
  level?: "Beginner" | "Intermediate" | "Advanced" | string
  duration?: string
  lessonsCount?: number
  studentsCount?: number
  progress?: number
  isEnrolled?: boolean
  href?: string
  className?: string
}

export function CourseCard({
  id,
  slug,
  title,
  description,
  category = "Engineering",
  level = "Intermediate",
  duration = "6 Weeks",
  lessonsCount = 24,
  studentsCount,
  progress,
  isEnrolled = false,
  href,
  className,
}: CourseCardProps) {
  const targetHref = href || (isEnrolled ? `/courses/${slug}/learn` : `/courses/${slug}`)
  const hasProgress = typeof progress === "number" && progress > 0
  const isCompleted = typeof progress === "number" && progress >= 100

  const levelColorMap: Record<string, string> = {
    Beginner: "text-primary dark:text-sky-400 bg-primary/10 border-primary/20",
    Intermediate: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
    Advanced: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20",
  }

  return (
    <BaseCard
      className={cn(
        "group relative flex flex-col justify-between hover:border-primary/40 hover:shadow-xs transition-all duration-150",
        className
      )}
    >
      <div className="space-y-3">
        {/* Category & Level Badges */}
        <div className="flex items-center justify-between gap-2">
          <span className="asci-label px-2.5 py-0.5 rounded-[6px] bg-secondary text-secondary-foreground border border-border font-bold">
            {category}
          </span>
          <span
            className={cn(
              "text-[11px] font-mono px-2 py-0.5 rounded-[6px] border font-semibold",
              levelColorMap[level] || "bg-secondary text-secondary-foreground border-border"
            )}
          >
            {level}
          </span>
        </div>

        {/* Title & Description */}
        <div>
          <h4 className="asci-h4 font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            <Link href={targetHref}>{title}</Link>
          </h4>
          {description && (
            <p className="asci-small text-muted-foreground line-clamp-2 mt-1">
              {description}
            </p>
          )}
        </div>

        {/* Course Metadata */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{duration}</span>
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{lessonsCount} Lessons</span>
          </span>
          {studentsCount && (
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <span>{studentsCount.toLocaleString()}</span>
            </span>
          )}
        </div>

        {/* Progress Bar (When Enrolled) */}
        {hasProgress && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
              <span>{isCompleted ? "Completed" : "Progress"}</span>
              <span className="font-semibold text-foreground">{progress}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  isCompleted ? "bg-primary" : "bg-primary"
                )}
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-4 mt-3 border-t border-border/50 flex items-center justify-between">
        {isCompleted ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary dark:text-sky-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Certified</span>
          </span>
        ) : (
          <span className="text-xs text-muted-foreground font-mono">
            {isEnrolled ? "In Progress" : "Self-paced"}
          </span>
        )}

        <Button size="xs" variant={isEnrolled ? "primary" : "secondary"} asChild>
          <Link href={targetHref} className="flex items-center gap-1">
            {isEnrolled ? (
              <>
                <Play className="h-3 w-3 fill-current" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <span>Explore</span>
                <ArrowRight className="h-3 w-3" />
              </>
            )}
          </Link>
        </Button>
      </div>
    </BaseCard>
  )
}
