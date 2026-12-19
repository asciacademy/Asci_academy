"use client"

import React, { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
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
  Filter,
  Layers,
  GraduationCap,
  Play,
  TrendingUp,
  FileCheck,
  ChevronRight,
  ExternalLink,
} from "lucide-react"
import { CourseMarketplace } from "@/components/courses/course-marketplace"
import { CURRICULUM_COURSES, type CurriculumCourse } from "@/lib/curriculum-data"
import { LEARNING_PATHS } from "@/lib/learning-paths-data"
import { LearningPathCard } from "@/components/cards/learning-path-card"
import { CertificatesHub } from "@/components/certificates/certificates-hub"
import { CANONICAL_SKILL_CATALOG } from "@/lib/student-intelligence/skill-taxonomy"
import { useEnrollments } from "@/lib/user-learning-store"
import { useAuth } from "@/context/auth-context"
import { Badge } from "@/components/ui/badge"
import { CourseCard } from "@/components/design-system"

import { LearnHome } from "./learn-home"

export type LearnTabId = "home" | "courses" | "my-learning" | "paths" | "certificates" | "skills"

interface LearnHubProps {
  initialTab?: LearnTabId
}

export function LearnHub({ initialTab = "home" }: LearnHubProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { enrollments } = useEnrollments()
  const { user, profile } = useAuth()

  // Read current tab from query param or fallback to initialTab
  const queryTab = searchParams.get("tab") as LearnTabId | null
  const [activeTab, setActiveTab] = useState<LearnTabId>(
    queryTab && ["home", "courses", "my-learning", "paths", "certificates", "skills"].includes(queryTab)
      ? queryTab
      : initialTab
  )

  useEffect(() => {
    if (!queryTab || !["home", "courses", "my-learning", "paths", "certificates", "skills"].includes(queryTab)) return
    let active = true
    queueMicrotask(() => { if (active) setActiveTab(queryTab) })
    return () => { active = false }
  }, [queryTab])

  const handleTabChange = (tabId: LearnTabId) => {
    setActiveTab(tabId)
    const params = new URLSearchParams(searchParams.toString())
    params.set("tab", tabId)
    router.replace(`/learn?${params.toString()}`, { scroll: false })
  }

  // Skills search and category filter
  const [skillSearch, setSkillSearch] = useState("")
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>("All")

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
        selectedSkillCategory === "All" || skill.category === selectedSkillCategory
      return matchesSearch && matchesCategory
    })
  }, [skillSearch, selectedSkillCategory])

  // Completed courses count
  const completedCoursesCount = useMemo(() => {
    return enrollments.filter((e) => (e.progressPercent || 0) >= 100).length
  }, [enrollments])

  const activeCoursesCount = useMemo(() => {
    return enrollments.filter((e) => (e.progressPercent || 0) < 100).length
  }, [enrollments])

  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      {/* ── 1. BREADCRUMBS & CONTEXT (WHERE AM I?) ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono mb-1.5">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-semibold">Learn</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary font-bold capitalize">{activeTab.replace("-", " ")}</span>
          </nav>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold text-foreground tracking-tight">
            Engineering Learning &amp; Mastery
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
            Acquire production-grade systems, algorithms, and full-stack engineering skills. Step-through visualizers, sandboxes, and verified credentials.
          </p>
        </div>

        {/* Quick Orientation Stats */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-2xl bg-card border border-border flex items-center gap-3 shadow-2xs">
            <div className="p-1.5 rounded-xl bg-primary/10 text-primary">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-mono">Enrolled</div>
              <div className="text-sm font-bold text-foreground font-mono">{enrollments.length} Tracks</div>
            </div>
          </div>

          <div className="px-3.5 py-2 rounded-2xl bg-card border border-border flex items-center gap-3 shadow-2xs">
            <div className="p-1.5 rounded-xl bg-primary/10 text-primary">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-mono">Credentials</div>
              <div className="text-sm font-bold text-foreground font-mono">{completedCoursesCount} Verified</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. SUB-NAVIGATION TABS (PROGRESSIVE DISCLOSURE) ── */}
      <div className="flex items-center gap-2 p-1.5 rounded-full bg-secondary/60 border border-border w-full sm:w-fit overflow-x-auto scrollbar-none">
        <button
          type="button"
          onClick={() => handleTabChange("home")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "home"
              ? "bg-card text-foreground shadow-xs border border-border font-bold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Sparkles className="h-4 w-4 text-primary" />
          <span>Learn Home</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("courses")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "courses"
              ? "bg-card text-foreground shadow-xs border border-border font-bold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <BookOpen className="h-4 w-4 text-primary" />
          <span>Courses</span>
          <Badge variant="secondary" className="text-[10px] px-2 py-0 font-mono rounded-full">
            {CURRICULUM_COURSES.length}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("my-learning")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "my-learning"
              ? "bg-card text-foreground shadow-xs border border-border font-bold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <GraduationCap className="h-4 w-4 text-primary" />
          <span>My Learning</span>
          {activeCoursesCount > 0 && (
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          )}
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("paths")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "paths"
              ? "bg-card text-foreground shadow-xs border border-border font-bold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Compass className="h-4 w-4 text-indigo-500" />
          <span>Learning Paths</span>
          <Badge variant="secondary" className="text-[10px] px-2 py-0 font-mono rounded-full">
            {LEARNING_PATHS.length}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("certificates")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "certificates"
              ? "bg-card text-foreground shadow-xs border border-border font-bold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Award className="h-4 w-4 text-amber-500" />
          <span>Certificates</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("skills")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "skills"
              ? "bg-card text-foreground shadow-xs border border-border font-bold"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Code2 className="h-4 w-4 text-purple-500" />
          <span>Skills</span>
          <Badge variant="secondary" className="text-[10px] px-2 py-0 font-mono rounded-full">
            {CANONICAL_SKILL_CATALOG.length}
          </Badge>
        </button>
      </div>

      {/* ── 3. TAB PANELS ── */}
      <div>
        {/* SUB-VIEW 0: LEARN HOME (CONTINUE, MY COURSES, PATHS, RECOMMENDED, SKILLS, CERTIFICATES) */}
        {activeTab === "home" && (
          <div className="space-y-6">
            <LearnHome />
          </div>
        )}

        {/* SUB-VIEW 1: COURSES CATALOG */}
        {activeTab === "courses" && (
          <div className="space-y-6">
            <CourseMarketplace initialCourses={CURRICULUM_COURSES} />
          </div>
        )}

        {/* SUB-VIEW 2: MY LEARNING */}
        {activeTab === "my-learning" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <h2 className="text-xl font-bold font-sans text-foreground">
                  Your Active Learning Tracks
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Pick up right where you left off. Every lesson completed advances your career goal readiness.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleTabChange("courses")}
                className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline w-fit"
              >
                <span>Browse All {CURRICULUM_COURSES.length} Courses</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {enrollments.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-card/60 p-8 sm:p-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h3 className="text-base font-bold text-foreground">No active courses yet</h3>
                  <p className="text-xs text-muted-foreground">
                    You haven&apos;t enrolled in any engineering courses yet. Explore our curriculum to begin your career journey.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleTabChange("courses")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary-hover transition-all cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Explore Courses</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {enrollments.map((enr) => {
                  const courseData = CURRICULUM_COURSES.find(
                    (c) => c.slug === enr.slug || c.id === enr.id || c.slug === (enr as any).courseId
                  )
                  const percent = Math.min(100, Math.max(0, enr.progressPercent || 0))

                  return (
                    <CourseCard
                      key={enr.id || enr.slug}
                      id={enr.id}
                      slug={enr.slug || enr.id}
                      title={enr.title || courseData?.title || "Enrolled Course"}
                      description={courseData?.description}
                      category={enr.category || courseData?.category || "Engineering"}
                      level={courseData?.level || "Intermediate"}
                      duration={courseData?.duration_hours ? `${courseData.duration_hours}h total` : "Self-paced"}
                      lessonsCount={enr.totalLessons || 12}
                      progress={percent}
                      isEnrolled={true}
                      href={`/courses/${enr.slug || enr.id}/learn`}
                    />
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* SUB-VIEW 3: LEARNING PATHS */}
        {activeTab === "paths" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <h2 className="text-xl font-bold font-sans text-foreground">
                  Career Learning Roadmaps
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  End-to-end multi-course sequences designed for specific high-growth engineering roles.
                </p>
              </div>

              <div className="text-xs font-mono text-muted-foreground">
                Showing {LEARNING_PATHS.length} verified roadmaps
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LEARNING_PATHS.map((path) => (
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
          </div>
        )}

        {/* SUB-VIEW 4: CERTIFICATES */}
        {activeTab === "certificates" && (
          <div className="space-y-6">
            <CertificatesHub />
          </div>
        )}

        {/* SUB-VIEW 5: SKILLS TAXONOMY */}
        {activeTab === "skills" && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <h2 className="text-xl font-bold font-sans text-foreground">
                  Engineering Skill Taxonomy
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Benchmark your capabilities across canonical programming languages, system architecture, and AI models.
                </p>
              </div>

              {/* Search & Category Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    value={skillSearch}
                    onChange={(e) => setSkillSearch(e.target.value)}
                    placeholder="Search skills..."
                    className="pl-8 pr-3 py-1.5 text-xs rounded-full bg-card border border-border text-foreground placeholder:text-muted-foreground w-44 sm:w-56 focus:outline-hidden focus:border-primary"
                  />
                </div>

                <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
                  {skillCategories.slice(0, 5).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedSkillCategory(cat)}
                      className={`px-3 py-1 text-xs rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        selectedSkillCategory === cat
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.skill_id}
                  className="rounded-2xl border border-border bg-card p-5 space-y-3 hover:border-primary/40 transition-colors shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10">
                      {skill.category}
                    </span>
                    <Badge variant="outline" className="text-[10px] font-mono rounded-full">
                      {skill.difficulty}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-foreground">{skill.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  {skill.related_skills?.length > 0 && (
                    <div className="pt-2 border-t border-border/60 flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-mono text-muted-foreground">Related:</span>
                      {skill.related_skills.slice(0, 3).map((r) => (
                        <span
                          key={r}
                          className="px-2.5 py-0.5 rounded-full bg-secondary text-foreground text-[10px] font-mono"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-2">
                    <Link
                      href={`/career?tab=skill-gap&skill=${encodeURIComponent(skill.name)}`}
                      className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline"
                    >
                      <span>Check Role Benchmark</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
