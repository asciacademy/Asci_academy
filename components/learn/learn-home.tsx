"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  BookOpen,
  Compass,
  Award,
  Sparkles,
  Code2,
  CheckCircle2,
  Clock,
  ArrowRight,
  Search,
  Layers,
  GraduationCap,
  Play,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Target,
} from "lucide-react"
import { CURRICULUM_COURSES, type CurriculumCourse } from "@/lib/curriculum-data"
import { LEARNING_PATHS } from "@/lib/learning-paths-data"
import { LearningPathCard } from "@/components/cards/learning-path-card"
import { CertificatesHub } from "@/components/certificates/certificates-hub"
import { CANONICAL_SKILL_CATALOG } from "@/lib/student-intelligence/skill-taxonomy"
import { useEnrollments } from "@/lib/user-learning-store"
import { LearningProgressTracker } from "@/lib/learning/progress-tracker"
import { useAuth } from "@/context/auth-context"
import { CourseCard } from "./course-card"
import { BrandIcon } from "@/components/ui/brand-icon"
import { detectTechIcon } from "@/components/cards/course-card"

export type LearnHomeSection = "all" | "continue" | "my-courses" | "paths" | "recommended" | "skills" | "certificates"

export interface LearnHomeProps {
  initialSection?: LearnHomeSection
}

