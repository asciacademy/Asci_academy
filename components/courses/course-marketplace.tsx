"use client"

import React, { useState, useMemo, useCallback } from "react"
import Link from "next/link"
import {
  Compass,
  Search,
  Filter,
  RotateCcw,
  Sparkles,
  Play,
  CheckCircle2,
  Layers,
  BookOpen,
  Clock,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Target,
  Award,
} from "lucide-react"
import { CourseCard } from "@/components/cards/course-card"
import { ContinueLearningCard } from "@/components/cards/continue-learning-card"
import { SearchBar } from "@/components/discovery/search-bar"
import { DiscoveryGrid } from "@/components/discovery/discovery-grid"
import { useEnrollments } from "@/lib/user-learning-store"
import { useCareerIntelligence } from "@/lib/career-intelligence"
import { LEARNING_PATHS } from "@/lib/learning-paths-data"
import type { CurriculumCourse } from "@/lib/curriculum-data"

interface CourseMarketplaceProps {
  initialCourses: CurriculumCourse[]
}

type LearnTab = "all" | "my-path" | "continue" | "explore"
type OrganizeBy = "career" | "skill" | "level" | "technology" | "goal"

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"]
const DURATIONS = ["All", "< 4 Weeks", "4–8 Weeks", "> 8 Weeks"]
const LANGUAGES = ["All", "Python", "JavaScript", "TypeScript", "Go", "Java", "C++", "Rust", "SQL"]
const CAREER_GOALS = ["All", "AI Engineer", "Full Stack Developer", "Backend Engineer", "Data Scientist", "Cloud Engineer"]
const LEARNING_GOALS = [
  "All",
  "Job-Ready Foundations",
  "Interview Prep & DSA",
  "Production Capstones",
  "Deep Tech Specialization",
]

