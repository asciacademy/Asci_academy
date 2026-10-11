"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Play,
  Lock,
  ArrowRight,
  BookOpen,
  Code2,
  Clock,
  Sparkles,
} from "lucide-react"
import type { CurriculumModule } from "@/lib/curriculum-data"

export interface CurriculumSectionProps {
  courseSlug: string
  modules: CurriculumModule[]
  completedLessonIds?: string[]
  currentLessonId?: string
  className?: string
}

export function CurriculumSection({
  courseSlug,
  modules,
  completedLessonIds = [],
  currentLessonId,
  className = "",
}: CurriculumSectionProps) {
  // Default open module is module 0 (or the current active module)
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({
    [modules[0]?.id || "m0"]: true,
  })

  const toggleModule = (modId: string) => {
    setOpenModules((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }))
  }

  const completedSet = new Set(completedLessonIds.map((id) => id.toLowerCase().trim()))

  return (
    <div
      data-testid="course-curriculum-section"
      className={`rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-5 shadow-xs ${className}`}
    >
      <div className="flex items-center justify-between pb-4 border-b border-border/60 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <h2 className="text-base sm:text-lg font-bold text-foreground">Curriculum &amp; Syllabus</h2>
        </div>
        <span className="text-xs font-mono text-muted-foreground">
          {modules.length} Modules · {modules.reduce((acc, m) => acc + m.lessons.length, 0)} Total Lessons
        </span>
      </div>

      <div className="space-y-3.5">
        {modules.map((mod, modIdx) => {
          const modNum = String(modIdx + 1).padStart(2, "0")
          const isOpen = Boolean(openModules[mod.id])

          // Calculate module status
          const totalInMod = mod.lessons.length
          const completedInMod = mod.lessons.filter((l) =>
            completedSet.has(l.id.toLowerCase().trim())
          ).length

          const isCompleted = totalInMod > 0 && completedInMod === totalInMod
          const isCurrent =
            !isCompleted &&
            (modIdx === 0 ||
              completedInMod > 0 ||
              (modules[modIdx - 1] &&
                modules[modIdx - 1].lessons.every((l) =>
                  completedSet.has(l.id.toLowerCase().trim())
                )))
          const isLocked = !isCompleted && !isCurrent

          return (
            <div
              key={mod.id}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isCurrent
                  ? "border-primary/40 bg-primary/5 shadow-2xs"
                  : isCompleted
                  ? "border-border/80 bg-card"
                  : "border-border/60 bg-secondary/20 opacity-80"
              }`}
            >
              {/* Module Accordion Header */}
              <button
                type="button"
                onClick={() => toggleModule(mod.id)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-secondary/40 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="font-mono text-xs font-bold text-muted-foreground shrink-0">
                    Module {modNum}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-foreground truncate">{mod.title}</h3>
                    {mod.description && (
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                        {mod.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {/* Status Tag */}
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20 text-xs font-mono font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>completed</span>
                    </span>
                  )}

                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold">
                      <ArrowRight className="w-3.5 h-3.5" />
                      <span>current</span>
                    </span>
                  )}

                  {isLocked && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border text-xs font-mono">
                      <Lock className="w-3 h-3" />
                      <span>locked</span>
                    </span>
                  )}

                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </button>

              {/* Expandable Lessons List */}
              {isOpen && (
                <div className="border-t border-border/60 bg-card/60 divide-y divide-border/40 animate-in fade-in">
                  {mod.lessons.map((lesson, lessonIdx) => {
                    const isLessonDone = completedSet.has(lesson.id.toLowerCase().trim())
                    const isLessonActive = currentLessonId === lesson.id
                    const lessonUrl = `/courses/${courseSlug}/learn/${mod.id}/${lesson.id}`

                    return (
                      <div
                        key={lesson.id}
                        className={`p-3.5 sm:px-5 flex items-center justify-between gap-3 text-xs transition-colors ${
                          isLessonActive
                            ? "bg-primary/10 font-bold"
                            : "hover:bg-secondary/30"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="shrink-0 text-muted-foreground">
                            {isLessonDone ? (
                              <CheckCircle2 className="w-4 h-4 text-primary" />
                            ) : isLessonActive ? (
                              <Play className="w-4 h-4 text-primary fill-primary" />
                            ) : isLocked ? (
                              <Lock className="w-3.5 h-3.5 text-muted-foreground/60" />
                            ) : (
                              <span className="w-4 h-4 rounded-full border border-border flex items-center justify-center text-[10px] font-mono">
                                {lessonIdx + 1}
                              </span>
                            )}
                          </span>

                          <div className="min-w-0">
                            <span className="text-foreground truncate block font-medium">
                              {lesson.title}
                            </span>
                            {lesson.description && (
                              <span className="text-[11px] text-muted-foreground line-clamp-1 font-normal">
                                {lesson.description}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {lesson.content_type === "challenge" && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-primary bg-primary/5 px-2 py-0.5 rounded border border-primary/20">
                              <Code2 className="w-3 h-3" />
                              <span>Challenge</span>
                            </span>
                          )}

                          <Link
                            href={lessonUrl}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                              isLocked
                                ? "text-muted-foreground hover:text-foreground cursor-pointer"
                                : "text-primary hover:bg-primary/10"
                            }`}
                          >
                            <span>{isLessonDone ? "Review" : "Start"}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