export function LearnHome({ initialSection = "all" }: LearnHomeProps) {
  const { user } = useAuth()
  const { enrollments } = useEnrollments()
  const [activeSection, setActiveSection] = useState<LearnHomeSection>(initialSection)
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([])
  const [skillSearch, setSkillSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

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

  // 1. ACTIVE / CONTINUE LEARNING COURSE
  // Pick enrolled course with progress > 0 and < 100, or first enrolled course, or fallback to premier Python course
  const continueCourse = useMemo(() => {
    // Check enrolled courses with progress
    for (const enr of enrollments) {
      const match = CURRICULUM_COURSES.find(
        (c) => c.slug === enr.slug || c.id === enr.id || c.slug === (enr as any).courseId
      )
      if (match) {
        const stats = LearningProgressTracker.getCourseProgress(match, completedLessonIds)
        if (stats.progressPercent < 100) {
          return {
            course: match,
            stats,
          }
        }
      }
    }

    // Default to Python course
    const fallback =
      CURRICULUM_COURSES.find((c) => c.slug === "python") ||
      CURRICULUM_COURSES[0]

    const stats = LearningProgressTracker.getCourseProgress(fallback, completedLessonIds)
    return {
      course: fallback,
      stats,
    }
  }, [enrollments, completedLessonIds])

  // 2. MY COURSES (Enrolled list or active set)
  const myCoursesList = useMemo(() => {
    if (enrollments.length > 0) {
      return enrollments.map((enr) => {
        const course = CURRICULUM_COURSES.find(
          (c) => c.slug === enr.slug || c.id === enr.id || c.slug === (enr as any).courseId
        ) || {
          id: enr.id,
          title: enr.title || "Enrolled Course",
          slug: enr.slug || enr.id,
          description: "Active engineering curriculum track.",
          category: (enr.category || "Programming") as any,
          level: "Intermediate" as const,
          weeks: "6 Weeks",
          duration_hours: 40,
          lessons: enr.totalLessons || 12,
          projects: 2,
          certificate: "ASCI Accredited",
          is_premium: false,
          tools: ["Python", "FastAPI"],
          modules: [],
        }
        const stats = LearningProgressTracker.getCourseProgress(course, completedLessonIds)
        return {
          course,
          stats,
        }
      })
    }

    // If no enrollments yet, present recommended starter tracks
    return CURRICULUM_COURSES.slice(0, 3).map((course) => {
      const stats = LearningProgressTracker.getCourseProgress(course, completedLessonIds)
      return { course, stats }
    })
  }, [enrollments, completedLessonIds])

  // 3. RECOMMENDED COURSES
  const recommendedCourses = useMemo(() => {
    // Recommend top high-growth courses different from the active one
    return CURRICULUM_COURSES.filter(
      (c) => c.slug !== continueCourse.course.slug
    ).slice(0, 4)
  }, [continueCourse])

  // 4. SKILLS TAXONOMY
  const skillCategories = useMemo(() => {
    const set = new Set<string>()
    CANONICAL_SKILL_CATALOG.forEach((s) => set.add(s.category))
    return ["All", ...Array.from(set)]
  }, [])

  const filteredSkills = useMemo(() => {
    return CANONICAL_SKILL_CATALOG.filter((skill) => {
      const matchesSearch =
        skill.name.toLowerCase().includes(skillSearch.toLowerCase()) ||
        skill.description.toLowerCase().includes(skillSearch.toLowerCase())
      const matchesCategory =
        selectedCategory === "All" || skill.category === selectedCategory
      return matchesSearch && matchesCategory
    }).slice(0, 6)
  }, [skillSearch, selectedCategory])

  const skillsGained = LearningProgressTracker.getSkillsGained()

  return (
    <div
      data-testid="learn-home-root"
      className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12"
    >
      {/* ── BREADCRUMBS & HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono mb-1.5">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-semibold">Learn</span>
          </nav>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold text-foreground tracking-tight">
            ASCI Learning &amp; Engineering Mastery
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
            Gain production competence across Systems, AI, and Full-Stack Engineering. Connected directly to career openings.
          </p>
        </div>

        {/* Quick Career Connection Banner */}
        <Link
          href="/discover"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/80 hover:bg-secondary border border-border text-foreground text-xs font-semibold transition-all w-fit shrink-0"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Explore Career Opportunities</span>
          <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
        </Link>
      </div>

      {/* ── SUB-NAVIGATION BAR (Filter by Section) ── */}
      <div className="flex items-center gap-2 p-1.5 rounded-full bg-secondary/60 border border-border w-full sm:w-fit overflow-x-auto scrollbar-none">
        {[
          { id: "all", label: "Overview", icon: BookOpen },
          { id: "continue", label: "Continue Learning", icon: Play },
          { id: "my-courses", label: "My Courses", icon: GraduationCap },
          { id: "paths", label: "Learning Paths", icon: Compass },
          { id: "recommended", label: "Recommended", icon: Sparkles },
          { id: "skills", label: "Skills", icon: Code2 },
          { id: "certificates", label: "Certificates", icon: Award },
        ].map((tab) => {
          const Icon = tab.icon
          const isActive = activeSection === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id as LearnHomeSection)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? "bg-card text-foreground shadow-xs border border-border font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {/* 1. CONTINUE LEARNING SECTION                                             */}
      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {(activeSection === "all" || activeSection === "continue") && (
        <section data-testid="learn-home-continue-learning" className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4 text-primary" />
              <h2 className="text-lg sm:text-xl font-bold font-sans text-foreground">
                Continue Learning
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">Pick up where you left off</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {/* Detailed Spotlight Hero Card */}
              <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <BrandIcon
                        name={detectTechIcon(continueCourse.course.slug, continueCourse.course.category)}
                        className="w-8 h-8"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-mono font-bold uppercase">
                          {continueCourse.course.level}
                        </span>
                        <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{continueCourse.course.duration_hours || 40} Hours</span>
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground mt-1">
                        {continueCourse.course.title}
                      </h3>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono text-muted-foreground">Completion</div>
                    <div className="text-lg font-bold font-mono text-foreground">
                      {continueCourse.stats.progressPercent}%
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded-full bg-secondary overflow-hidden border border-border/40">
                    <div
                      className="h-full bg-primary transition-all duration-300 rounded-full"
                      style={{ width: `${continueCourse.stats.progressPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span>
                      {continueCourse.stats.completedLessonsCount} of {continueCourse.stats.totalLessonsCount} lessons finished
                    </span>
                    <span>
                      {continueCourse.stats.totalLessonsCount - continueCourse.stats.completedLessonsCount} lessons remaining
                    </span>
                  </div>
                </div>

                {/* Current lesson preview */}
                <div className="p-4 rounded-2xl bg-secondary/40 border border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-primary" />
                      <span>Current Lesson</span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-foreground">
                      {continueCourse.stats.currentLessonTitle || "Introduction to Architecture & Workflows"}
                    </div>
                  </div>

                  <Link
                    href={`/courses/${continueCourse.course.slug}/learn`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-bold text-xs shadow-md hover:bg-primary-hover transition-all cursor-pointer shrink-0"
                  >
                    <span>Continue Track</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Quick Stat / Learning Loop Summary Card */}
            <div className="rounded-2xl border border-border/80 bg-card p-6 flex flex-col justify-between space-y-6 shadow-2xs">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-wider">
                  <Target className="w-4 h-4" />
                  <span>Curriculum Momentum</span>
                </div>
                <h4 className="text-base font-bold text-foreground">
                  The LEARN → APPLY Pathway
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Completing lessons in this track directly qualifies you for verified industry roles matched to your career goal.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-border/60 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Skills Gained:</span>
                  <span className="font-bold text-primary">{skillsGained.length} Verified</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Projects Done:</span>
                  <span className="font-bold text-foreground">
                    {LearningProgressTracker.getCompletedProjects().length} Completed
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Target Role:</span>
                  <span className="font-bold text-foreground">AI Systems Engineer</span>
                </div>
              </div>

              <Link
                href="/discover"
                className="w-full py-2.5 px-4 rounded-full border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold text-center transition-colors block"
              >
                View Matched Roles
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {/* 2. MY COURSES SECTION                                                    */}
      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {(activeSection === "all" || activeSection === "my-courses") && (
        <section data-testid="learn-home-my-courses" className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-primary" />
              <h2 className="text-lg sm:text-xl font-bold font-sans text-foreground">
                My Courses
              </h2>
            </div>
            <Link
              href="/courses"
              className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
            >
              <span>Explore All Courses</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {myCoursesList.map(({ course, stats }) => (
              <CourseCard
                key={course.id || course.slug}
                slug={course.slug}
                title={course.title}
                level={course.level}
                duration={course.duration_hours ? `${course.duration_hours}h` : course.weeks}
                progress={stats.progressPercent}
                currentLesson={stats.currentLessonTitle}
                currentModuleId={stats.currentModuleId}
                currentLessonId={stats.currentLessonId}
                category={course.category}
                lessonsCount={stats.totalLessonsCount}
                completedLessonsCount={stats.completedLessonsCount}
              />
            ))}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {/* 3. LEARNING PATHS SECTION                                                */}
      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {(activeSection === "all" || activeSection === "paths") && (
        <section data-testid="learn-home-learning-paths" className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-500" />
              <h2 className="text-lg sm:text-xl font-bold font-sans text-foreground">
                Learning Paths &amp; Career Roadmaps
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {LEARNING_PATHS.length} verified paths
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEARNING_PATHS.slice(0, 3).map((path) => (
              <LearningPathCard
                key={path.id}
                slug={path.slug}
                title={path.title}
                role={path.role}
                description={path.description}
                duration={path.duration}
                coursesCount={path.coursesCount}
                projectsCount={path.projectsCount}
                challengesCount={path.challengesCount}
                brand={path.brand}
                skills={path.skills}
              />
            ))}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {/* 4. RECOMMENDED COURSES SECTION                                           */}
      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {(activeSection === "all" || activeSection === "recommended") && (
        <section data-testid="learn-home-recommended-courses" className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h2 className="text-lg sm:text-xl font-bold font-sans text-foreground">
                Recommended Courses
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Tailored to your career milestones
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendedCourses.map((course) => {
              const stats = LearningProgressTracker.getCourseProgress(course, completedLessonIds)
              return (
                <CourseCard
                  key={course.id || course.slug}
                  slug={course.slug}
                  title={course.title}
                  level={course.level}
                  duration={course.duration_hours ? `${course.duration_hours}h` : course.weeks}
                  progress={stats.progressPercent}
                  currentLesson={stats.currentLessonTitle}
                  currentModuleId={stats.currentModuleId}
                  currentLessonId={stats.currentLessonId}
                  category={course.category}
                  lessonsCount={stats.totalLessonsCount}
                />
              )
            })}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {/* 5. SKILLS TAXONOMY SECTION                                               */}
      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {(activeSection === "all" || activeSection === "skills") && (
        <section data-testid="learn-home-skills" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-purple-500" />
              <h2 className="text-lg sm:text-xl font-bold font-sans text-foreground">
                Engineering Skills Taxonomy
              </h2>
            </div>

            {/* Quick search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                value={skillSearch}
                onChange={(e) => setSkillSearch(e.target.value)}
                placeholder="Search skills (e.g. Python, SQL)..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-full bg-card border border-border text-foreground placeholder:text-muted-foreground w-56 focus:outline-hidden focus:border-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill) => {
              const isEarned = skillsGained.includes(skill.name)
              return (
                <div
                  key={skill.skill_id}
                  className="rounded-2xl border border-border bg-card p-4 space-y-2 hover:border-primary/40 transition-colors shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10">
                      {skill.category}
                    </span>
                    {isEarned ? (
                      <span className="flex items-center gap-1 text-[10px] font-mono text-primary font-bold bg-primary/10 px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Mastered</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {skill.difficulty}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-foreground">{skill.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {skill.description}
                  </p>

                  <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                    <Link
                      href={`/career?tab=skill-gap&skill=${encodeURIComponent(skill.name)}`}
                      className="text-[11px] font-mono text-primary hover:underline flex items-center gap-1"
                    >
                      <span>Role Benchmark</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      ASCI Standard
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {/* 6. CERTIFICATES SECTION                                                  */}
      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {(activeSection === "all" || activeSection === "certificates") && (
        <section data-testid="learn-home-certificates" className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <h2 className="text-lg sm:text-xl font-bold font-sans text-foreground">
                Verified Certificates &amp; Credentials
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Cryptographically verified
            </span>
          </div>

          <CertificatesHub />
        </section>
      )}
    </div>
  )
}