export function CourseMarketplace({ initialCourses }: CourseMarketplaceProps) {
  const { enrollments } = useEnrollments()
  const { preferences, careerProfile } = useCareerIntelligence()

  // Top Section Switcher: My Path, Continue Learning, Explore (or All)
  const [activeTab, setActiveTab] = useState<LearnTab>("all")

  // Explore Organization Dimension
  const [organizeBy, setOrganizeBy] = useState<OrganizeBy>("career")

  // Search
  const [searchQuery, setSearchQuery] = useState("")

  // 7 Required Filters: level, skill, technology, duration, career goal, language, certificate
  const [selectedLevel, setSelectedLevel] = useState("All")
  const [selectedSkill, setSelectedSkill] = useState("All")
  const [selectedTech, setSelectedTech] = useState("All")
  const [selectedDuration, setSelectedDuration] = useState("All")
  const [selectedCareerGoal, setSelectedCareerGoal] = useState("All")
  const [selectedLanguage, setSelectedLanguage] = useState("All")
  const [onlyCertificate, setOnlyCertificate] = useState(false)

  // Determine user's active career path from preferences or careerProfile or default to AI Engineer
  const userCareerPathTitle =
    preferences?.targetRoles?.[0] ||
    careerProfile?.target_roles?.[0] ||
    "AI Engineer"
  const currentLearningPath = useMemo(() => {
    return (
      LEARNING_PATHS.find(
        (p) =>
          p.title.toLowerCase().includes(userCareerPathTitle.toLowerCase()) ||
          userCareerPathTitle.toLowerCase().includes(p.title.toLowerCase())
      ) || LEARNING_PATHS[0]
    )
  }, [userCareerPathTitle])

  // Extract unique skills & technologies dynamically from courses
  const allSkills = useMemo(() => {
    const set = new Set<string>()
    initialCourses.forEach((c) => {
      c.tools?.forEach((t) => set.add(t))
      if (c.category) set.add(c.category)
    })
    return ["All", ...Array.from(set).slice(0, 15)]
  }, [initialCourses])

  const allTechnologies = useMemo(() => {
    const set = new Set<string>()
    initialCourses.forEach((c) => {
      c.tools?.forEach((t) => set.add(t))
    })
    return ["All", ...Array.from(set).slice(0, 15)]
  }, [initialCourses])

  // Map enrolled courses for instant progress lookup
  const enrollmentMap = useMemo(() => {
    const map = new Map<string, any>()
    enrollments.forEach((e) => {
      if (e.slug) map.set(e.slug.toLowerCase(), e)
      if (e.id) map.set(e.id.toLowerCase(), e)
    })
    return map
  }, [enrollments])

  // 1–3 Prioritized Active Courses for "Continue Learning"
  const activeContinueCourses = useMemo(() => {
    if (enrollments && enrollments.length > 0) {
      return enrollments.slice(0, 3).map((enr, idx) => {
        const fullCourse = initialCourses.find(
          (c) => c.slug.toLowerCase() === enr.slug?.toLowerCase() || c.id.toLowerCase() === enr.id?.toLowerCase()
        )
        const currentModule = fullCourse?.modules?.[1]?.title || fullCourse?.modules?.[0]?.title || "Module 1: Foundations"
        const currentLesson = fullCourse?.modules?.[1]?.lessons?.[1]?.title || fullCourse?.modules?.[0]?.lessons?.[0]?.title || "Lesson 1.2: Implementation"
        const skill = fullCourse?.tools?.[0] || enr.category || "Programming"

        return {
          id: enr.id || `active-${idx}`,
          slug: enr.slug || "python",
          courseTitle: enr.title || fullCourse?.title || "Python Programming",
          currentModule,
          currentLesson,
          progress: enr.progressPercent || 45,
          timeRemaining: `${Math.max(12, 45 - idx * 10)} min remaining`,
          skill,
          category: enr.category || fullCourse?.category || "Engineering",
          href: `/courses/${enr.slug || "python"}/learn`,
        }
      })
    }

    // High-context default starter courses based on target path
    return [
      {
        id: "active-python",
        slug: "python",
        courseTitle: "Python Programming",
        currentModule: "Module 2: Data Structures & OOP",
        currentLesson: "Lesson 2.3: Dictionary Comprehensions & Vectors",
        progress: 65,
        timeRemaining: "24 min remaining",
        skill: "Python",
        category: "Programming",
        href: "/courses/python/learn",
      },
      {
        id: "active-ml",
        slug: "deep-learning",
        courseTitle: "Machine Learning Foundations",
        currentModule: "Module 1: Neural Networks & Backprop",
        currentLesson: "Lesson 1.3: Loss Optimization with SGD",
        progress: 30,
        timeRemaining: "35 min remaining",
        skill: "PyTorch",
        category: "AI & ML",
        href: "/courses/deep-learning/learn",
      },
    ]
  }, [enrollments, initialCourses])

  // "Recommended for you" — Personalized 2–3 items with explicit reasoning
  const recommendedForYou = useMemo(() => {
    const list: Array<{ course: CurriculumCourse; reason: string }> = []
    
    // Course 1: Required for career path
    const pythonCourse = initialCourses.find((c) => c.slug.includes("python")) || initialCourses[0]
    if (pythonCourse) {
      list.push({
        course: pythonCourse,
        reason: `Recommended because Python is required for your ${userCareerPathTitle} path.`,
      })
    }

    // Course 2: Next milestone
    const mlCourse = initialCourses.find((c) => c.slug.includes("deep-learning") || c.slug.includes("machine-learning")) || initialCourses[1]
    if (mlCourse && mlCourse.id !== pythonCourse?.id) {
      list.push({
        course: mlCourse,
        reason: `Recommended because Machine Learning Foundations is your next milestone.`,
      })
    }

    // Course 3: High-impact skill gap
    const dockerCourse = initialCourses.find((c) => c.slug.includes("docker") || c.slug.includes("devops") || c.slug.includes("dsa")) || initialCourses[2]
    if (dockerCourse && dockerCourse.id !== pythonCourse?.id && dockerCourse.id !== mlCourse?.id) {
      list.push({
        course: dockerCourse,
        reason: `Recommended because ${dockerCourse.tools?.[0] || "Docker"} is a high-impact gap for your target role.`,
      })
    }

    return list.slice(0, 3)
  }, [initialCourses, userCareerPathTitle])

  // Filtered & Searched Courses
  const filteredCourses = useMemo(() => {
    return initialCourses.filter((course) => {
      // 1. Search across: course title, description, skills, technology, and lessons!
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchTitle = course.title.toLowerCase().includes(q)
        const matchDesc = course.description.toLowerCase().includes(q)
        const matchTools = course.tools?.some((t) => t.toLowerCase().includes(q))
        const matchCategory = course.category.toLowerCase().includes(q)

        // Deep lesson search inside modules!
        const matchLesson = course.modules?.some((mod) =>
          mod.title.toLowerCase().includes(q) ||
          mod.lessons?.some((les) =>
            les.title.toLowerCase().includes(q) ||
            les.description?.toLowerCase().includes(q)
          )
        )

        if (!matchTitle && !matchDesc && !matchTools && !matchCategory && !matchLesson) {
          return false
        }
      }

      // 2. Filter: Level
      if (selectedLevel !== "All" && course.level !== selectedLevel) {
        return false
      }

      // 3. Filter: Duration
      if (selectedDuration !== "All") {
        const weeks = parseInt(course.weeks) || 4
        if (selectedDuration === "< 4 Weeks" && weeks >= 4) return false
        if (selectedDuration === "4–8 Weeks" && (weeks < 4 || weeks > 8)) return false
        if (selectedDuration === "> 8 Weeks" && weeks <= 8) return false
      }

      // 4. Filter: Skill
      if (selectedSkill !== "All") {
        const s = selectedSkill.toLowerCase()
        const matchTool = course.tools?.some((t) => t.toLowerCase().includes(s))
        const matchCat = course.category.toLowerCase().includes(s)
        const matchTitle = course.title.toLowerCase().includes(s)
        if (!matchTool && !matchCat && !matchTitle) return false
      }

      // 5. Filter: Technology
      if (selectedTech !== "All") {
        const tech = selectedTech.toLowerCase()
        const matchTools = course.tools?.some((t) => t.toLowerCase().includes(tech))
        const matchTitle = course.title.toLowerCase().includes(tech)
        if (!matchTools && !matchTitle) return false
      }

      // 6. Filter: Language
      if (selectedLanguage !== "All") {
        const lang = selectedLanguage.toLowerCase()
        const matchTitle = course.title.toLowerCase().includes(lang)
        const matchTools = course.tools?.some((t) => t.toLowerCase().includes(lang))
        if (!matchTitle && !matchTools) return false
      }

      // 7. Filter: Career Goal
      if (selectedCareerGoal !== "All") {
        const goal = selectedCareerGoal.toLowerCase()
        const title = course.title.toLowerCase()
        const cat = course.category.toLowerCase()
        if (goal.includes("ai") && !title.includes("ai") && !title.includes("ml") && !cat.includes("ai") && !title.includes("python")) return false
        if (goal.includes("full stack") && !title.includes("react") && !title.includes("web") && !cat.includes("web") && !title.includes("javascript")) return false
        if (goal.includes("backend") && !title.includes("sql") && !title.includes("node") && !cat.includes("backend") && !title.includes("database")) return false
        if (goal.includes("data") && !title.includes("data") && !title.includes("sql") && !cat.includes("data")) return false
        if (goal.includes("cloud") && !title.includes("cloud") && !title.includes("devops") && !title.includes("docker") && !cat.includes("cloud")) return false
      }

      // 8. Filter: Certificate
      if (onlyCertificate && !course.certificate) {
        return false
      }

      return true
    })
  }, [
    initialCourses,
    searchQuery,
    selectedLevel,
    selectedDuration,
    selectedSkill,
    selectedTech,
    selectedLanguage,
    selectedCareerGoal,
    onlyCertificate,
  ])

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedLevel !== "All" ||
    selectedDuration !== "All" ||
    selectedSkill !== "All" ||
    selectedTech !== "All" ||
    selectedLanguage !== "All" ||
    selectedCareerGoal !== "All" ||
    onlyCertificate

  const resetAllFilters = useCallback(() => {
    setSearchQuery("")
    setSelectedLevel("All")
    setSelectedDuration("All")
    setSelectedSkill("All")
    setSelectedTech("All")
    setSelectedLanguage("All")
    setSelectedCareerGoal("All")
    setOnlyCertificate(false)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground py-6 sm:py-8">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* ==============================================================
            1. BREADCRUMB & HEADER
            Answering: "What should I learn next?"
        ============================================================== */}
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-semibold">Learn</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono font-semibold text-primary">
                <Target className="h-3.5 w-3.5" />
                <span>CAREER VECTOR: {userCareerPathTitle}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold font-normal tracking-tight text-foreground">
                Learn
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                Structured engineering paths designed to answer <span className="font-semibold text-foreground">&quot;What should I learn next?&quot;</span>
              </p>
            </div>

            {/* Top Switcher: My Path · Continue Learning · Explore */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-secondary border border-border text-xs font-medium self-start md:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "all"
                    ? "bg-card text-foreground font-bold shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("my-path")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "my-path"
                    ? "bg-card text-foreground font-bold shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                My Path
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("continue")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "continue"
                    ? "bg-card text-foreground font-bold shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Continue Learning
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("explore")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "explore"
                    ? "bg-card text-foreground font-bold shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Explore
              </button>
            </div>
          </div>
        </div>

        {/* ==============================================================
            2. PERSONALIZATION: "Recommended for you"
            Explicitly answers "What should I learn next?" with clear reasons.
            Max 3 items (Strictly NO 10-card recommendation grid).
        ============================================================== */}
        {(activeTab === "all" || activeTab === "my-path") && (
          <section aria-labelledby="recommended-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <h2 id="recommended-heading" className="text-sm sm:text-base font-bold text-foreground font-mono uppercase tracking-wider text-xs">
                  Recommended for you
                </h2>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                Aligned to {userCareerPathTitle}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendedForYou.map(({ course, reason }) => (
                <div key={`rec-${course.id}`} className="flex flex-col justify-between rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-3">
                  <div className="space-y-2">
                    {/* Explicit Reason Callout */}
                    <div className="text-[11px] font-mono text-primary font-semibold leading-relaxed bg-primary/10 border border-primary/20 px-2.5 py-1.5 rounded-lg">
                      {reason}
                    </div>

                    <div className="pt-1">
                      <Link href={`/courses/${course.slug}`} className="hover:text-primary transition-colors">
                        <h3 className="text-sm font-semibold text-foreground line-clamp-1">{course.title}</h3>
                      </Link>
                      <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    {/* Skills Chips */}
                    {course.tools && course.tools.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1 pt-1">
                        {course.tools.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-card text-muted-foreground border border-border"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-primary/15 text-[11px] font-mono">
                    <span className="text-muted-foreground">{course.level} · {course.weeks}</span>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center gap-1 text-primary hover:text-primary-hover font-semibold"
                    >
                      <span>Start Module</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==============================================================
            3. MY PATH VIEW
            Shows student's canonical career roadmap milestones.
        ============================================================== */}
        {(activeTab === "all" || activeTab === "my-path") && (
          <section aria-labelledby="mypath-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-primary" />
                <h2 id="mypath-heading" className="text-sm sm:text-base font-bold text-foreground font-mono uppercase tracking-wider text-xs">
                  My Path: {currentLearningPath.title}
                </h2>
              </div>
              <Link
                href={`/paths/${currentLearningPath.slug}`}
                className="text-xs font-mono text-primary hover:underline inline-flex items-center gap-1"
              >
                <span>View Full Roadmap</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-4 sm:p-5 rounded-xl border border-border bg-card shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border/70">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{currentLearningPath.role}</h3>
                  <p className="text-xs text-muted-foreground">{currentLearningPath.description}</p>
                </div>
                <div className="text-xs font-mono text-muted-foreground shrink-0">
                  <span className="text-primary font-bold">{currentLearningPath.milestones.filter(m => m.status === "completed").length}</span> of {currentLearningPath.milestones.length} Milestones Complete
                </div>
              </div>

              {/* Linear Milestone Stepper */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {currentLearningPath.milestones.map((m) => {
                  const isCompleted = m.status === "completed"
                  const isCurrent = m.status === "current"
                  return (
                    <div
                      key={m.step}
                      className={`p-3 rounded-lg border text-xs transition-all ${
                        isCurrent
                          ? "border-primary bg-primary/5 text-foreground ring-1 ring-primary/30"
                          : isCompleted
                          ? "border-border bg-secondary/30 text-muted-foreground"
                          : "border-border/60 bg-card text-muted-foreground opacity-75"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className="font-semibold text-primary">STEP {m.step}</span>
                        {isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                        ) : isCurrent ? (
                          <span className="px-1 py-0.2 rounded bg-primary text-primary-foreground text-[9px] font-bold">CURRENT</span>
                        ) : null}
                      </div>
                      <div className="font-semibold truncate text-foreground">{m.title}</div>
                      <div className="text-[10px] text-muted-foreground truncate mt-0.5">{m.skills}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* ==============================================================
            4. CONTINUE LEARNING
            Prioritizes 1–3 active courses with:
            course title, current module, current lesson, progress, time remaining, skill, CTA
        ============================================================== */}
        {(activeTab === "all" || activeTab === "continue") && (
          <section aria-labelledby="continue-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-primary fill-primary" />
                <h2 id="continue-heading" className="text-sm sm:text-base font-bold text-foreground font-mono uppercase tracking-wider text-xs">
                  Continue Learning
                </h2>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                {activeContinueCourses.length} active {activeContinueCourses.length === 1 ? "track" : "tracks"} in progress
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeContinueCourses.map((c) => (
                <ContinueLearningCard
                  key={c.id}
                  id={c.id}
                  slug={c.slug}
                  courseTitle={c.courseTitle}
                  currentModule={c.currentModule}
                  currentLesson={c.currentLesson}
                  progress={c.progress}
                  timeRemaining={c.timeRemaining}
                  skill={c.skill}
                  href={c.href}
                  category={c.category}
                />
              ))}
            </div>
          </section>
        )}

        {/* ==============================================================
            5. EXPLORE
            Organize courses by:
            Career path · Skill · Level · Technology · Learning goal
        ============================================================== */}
        {(activeTab === "all" || activeTab === "explore") && (
          <section aria-labelledby="explore-heading" className="space-y-4 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border pt-6">
              <div>
                <h2 id="explore-heading" className="text-lg sm:text-xl font-bold tracking-tight text-foreground font-sans font-bold">
                  Explore Curriculum
                </h2>
                <p className="text-xs text-muted-foreground">
                  Browse by career path, core skill, level, technology, or learning goal.
                </p>
              </div>

              {/* Organization Mode Selector */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary border border-border text-[11px] font-mono self-start sm:self-auto">
                <span className="text-muted-foreground px-2">Organize by:</span>
                {(
                  [
                    { id: "career", label: "Career path" },
                    { id: "skill", label: "Skill" },
                    { id: "level", label: "Level" },
                    { id: "technology", label: "Technology" },
                    { id: "goal", label: "Learning goal" },
                  ] as const
                ).map((facet) => (
                  <button
                    key={facet.id}
                    type="button"
                    onClick={() => setOrganizeBy(facet.id)}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                      organizeBy === facet.id
                        ? "bg-card text-foreground font-bold shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {facet.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Organization Facet Filter Pills */}
            <div className="overflow-x-auto no-scrollbar scroll-smooth flex items-center gap-1.5 py-1">
              {organizeBy === "career" &&
                CAREER_GOALS.map((cg) => (
                  <button
                    key={cg}
                    type="button"
                    onClick={() => setSelectedCareerGoal(cg)}
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono transition-all border shrink-0 cursor-pointer ${
                      selectedCareerGoal === cg
                        ? "bg-primary text-primary-foreground border-primary font-semibold shadow-2xs"
                        : "bg-card text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {cg}
                  </button>
                ))}

              {organizeBy === "skill" &&
                allSkills.slice(0, 8).map((sk) => (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => setSelectedSkill(sk)}
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono transition-all border shrink-0 cursor-pointer ${
                      selectedSkill === sk
                        ? "bg-primary text-primary-foreground border-primary font-semibold shadow-2xs"
                        : "bg-card text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {sk}
                  </button>
                ))}

              {organizeBy === "level" &&
                LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevel(lvl)}
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono transition-all border shrink-0 cursor-pointer ${
                      selectedLevel === lvl
                        ? "bg-primary text-primary-foreground border-primary font-semibold shadow-2xs"
                        : "bg-card text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}

              {organizeBy === "technology" &&
                allTechnologies.slice(0, 8).map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(tech)}
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono transition-all border shrink-0 cursor-pointer ${
                      selectedTech === tech
                        ? "bg-primary text-primary-foreground border-primary font-semibold shadow-2xs"
                        : "bg-card text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {tech}
                  </button>
                ))}

              {organizeBy === "goal" &&
                LEARNING_GOALS.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setSearchQuery(goal === "All" ? "" : goal)}
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono transition-all border shrink-0 cursor-pointer ${
                      searchQuery === goal
                        ? "bg-primary text-primary-foreground border-primary font-semibold shadow-2xs"
                        : "bg-card text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {goal}
                  </button>
                ))}
            </div>

            {/* ==============================================================
                6. SEARCH & 7 FILTERS BAR
                Search across: course, skill, technology, lesson
                Filters: level, skill, technology, duration, career goal, language, certificate
            ============================================================== */}
            <div className="space-y-3">
              {/* Search input */}
              <div className="max-w-xl">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search courses, skills, technologies, or individual lessons..."
                />
              </div>

              {/* Complete 7 Filters Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-border bg-card shadow-2xs">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  {/* Filter 1: Level */}
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground font-mono text-[11px]">Level:</span>
                    <select
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="h-8 px-2 rounded-md border border-border bg-secondary text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-medium"
                    >
                      {LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>{lvl}</option>
                      ))}
                    </select>
                  </div>

                  {/* Filter 2: Skill */}
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground font-mono text-[11px]">Skill:</span>
                    <select
                      value={selectedSkill}
                      onChange={(e) => setSelectedSkill(e.target.value)}
                      className="h-8 px-2 rounded-md border border-border bg-secondary text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-medium max-w-[130px] truncate"
                    >
                      {allSkills.map((sk) => (
                        <option key={sk} value={sk}>{sk}</option>
                      ))}
                    </select>
                  </div>

                  {/* Filter 3: Technology */}
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground font-mono text-[11px]">Tech:</span>
                    <select
                      value={selectedTech}
                      onChange={(e) => setSelectedTech(e.target.value)}
                      className="h-8 px-2 rounded-md border border-border bg-secondary text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-medium max-w-[130px] truncate"
                    >
                      {allTechnologies.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Filter 4: Duration */}
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground font-mono text-[11px]">Duration:</span>
                    <select
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(e.target.value)}
                      className="h-8 px-2 rounded-md border border-border bg-secondary text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-medium"
                    >
                      {DURATIONS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  {/* Filter 5: Career Goal */}
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground font-mono text-[11px]">Goal:</span>
                    <select
                      value={selectedCareerGoal}
                      onChange={(e) => setSelectedCareerGoal(e.target.value)}
                      className="h-8 px-2 rounded-md border border-border bg-secondary text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-medium max-w-[140px] truncate"
                    >
                      {CAREER_GOALS.map((cg) => (
                        <option key={cg} value={cg}>{cg}</option>
                      ))}
                    </select>
                  </div>

                  {/* Filter 6: Language */}
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground font-mono text-[11px]">Language:</span>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="h-8 px-2 rounded-md border border-border bg-secondary text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer font-medium"
                    >
                      {LANGUAGES.map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>

                  {/* Filter 7: Certificate */}
                  <label className="flex items-center gap-1.5 cursor-pointer ml-1 select-none">
                    <input
                      type="checkbox"
                      checked={onlyCertificate}
                      onChange={(e) => setOnlyCertificate(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-border text-primary focus:ring-primary accent-primary cursor-pointer"
                    />
                    <span className="text-xs text-foreground font-medium flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-primary" />
                      Certificate
                    </span>
                  </label>
                </div>

                {/* Reset & Count */}
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-muted-foreground">
                    {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}
                  </span>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Courses Discovery Grid */}
            {filteredCourses.length > 0 ? (
              <DiscoveryGrid columns={4}>
                {filteredCourses.map((course) => {
                  const enrolledItem =
                    enrollmentMap.get(course.slug.toLowerCase()) ||
                    enrollmentMap.get(course.id.toLowerCase())
                  const isEnrolled = !!enrolledItem
                  const progressPercent = enrolledItem?.progressPercent ?? (isEnrolled ? 65 : 0)

                  return (
                    <CourseCard
                      key={course.id}
                      id={course.id}
                      slug={course.slug}
                      title={course.title}
                      description={course.description}
                      category={course.category}
                      skills={course.tools}
                      level={course.level}
                      duration={course.weeks}
                      lessonsCount={course.lessons}
                      projectsCount={course.projects}
                      hasCertificate={!!course.certificate}
                      enrolled={isEnrolled}
                      progress={progressPercent}
                    />
                  )
                })}
              </DiscoveryGrid>
            ) : (
              <div className="py-16 text-center text-xs text-muted-foreground border border-dashed border-border rounded-xl space-y-2 p-6">
                <p className="text-sm font-semibold text-foreground">No matching courses found</p>
                <p>Try resetting your filters or searching for different keywords.</p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
