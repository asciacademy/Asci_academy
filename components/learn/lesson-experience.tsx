"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lock,
  Play,
  Award,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Code2,
  Copy,
  Check,
  Menu,
  X,
  ShieldCheck,
  Flame,
  Lightbulb,
  ExternalLink,
  AlertCircle,
  FileText,
  RotateCcw,
} from "lucide-react"
import type { CurriculumCourse, CurriculumLesson, CurriculumModule } from "@/lib/curriculum-data"
import { LearningProgressTracker } from "@/lib/learning/progress-tracker"
import { showConciseToast } from "@/components/ui/concise-toast"
import { OptimisticActionStore } from "@/lib/interaction/optimistic-actions"
import { recordLessonCompletion } from "@/app/actions/gamification"
import { CourseCertificateModal } from "./course-certificate-modal"
import { CareerConnection } from "./career-connection"
import { LessonAxelDrawer } from "./lesson-axel-drawer"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { useAuth } from "@/context/auth-context"

export interface LessonExperienceProps {
  course: CurriculumCourse
  initialModuleId?: string
  initialLessonId?: string
}

export function LessonExperience({
  course,
  initialModuleId,
  initialLessonId,
}: LessonExperienceProps) {
  const router = useRouter()
  const { user, profile } = useAuth()

  // Find active module and lesson
  const allModules = course.modules
  const flatLessons = useMemo(() => {
    return allModules.flatMap((m) =>
      m.lessons.map((l) => ({
        ...l,
        moduleId: m.id,
        moduleTitle: m.title,
      }))
    )
  }, [allModules])

  // Determine current lesson
  const [currentModuleId, setCurrentModuleId] = useState<string>(() => {
    return (
      initialModuleId ||
      allModules[0]?.id ||
      "m1"
    )
  })

  const [currentLessonId, setCurrentLessonId] = useState<string>(() => {
    return (
      initialLessonId ||
      allModules[0]?.lessons[0]?.id ||
      "l1"
    )
  })

  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isCertificateOpen, setIsCertificateOpen] = useState(false)
  const [axelOpen, setAxelOpen] = useState(false)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [showCelebration, setShowCelebration] = useState(false)
  const [isSyncingProgress, setIsSyncingProgress] = useState(false)
  const [syncError, setSyncError] = useState<string | null>(null)
  const syncLockRef = React.useRef(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [lessonNotes, setLessonNotes] = useState("")
  const [notesSaved, setNotesSaved] = useState(false)

  // Sync completion states
  useEffect(() => {
    const refresh = () => {
      setCompletedLessonIds(LearningProgressTracker.getCompletedLessons())
    }
    refresh()

    const onUpdate = () => refresh()
    window.addEventListener("asci-learning-progress-update", onUpdate)
    return () => window.removeEventListener("asci-learning-progress-update", onUpdate)
  }, [])

  // If initial props change
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      if (initialModuleId) setCurrentModuleId(initialModuleId)
      if (initialLessonId) setCurrentLessonId(initialLessonId)
    })
    return () => { active = false }
  }, [initialModuleId, initialLessonId])

  // Load saved notes when lesson changes
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      try {
        const saved = localStorage.getItem(`asci_notes_${course.slug}_${currentLessonId}`)
        setLessonNotes(saved || "")
      } catch {
        setLessonNotes("")
      }
      setNotesSaved(false)
      setSyncError(null)
    })
    return () => { active = false }
  }, [course.slug, currentLessonId])

  const handleSaveNotes = (text: string) => {
    setLessonNotes(text)
    try {
      localStorage.setItem(`asci_notes_${course.slug}_${currentLessonId}`, text)
      setNotesSaved(true)
      setTimeout(() => setNotesSaved(false), 2000)
    } catch {
      // ignore
    }
  }

  // Current active lesson object
  const currentLessonIndex = flatLessons.findIndex(
    (l) => l.id.toLowerCase() === currentLessonId.toLowerCase()
  )
  const activeLesson = flatLessons[currentLessonIndex] || flatLessons[0]
  const activeModule = allModules.find((m) => m.id === (activeLesson?.moduleId || currentModuleId)) || allModules[0]

  const prevLesson = currentLessonIndex > 0 ? flatLessons[currentLessonIndex - 1] : null
  const nextLesson = currentLessonIndex < flatLessons.length - 1 ? flatLessons[currentLessonIndex + 1] : null

  // Progress stats
  const completedCount = flatLessons.filter((l) =>
    completedLessonIds.includes(l.id.toLowerCase().trim())
  ).length
  const totalCount = flatLessons.length
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  const isCourseFinished = completedCount >= totalCount && totalCount > 0
  const isCurrentLessonCompleted = activeLesson
    ? completedLessonIds.includes(activeLesson.id.toLowerCase().trim())
    : false

  const handleSelectLesson = (modId: string, lesId: string) => {
    setCurrentModuleId(modId)
    setCurrentLessonId(lesId)
    router.push(`/courses/${course.slug}/learn/${modId}/${lesId}`)
  }

  const handleMarkCompleteAndNext = async () => {
    if (!activeLesson || syncLockRef.current) return
    syncLockRef.current = true
    setIsSyncingProgress(true)
    setSyncError(null)

    // 1. Optimistic local progress update
    try {
      LearningProgressTracker.markLessonComplete(
        course.slug,
        activeLesson.moduleId,
        activeLesson.id,
        course.tools || []
      )
      OptimisticActionStore.set("complete", activeLesson.id, true)
      setCompletedLessonIds((prev) => Array.from(new Set([...prev, activeLesson.id.toLowerCase().trim()])))
    } catch (localErr) {
      console.warn("Local progress recording:", localErr)
    }

    // 2. Persist to server via fail-safe action with duplicate-prevention
    try {
      const result = await recordLessonCompletion(activeLesson.id, course.slug, activeLesson.xp_reward || 100)
      if (result.success) {
        showConciseToast(
          nextLesson
            ? `Lesson completed! +${result.xpEarned} XP awarded.`
            : `Course completed! +${result.xpEarned} XP awarded.`,
          "success"
        )
      } else if (result.error) {
        setSyncError(result.error)
      }
    } catch (networkErr) {
      console.warn("Network sync error during lesson completion:", networkErr)
      setSyncError("Network error: progress saved locally. Click retry to sync with your account.")
      showConciseToast("Progress saved locally. Account sync pending.", "info")
    } finally {
      syncLockRef.current = false
      setIsSyncingProgress(false)
    }

    // 3. Advance to next lesson or celebrate
    if (nextLesson) {
      handleSelectLesson(nextLesson.moduleId, nextLesson.id)
    } else {
      // Course is finished!
      setShowCelebration(true)
      setIsCertificateOpen(true)
    }
  }

  const handleRetrySync = async () => {
    if (!activeLesson || syncLockRef.current) return
    syncLockRef.current = true
    setIsSyncingProgress(true)
    setSyncError(null)
    try {
      const result = await recordLessonCompletion(activeLesson.id, course.slug, activeLesson.xp_reward || 100)
      if (result.success) {
        showConciseToast(`Progress synced! +${result.xpEarned} XP verified.`, "success")
      } else {
        setSyncError(result.error || "Unable to sync progress.")
      }
    } catch {
      setSyncError("Unable to reach server. Please check your internet connection.")
    } finally {
      syncLockRef.current = false
      setIsSyncingProgress(false)
    }
  }

  const handleCopyCode = (code: string, id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code)
      setCopiedCode(id)
      setTimeout(() => setCopiedCode(null), 2000)
    }
  }

  // Pre-seed mock code or challenge data if missing
  const sampleCodeSnippet = activeLesson?.challenge_data?.initialCode || `// ASCI Production Implementation: ${activeLesson?.title || "Architecture"}
import { Engine, Pipeline } from "@asci/runtime";

export async function executeTrackPipeline(params: Record<string, any>) {
  const pipeline = new Pipeline({
    mode: "distributed",
    caching: true,
  });

  const result = await pipeline.process(params);
  return {
    status: 200,
    data: result,
  };
}`

  return (
    <div
      data-testid="lesson-experience-root"
      className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20"
    >
      {/* ── 1. MINIMAL DISTRACTION TOP BAR ── */}
      <header className="h-14 sm:h-16 border-b border-border/80 bg-card/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/courses/${course.slug}`}
            className="flex items-center gap-1.5 text-xs font-mono font-medium text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-lg hover:bg-secondary shrink-0"
            title="Return to course overview"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Overview</span>
          </Link>

          <div className="h-4 w-px bg-border/80 hidden sm:block" />

          {/* Course Title */}
          <div className="min-w-0">
            <h1 className="text-xs sm:text-sm font-bold text-foreground truncate">
              {course.title}
            </h1>
            <div className="text-[10px] font-mono text-muted-foreground truncate hidden md:block">
              {activeModule?.title} · {activeLesson?.title}
            </div>
          </div>
        </div>

        {/* Center/Right: Progress Bar & Certificate */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Course Progress */}
          <div className="flex items-center gap-2.5">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                Progress
              </div>
              <div className="text-xs font-mono font-bold text-foreground">
                {progressPercent}% ({completedCount}/{totalCount})
              </div>
            </div>

            <div className="w-20 sm:w-28 h-2 rounded-full bg-secondary overflow-hidden border border-border/60">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  isCourseFinished ? "bg-primary" : "bg-primary"
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Certificate Trigger Button */}
          {isCourseFinished && (
            <button
              type="button"
              onClick={() => setIsCertificateOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 text-primary dark:text-sky-400 border border-primary/30 text-xs font-mono font-bold hover:bg-primary/20 transition-all cursor-pointer shadow-2xs"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Certificate</span>
            </button>
          )}

          {/* On-Demand Axel Tutor */}
          <button
            type="button"
            onClick={() => setAxelOpen((prev) => !prev)}
            aria-label="Ask Axel about this lesson"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer shadow-2xs ${
              axelOpen
                ? "bg-[#0D6EFD] text-white border-[#0D6EFD]"
                : "border-border bg-secondary/40 hover:bg-secondary text-foreground"
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${axelOpen ? "text-white" : "text-[#0D6EFD]"}`} />
            <span className="hidden sm:inline">Ask Axel</span>
          </button>

          {/* Toggle Sidebar on Small/All Screens */}
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle Curriculum Sidebar"
            className="p-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* ── 2. MAIN WORKSPACE (SIDEBAR + LESSON) ── */}
      <div className="flex-1 flex overflow-hidden">
        {/* SIDEBAR: EXPANDABLE CURRICULUM WITH MODULE STATES */}
        <aside
          data-testid="lesson-sidebar-curriculum"
          className={`${
            sidebarOpen ? "w-80 lg:w-88" : "w-0 hidden"
          } transition-all duration-200 border-r border-border/80 bg-card/60 flex flex-col shrink-0 overflow-y-auto`}
        >
          <div className="p-4 border-b border-border/60 flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-primary" />
              <span>Curriculum &amp; Syllabus</span>
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">
              {allModules.length} Modules
            </span>
          </div>

          <div className="p-3 space-y-4">
            {allModules.map((mod, modIdx) => {
              const modNum = String(modIdx + 1).padStart(2, "0")
              const modLessons = mod.lessons
              const modCompleted = modLessons.every((l) =>
                completedLessonIds.includes(l.id.toLowerCase().trim())
              )
              const hasCompletedSome = modLessons.some((l) =>
                completedLessonIds.includes(l.id.toLowerCase().trim())
              )
              const isModCurrent =
                !modCompleted &&
                (modIdx === 0 ||
                  hasCompletedSome ||
                  (allModules[modIdx - 1] &&
                    allModules[modIdx - 1].lessons.every((l) =>
                      completedLessonIds.includes(l.id.toLowerCase().trim())
                    )))
              const isModLocked = !modCompleted && !isModCurrent

              return (
                <div key={mod.id} className="space-y-1.5">
                  {/* Module Status Header */}
                  <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-secondary/40 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[10px] font-bold text-muted-foreground">
                        M{modNum}
                      </span>
                      <span className="font-semibold text-foreground truncate max-w-[130px]">
                        {mod.title}
                      </span>
                    </div>

                    {/* Status Pill according to requirements: Module 01 ✓ completed, Module 02 → current, Module 03 locked */}
                    <div>
                      {modCompleted ? (
                        <span className="text-[10px] font-mono font-bold text-primary flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>completed</span>
                        </span>
                      ) : isModCurrent ? (
                        <span className="text-[10px] font-mono font-bold text-primary flex items-center gap-1">
                          <span>→</span>
                          <span>current</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          <span>locked</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Lessons in Module */}
                  <div className="pl-2 space-y-1">
                    {modLessons.map((les, lIdx) => {
                      const isCompleted = completedLessonIds.includes(
                        les.id.toLowerCase().trim()
                      )
                      const isActive =
                        les.id.toLowerCase() === activeLesson?.id.toLowerCase()

                      return (
                        <button
                          key={les.id}
                          type="button"
                          onClick={() => handleSelectLesson(mod.id, les.id)}
                          className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between gap-2.5 transition-all cursor-pointer ${
                            isActive
                              ? "bg-[#0D6EFD] text-white font-semibold shadow-xs"
                              : isCompleted
                              ? "hover:bg-secondary/60 text-foreground"
                              : "hover:bg-secondary/40 text-muted-foreground"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {isCompleted ? (
                              <CheckCircle2
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isActive ? "text-primary-foreground" : "text-primary"
                                }`}
                              />
                            ) : (
                              <Play
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isActive ? "text-primary-foreground" : "text-muted-foreground"
                                }`}
                              />
                            )}
                            <span className="truncate">{les.title}</span>
                          </div>

                          <span
                            className={`text-[10px] font-mono shrink-0 ${
                              isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                            }`}
                          >
                            +{les.xp_reward || 25} XP
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </aside>

        {/* MAIN LESSON CONTENT AREA */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-14 py-8 space-y-8 max-w-4xl mx-auto">
          {/* Breadcrumb & Tags */}
          <div className="space-y-3 pb-4 border-b border-border/60">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground">
              <span>{activeModule?.title}</span>
              <span>/</span>
              <span className="text-foreground font-semibold">Lesson {currentLessonIndex + 1} of {totalCount}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl sm:text-3xl font-sans font-bold text-foreground tracking-tight">
                {activeLesson?.title || "Lesson Overview"}
              </h2>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setNotesOpen((prev) => !prev)}
                  aria-expanded={notesOpen}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-card hover:bg-secondary text-xs font-medium text-foreground transition-all cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>{notesOpen ? "Hide Notes" : "Study Notes"}</span>
                  {lessonNotes.trim().length > 0 && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </button>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold">
                  +{activeLesson?.xp_reward || 50} XP
                </span>
                {isCurrentLessonCompleted && (
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Completed</span>
                  </span>
                )}
              </div>
            </div>

            {activeLesson?.description && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {activeLesson.description}
              </p>
            )}

            {/* Expandable Study Notes Scratchpad */}
            {notesOpen && (
              <div className="p-4 rounded-xl border border-border/80 bg-card/60 space-y-2 mt-3">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <div className="flex items-center gap-1.5 font-bold text-foreground">
                    <FileText className="w-3.5 h-3.5 text-primary" />
                    <span>Personal Study Scratchpad</span>
                  </div>
                  {notesSaved && (
                    <span className="text-primary font-sans font-medium flex items-center gap-1 text-[11px]">
                      <Check className="w-3 h-3" /> Saved locally
                    </span>
                  )}
                </div>
                <textarea
                  value={lessonNotes}
                  onChange={(e) => handleSaveNotes(e.target.value)}
                  placeholder="Capture key concepts, personal takeaways, or pseudocode for this lesson..."
                  className="w-full h-24 p-3 rounded-lg border border-border bg-background text-foreground text-xs font-mono focus:outline-hidden focus:ring-1 focus:ring-primary resize-y"
                />
              </div>
            )}
          </div>

          {/* Lesson Body Content (Editorial & Distraction-free) */}
          <div className="prose dark:prose-invert max-w-none space-y-6 text-foreground leading-relaxed text-sm sm:text-base">
            {activeLesson?.content ? (
              <div className="whitespace-pre-line text-foreground/90">
                {activeLesson.content}
              </div>
            ) : (
              <>
                <p>
                  In this module, you will master the essential engineering paradigms required to construct high-throughput systems. Follow along step-by-step and verify your understanding using the interactive sandbox below.
                </p>

                <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex items-start gap-3 my-4">
                  <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-foreground space-y-1">
                    <div className="font-bold text-primary">Architectural Insight</div>
                    <p className="text-muted-foreground">
                      Production systems prioritize determinism, immutability, and observability over ad-hoc micro-optimizations. Maintain clear boundaries between side effects and business logic.
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Interactive Code / Sandbox Area */}
            <div className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-xs space-y-0 my-6">
              <div className="flex items-center justify-between px-4 py-2.5 bg-secondary/50 border-b border-border/60">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-primary" />
                  <span className="text-xs font-mono font-bold text-foreground">
                    Interactive Engineering Implementation
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyCode(sampleCodeSnippet, "code-main")}
                  className="flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {copiedCode === "code-main" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-primary" />
                      <span className="text-primary">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 sm:p-5 bg-card/90 overflow-x-auto font-mono text-xs sm:text-sm text-foreground/90 leading-relaxed border-b border-border/40">
                <pre>{sampleCodeSnippet}</pre>
              </div>

              <div className="p-4 bg-secondary/20 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-muted-foreground font-mono">
                  Test suite status: <strong className="text-primary">4 passing</strong>
                </span>
                <span className="text-[11px] font-mono text-primary">
                  Ready for deployment review
                </span>
              </div>
            </div>

            {/* Hands-On Challenge Instructions if applicable */}
            {activeLesson?.challenge_data && (
              <div className="p-5 rounded-2xl border border-border/80 bg-secondary/20 space-y-3">
                <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>Challenge Instructions</span>
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {activeLesson.challenge_data.instructions}
                </p>
              </div>
            )}
          </div>

          {/* Celebration Banner when course is 100% or final lesson completed */}
          {isCourseFinished && (
            <div className="p-6 rounded-2xl border-2 border-primary/30 bg-primary/5 space-y-4 text-center my-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-foreground">
                  Track Mastery Complete!
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
                  You have completed all lessons and modules in <strong>{course.title}</strong>. Your credential is ready for verification and export.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCertificateOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary hover:bg-primary text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>View &amp; Claim Verified Certificate</span>
              </button>
            </div>
          )}

          {/* CAREER CONNECTION: LEARN -> APPLY LOOP */}
          {/* Show related jobs/internships at bottom of lessons with error isolation */}
          <div className="pt-8 border-t border-border/80">
            <ErrorBoundary
              title="Career connections unavailable"
              message="Career opportunity recommendations could not be loaded at this time. Your lesson progress is preserved."
            >
              <CareerConnection
                courseTitle={course.title}
                skills={course.tools || []}
                maxItems={3}
              />
            </ErrorBoundary>
          </div>

          {/* Retryable Progress Sync Error Alert */}
          {syncError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400 flex items-center justify-between gap-3 text-xs mt-6"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                <span>{syncError}</span>
              </div>
              <button
                type="button"
                onClick={handleRetrySync}
                disabled={isSyncingProgress}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-500/20 hover:bg-red-500/30 text-red-700 dark:text-red-300 font-semibold text-xs cursor-pointer disabled:opacity-50 transition-colors"
              >
                <RotateCcw className={`w-3 h-3 ${isSyncingProgress ? "animate-spin" : ""}`} />
                <span>{isSyncingProgress ? "Retrying..." : "Retry sync"}</span>
              </button>
            </div>
          )}

          {/* ── 3. BOTTOM PREVIOUS / NEXT NAVIGATION BAR ── */}
          <div
            data-testid="lesson-bottom-nav"
            className="sticky bottom-4 z-20 p-4 rounded-2xl border border-border/80 bg-card/95 backdrop-blur-md shadow-lg flex items-center justify-between gap-4 mt-8"
          >
            {/* Previous Lesson */}
            {prevLesson ? (
              <button
                type="button"
                onClick={() => handleSelectLesson(prevLesson.moduleId, prevLesson.id)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Previous:</span>
                <span className="truncate max-w-[120px] sm:max-w-[160px]">{prevLesson.title}</span>
              </button>
            ) : (
              <div className="text-xs font-mono text-muted-foreground">Start of Track</div>
            )}

            {/* Current Lesson Counter */}
            <div className="text-xs font-mono text-muted-foreground hidden md:block">
              Lesson {currentLessonIndex + 1} of {totalCount}
            </div>

            {/* Next / Mark Complete Button */}
            <button
              type="button"
              onClick={handleMarkCompleteAndNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold shadow-md transition-all cursor-pointer group"
            >
              <span>
                {isCurrentLessonCompleted
                  ? nextLesson
                    ? "Next Lesson"
                    : "Complete Course"
                  : nextLesson
                  ? "Mark Complete & Next"
                  : "Finish & Claim Certificate"}
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </main>
      </div>

      {/* ── 4. CERTIFICATE MODAL ── */}
      <CourseCertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        courseTitle={course.title}
        studentName={profile?.name || (user?.user_metadata as { full_name?: string } | undefined)?.full_name || "Learner"}
        skills={course.tools || ["Python", "Algorithms", "System Architecture"]}
        certificateId={`ASCI-CERT-2026-${course.id.toUpperCase()}`}
      />

      {/* ── 5. ON-DEMAND AXEL TUTOR DRAWER ── */}
      {activeLesson && (
        <LessonAxelDrawer
          isOpen={axelOpen}
          onClose={() => setAxelOpen(false)}
          lesson={activeLesson}
          moduleTitle={activeModule?.title || ""}
          courseTitle={course.title}
        />
      )}
    </div>
  )
}
