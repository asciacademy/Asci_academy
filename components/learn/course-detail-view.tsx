"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  User,
  ChevronRight,
  Share2,
  FolderGit2,
  Check,
} from "lucide-react"
import type { CurriculumCourse } from "@/lib/curriculum-data"
import { CurriculumSection } from "./curriculum-section"
import { CareerConnection } from "./career-connection"
import { useEnrollments } from "@/lib/user-learning-store"
import { useSavedEnrollment } from "@/components/enroll-modal"
import { BrandIcon } from "@/components/ui/brand-icon"
import { detectTechIcon } from "@/components/cards/course-card"

export interface CourseDetailViewProps {
  course: CurriculumCourse
  providerName?: string
  instructorName?: string
  instructorRole?: string
}

export function CourseDetailView({
  course,
  providerName = "ASCI Engineering Academy",
  instructorName = "ASCI curriculum team",
  instructorRole,
}: CourseDetailViewProps) {
  const router = useRouter()
  const { enroll } = useEnrollments()
  const { enrolling, enrollmentError, saveEnrollment } = useSavedEnrollment()
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([])
  const [progressLoaded, setProgressLoaded] = useState(false)
  const [savedEnrollmentSlug, setSavedEnrollmentSlug] = useState<string | null>(null)
  const [shareState, setShareState] = useState<"idle" | "copying" | "copied" | "error">("idle")
  const shareInFlight = useRef(false)

  // The shared tracker has demo fallbacks. Read only persisted browser records here;
  // neither these IDs nor the local enrollment store verify account enrollment.
  useEffect(() => {
    const refreshProgress = () => {
      try {
        const raw = window.localStorage.getItem("asci_completed_lessons_v1")
        const saved: unknown = raw ? JSON.parse(raw) : []
        setCompletedLessonIds(Array.isArray(saved) ? saved.filter((id): id is string => typeof id === "string").map(id => id.toLowerCase().trim()) : [])
      } catch {
        setCompletedLessonIds([])
      }
      setProgressLoaded(true)
    }
    refreshProgress()

    const handleUpdate = () => refreshProgress()
    window.addEventListener("asci-learning-progress-update", handleUpdate)
    window.addEventListener("storage", handleUpdate)
    return () => {
      window.removeEventListener("asci-learning-progress-update", handleUpdate)
      window.removeEventListener("storage", handleUpdate)
    }
  }, [])

  const publishedModules = (course.modules ?? []).map(courseModule => ({ ...courseModule, lessons: courseModule.lessons ?? [] }))
  const lessons = [...new Map(publishedModules.flatMap(courseModule => courseModule.lessons.map(lesson => ({ ...lesson, moduleId: courseModule.id }))).map(lesson => [lesson.id.toLowerCase().trim(), lesson])).values()]
  const completedSet = new Set(completedLessonIds)
  const completedCount = lessons.filter(lesson => completedSet.has(lesson.id.toLowerCase().trim())).length
  const allCompleted = lessons.length > 0 && completedCount === lessons.length
  const progressPercent = allCompleted ? 100 : lessons.length ? Math.min(99, Math.round(completedCount / lessons.length * 100)) : 0
  const nextLesson = lessons.find(lesson => !completedSet.has(lesson.id.toLowerCase().trim())) ?? lessons[0]
  const lessonHref = nextLesson ? `/courses/${encodeURIComponent(course.slug)}/learn/${encodeURIComponent(nextLesson.moduleId)}/${encodeURIComponent(nextLesson.id)}` : null
  const savedThisVisit = savedEnrollmentSlug === course.slug

  const handleEnroll = async () => {
    if (enrolling || !progressLoaded || !lessonHref) return
    if (savedThisVisit) {
      router.push(lessonHref)
      return
    }
    await saveEnrollment(course.slug, () => {
      setSavedEnrollmentSlug(course.slug)
      enroll({
        id: course.id,
        slug: course.slug,
        title: course.title,
        category: course.category,
        difficulty: course.level,
        modules: publishedModules.length,
        duration: course.duration_hours > 0 ? `${course.duration_hours}h` : course.weeks || "Self-paced",
        totalLessons: lessons.length,
        lessonsCompleted: completedCount,
        progressPercent,
      })
      router.push(lessonHref)
    })
  }

  const handleShare = async () => {
    if (shareInFlight.current) return
    shareInFlight.current = true
    setShareState("copying")
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable")
      await navigator.clipboard.writeText(window.location.href)
      setShareState("copied")
    } catch {
      setShareState("error")
    } finally {
      shareInFlight.current = false
    }
  }

  const skillsList = course.tools && course.tools.length > 0
    ? course.tools
    : [course.category]

  const techIcon = course.iconName || detectTechIcon(course.slug, course.category)

  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10">
      {/* ── BREADCRUMBS ── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/courses" className="hover:text-foreground transition-colors">
          Curriculum
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-semibold truncate max-w-xs sm:max-w-md">
          {course.title}
        </span>
      </nav>

      {/* ── COURSE HERO ── */}
      <section
        data-testid="course-detail-hero"
        className="rounded-3xl border border-border/80 bg-gradient-to-b from-card via-card to-secondary/20 p-6 sm:p-10 lg:p-12 shadow-xs space-y-8 relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            {/* Badges: Category + Level + Duration */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold uppercase tracking-wider">
                {course.category}
              </span>
              <span className="px-3 py-1 rounded-lg bg-secondary text-foreground border border-border text-xs font-mono font-semibold">
                Level: {course.level}
              </span>
              <span className="px-3 py-1 rounded-lg bg-secondary text-foreground border border-border text-xs font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                <span>Duration: {course.duration_hours ? `${course.duration_hours} Hours` : course.weeks || "Self-Paced"}</span>
              </span>
              {allCompleted && (
                <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Completed in this browser</span>
                </span>
              )}
            </div>

            {/* Course Title */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-sans font-bold text-foreground tracking-tight leading-tight">
              {course.title}
            </h1>

            {/* Provider & Instructor */}
            <div id="course-team" className="flex scroll-mt-36 items-center gap-3 pt-1 text-xs sm:text-sm text-muted-foreground">
              <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div>
                <div className="text-foreground font-semibold">
                  {instructorName}
                </div>
                <div className="text-xs text-muted-foreground">
                  {instructorRole ? `${instructorRole} · ` : ""}<span className="text-primary font-medium">{providerName}</span>
                </div>
              </div>
            </div>

            {/* Course Description */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-2">
              {course.description}
            </p>

            {/* Skills */}
            <div className="pt-2 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold">
                Skills: Target Competencies &amp; Technologies
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {skillsList.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-lg bg-secondary/80 border border-border/70 text-foreground text-xs font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card / CTA Box */}
          <div className="w-full lg:w-80 shrink-0 bg-card/90 backdrop-blur-md rounded-2xl border border-border p-6 shadow-md space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-border/60">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-secondary/80 border border-border flex items-center justify-center">
                  <BrandIcon name={techIcon} className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">Curriculum Track</div>
                  <div className="text-sm font-bold text-foreground">ASCI curriculum</div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Copy course link"
                disabled={shareState === "copying"}
                aria-busy={shareState === "copying"}
                className="min-h-11 min-w-11 touch-manipulation p-2 rounded-xl border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {shareState === "copied" ? <Check className="w-4 h-4 text-primary" /> : <Share2 className="w-4 h-4" />}
              </button>
            </div>
            {shareState !== "idle" && <p role={shareState === "error" ? "alert" : "status"} className="text-xs text-muted-foreground">{shareState === "copied" ? "Link copied." : shareState === "error" ? "Couldn’t copy the link. Try again or copy the address from your browser." : "Copying link…"}</p>}

            {/* Browser progress is intentionally separate from account enrollment. */}
            {progressLoaded && lessons.length > 0 && (
              <div className="space-y-2 p-3.5 rounded-xl bg-secondary/40 border border-border/60">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-muted-foreground">Browser-only progress</span>
                  <span className="font-bold text-foreground">{progressPercent}%</span>
                </div>
                <div role="progressbar" aria-label="Browser-only lesson progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent} className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="text-[11px] font-mono text-muted-foreground">
                  {completedCount} of {lessons.length} lessons marked complete on this device. Not verified account completion.
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              {enrollmentError && <p role="alert" className="text-sm text-destructive">{enrollmentError} You can retry below or browse the lessons without enrolling.</p>}
              {savedThisVisit && <p role="status" className="text-xs text-muted-foreground">Enrollment saved to your account.</p>}
              <button
                type="button"
                onClick={handleEnroll}
                disabled={enrolling || !progressLoaded || !lessonHref}
                aria-busy={enrolling}
                className="w-full touch-manipulation py-3.5 px-6 rounded-xl bg-[#F05A00] text-white font-bold text-sm shadow-md hover:bg-[#D94F00] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer group disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00] focus-visible:ring-offset-2"
              >
                <span>
                  {enrolling ? "Saving enrollment…" : enrollmentError ? "Retry enrollment" : !lessonHref ? "No lessons published" : !progressLoaded ? "Loading progress…" : savedThisVisit ? allCompleted ? "Review course" : "Continue learning" : completedCount > 0 ? "Enroll & continue" : "Enroll in course"}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              {lessonHref ? <Link href={lessonHref} className="flex min-h-11 touch-manipulation items-center justify-center rounded-xl text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">{completedCount > 0 ? allCompleted ? "Review lessons without enrolling" : "Read next lesson without enrolling" : "Browse lessons without enrolling"}</Link> : <Link href="/tutorials" className="flex min-h-11 items-center justify-center rounded-xl text-sm font-semibold text-primary hover:underline">Explore tutorials</Link>}

              <div className="flex items-center justify-center gap-2 text-xs font-mono text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Certificates require verified account completion.</span>
              </div>
            </div>

            {/* Track Specs */}
            <div className="space-y-2.5 pt-4 border-t border-border/60 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Modules:</span>
                <span className="font-bold text-foreground">{publishedModules.length} Modules</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Lessons:</span>
                <span className="font-bold text-foreground">
                  {lessons.length} published lessons
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Hands-on Projects:</span>
                <span className="font-bold text-foreground">{Number.isInteger(course.projects) && course.projects >= 0 ? `${course.projects} Projects` : "Not specified"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Credential:</span>
                <Link href="/certificates" className="font-bold text-primary hover:underline">Check eligibility</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COURSE NAVIGATION TABS ── */}
      <nav aria-label="Course sections" className="flex flex-wrap items-center gap-2 border-b border-border/80 pb-3 text-xs font-mono">
        <Link href="#course-curriculum" className="inline-flex min-h-11 items-center px-3.5 py-1.5 rounded-xl bg-[#F05A00] text-white font-bold shadow-2xs">Curriculum</Link>
        <Link href="#course-prerequisites" className="inline-flex min-h-11 items-center px-3.5 py-1.5 rounded-xl bg-secondary text-muted-foreground font-medium hover:text-foreground">Prerequisites</Link>
        <Link href="#course-outcomes" className="inline-flex min-h-11 items-center px-3.5 py-1.5 rounded-xl bg-secondary text-muted-foreground font-medium hover:text-foreground">Learning Outcomes</Link>
        {Boolean(course.highlights?.length) && <Link href="#course-projects" className="inline-flex min-h-11 items-center px-3.5 py-1.5 rounded-xl bg-secondary text-muted-foreground font-medium hover:text-foreground">Projects</Link>}
        <Link href="#course-career" className="inline-flex min-h-11 items-center px-3.5 py-1.5 rounded-xl bg-secondary text-muted-foreground font-medium hover:text-foreground">Career</Link>
        <Link href="/certificates" className="inline-flex min-h-11 items-center px-3.5 py-1.5 rounded-xl bg-secondary text-muted-foreground font-medium hover:text-foreground">Certificates</Link>
        <Link href="#course-team" className="inline-flex min-h-11 items-center px-3.5 py-1.5 rounded-xl bg-secondary text-muted-foreground font-medium hover:text-foreground">Course team</Link>
      </nav>

      {/* ── PREREQUISITES & PREPARATION ── */}
      <section id="course-prerequisites" className="scroll-mt-36 rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            Prerequisites &amp; Prior Knowledge
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <div className="p-4 rounded-xl border border-border/60 bg-secondary/20 space-y-1">
            <span className="font-bold text-foreground font-mono uppercase text-[11px] text-primary">Required Level: {course.level}</span>
            <p>
              {course.level === "Beginner"
                ? "No prior programming experience required. Basic familiarity with using a computer and a modern web browser."
                : course.level === "Intermediate"
                ? "Solid grasp of programming fundamentals (variables, loops, conditionals, functions) in any modern programming language."
                : course.level === "Advanced"
                ? "Experience building full applications, understanding HTTP APIs, and familiarity with data structures and systems design."
                : "Accessible to learners across backgrounds, with progressive milestones from basics to advanced patterns."}
            </p>
          </div>
          <div className="p-4 rounded-xl border border-border/60 bg-secondary/20 space-y-1">
            <span className="font-bold text-foreground font-mono uppercase text-[11px] text-primary">Environment &amp; Tooling</span>
            <p>
              All interactive exercises run directly in your browser with zero local software installation required. Optional local setup guides are provided for code repositories.
            </p>
          </div>
        </div>
      </section>

      {/* ── LEARNING OUTCOMES & VERIFIED COMPETENCIES ── */}
      <section id="course-outcomes" className="scroll-mt-36 rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-primary" />
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            Learning Outcomes &amp; Core Competencies
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {[
            `Master core idioms and engineering practices in ${course.tools?.slice(0, 2).join(" & ") || course.title}.`,
            "Deconstruct complex problem statements into modular, testable software components.",
            "Write robust, maintainable code following industry patterns and peer-review practices.",
            "Demonstrate concrete technical evidence through guided portfolio projects.",
          ].map((outcome, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-border/60 bg-secondary/20 flex items-start gap-3">
              <div className="p-1 rounded-lg bg-primary/10 text-primary mt-0.5 shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs sm:text-sm text-foreground leading-relaxed">{outcome}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CURRICULUM SECTION ── */}
      <section id="course-curriculum" className="scroll-mt-36">
        <p className="mb-3 text-xs text-muted-foreground">Lesson checkmarks below reflect browser-only progress, not verified account completion.</p>
        <CurriculumSection
          courseSlug={course.slug}
          modules={publishedModules}
          completedLessonIds={completedLessonIds}
          currentLessonId={nextLesson?.id}
        />
      </section>

      {/* ── HANDS-ON PROJECTS & HIGHLIGHTS ── */}
      {course.highlights && course.highlights.length > 0 && (
        <section id="course-projects" className="scroll-mt-36 rounded-2xl border border-border/80 bg-card p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-primary" />
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              What You Will Build &amp; Master
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {course.highlights.map((h, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-border/60 bg-secondary/20 flex items-start gap-3"
              >
                <div className="p-1 rounded-lg bg-primary/10 text-primary mt-0.5 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm text-foreground leading-relaxed">{h}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── CAREER CONNECTION: LEARN -> APPLY LOOP ── */}
      <section id="course-career" className="scroll-mt-36">
        <CareerConnection
          courseTitle={course.title}
          skills={skillsList}
          maxItems={3}
        />
      </section>
    </div>
  )
}
