"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { Play, ArrowRight, Sparkles, BookOpen, Clock, Award, Shield, CheckCircle2 } from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import { useAuth } from "@/context/auth-context"
import { useCareerIntelligence } from "@/lib/career-intelligence"
import { useEnrollments } from "@/lib/user-learning-store"

interface RecommendedCourse {
  id: string
  slug: string
  title: string
  level: string
  lessons: number
  brand: string
  tag: string
  reason?: string
}

const ROLE_SPECIFIC_COURSES: Record<string, RecommendedCourse[]> = {
  ai: [
    {
      id: "course-ai-agentic",
      slug: "ai-engineer-path",
      title: "Agentic AI & Foundation Models",
      level: "Intermediate",
      lessons: 36,
      brand: "openai",
      tag: "Target Role Priority",
      reason: "Direct match for AI Engineering career track",
    },
    {
      id: "course-python",
      slug: "python",
      title: "Python for Production & AI Systems",
      level: "Beginner",
      lessons: 24,
      brand: "python",
      tag: "Core Skill",
      reason: "Essential language requirement for ML/AI pipelines",
    },
    {
      id: "course-deep-learning",
      slug: "deep-learning",
      title: "Deep Learning & Neural Architectures",
      level: "Advanced",
      lessons: 40,
      brand: "algorithm",
      tag: "Specialization",
      reason: "Advanced foundation for inference & fine-tuning",
    },
    {
      id: "course-dsa",
      slug: "dsa",
      title: "Striver A2Z Algorithms Masterclass",
      level: "All Levels",
      lessons: 474,
      brand: "algorithm",
      tag: "Technical Interview",
      reason: "Required for AI and platform technical interviews",
    },
  ],
  backend: [
    {
      id: "course-go",
      slug: "go",
      title: "Distributed Systems & Services in Go",
      level: "Advanced",
      lessons: 28,
      brand: "go",
      tag: "Target Role Priority",
      reason: "Direct match for Backend & Distributed Systems roles",
    },
    {
      id: "course-postgres",
      slug: "postgresql",
      title: "PostgreSQL Internals & Query Optimization",
      level: "Intermediate",
      lessons: 22,
      brand: "postgresql",
      tag: "High Demand",
      reason: "Critical database competency for scalable backends",
    },
    {
      id: "course-docker",
      slug: "docker-kubernetes",
      title: "Docker, Kubernetes & Cloud Deployments",
      level: "Intermediate",
      lessons: 30,
      brand: "docker",
      tag: "Systems Craft",
      reason: "Production deployment & container orchestration",
    },
    {
      id: "course-dsa",
      slug: "dsa",
      title: "Striver A2Z Algorithms Masterclass",
      level: "All Levels",
      lessons: 474,
      brand: "algorithm",
      tag: "Technical Interview",
      reason: "High concurrency and data structure mastery",
    },
  ],
  frontend: [
    {
      id: "course-react",
      slug: "react",
      title: "Full-Stack React 19 & Architecture",
      level: "Intermediate",
      lessons: 32,
      brand: "react",
      tag: "Target Role Priority",
      reason: "Direct match for Frontend & Full-Stack roles",
    },
    {
      id: "course-nextjs",
      slug: "nextjs",
      title: "Next.js App Router & Server Actions",
      level: "Intermediate",
      lessons: 26,
      brand: "nextjs",
      tag: "Modern Stack",
      reason: "Industry standard full-stack framework requirement",
    },
    {
      id: "course-typescript",
      slug: "typescript",
      title: "TypeScript Mastery & Type Systems",
      level: "All Levels",
      lessons: 20,
      brand: "typescript",
      tag: "Essential",
      reason: "Type safety and scalable web architecture",
    },
    {
      id: "course-dsa",
      slug: "dsa",
      title: "Striver A2Z Algorithms Masterclass",
      level: "All Levels",
      lessons: 474,
      brand: "algorithm",
      tag: "Technical Interview",
      reason: "Algorithms for UI performance and data manipulation",
    },
  ],
  default: [
    {
      id: "course-python",
      slug: "python",
      title: "Python for Production & Systems",
      level: "Beginner",
      lessons: 24,
      brand: "python",
      tag: "Most Popular",
      reason: "Foundational programming for software engineering",
    },
    {
      id: "course-dsa",
      slug: "dsa",
      title: "Striver A2Z Algorithms Masterclass",
      level: "All Levels",
      lessons: 474,
      brand: "algorithm",
      tag: "Essential",
      reason: "Problem solving foundations tested by tier-1 tech companies",
    },
    {
      id: "course-react",
      slug: "react",
      title: "Full-Stack React 19 & Architecture",
      level: "Intermediate",
      lessons: 32,
      brand: "react",
      tag: "High Demand",
      reason: "Modern frontend and web application architecture",
    },
    {
      id: "course-go",
      slug: "go",
      title: "Distributed Systems & Services in Go",
      level: "Advanced",
      lessons: 28,
      brand: "go",
      tag: "Systems",
      reason: "High throughput backend systems and microservices",
    },
  ],
}

export function ContinueLearningBanner() {
  const { user: authUser, isAuthenticated } = useAuth()
  const { preferences, isOnboarded, careerProfile } = useCareerIntelligence()
  const { enrollments } = useEnrollments()
  const [mounted, setMounted] = useState(false)
  const [isDemoUser, setIsDemoUser] = useState(false)

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setMounted(true)
      if (typeof document !== "undefined" && document.cookie.includes("demo_bypass")) {
        setIsDemoUser(true)
      }
    })
    return () => { active = false }
  }, [])

  const isLoggedIn = mounted && Boolean(authUser || isDemoUser || isAuthenticated)

  const targetRole = useMemo(() => {
    return preferences.targetRoles?.[0] || careerProfile?.target_roles?.[0] || "AI Engineering"
  }, [preferences.targetRoles, careerProfile?.target_roles])

  // Select role courses based on target role
  const roleCourses = useMemo(() => {
    const roleLower = targetRole.toLowerCase()
    if (roleLower.includes("ai") || roleLower.includes("ml") || roleLower.includes("machine") || roleLower.includes("data")) {
      return ROLE_SPECIFIC_COURSES.ai
    }
    if (roleLower.includes("back") || roleLower.includes("system") || roleLower.includes("devops") || roleLower.includes("cloud")) {
      return ROLE_SPECIFIC_COURSES.backend
    }
    if (roleLower.includes("front") || roleLower.includes("web") || roleLower.includes("full") || roleLower.includes("ui")) {
      return ROLE_SPECIFIC_COURSES.frontend
    }
    return ROLE_SPECIFIC_COURSES.default
  }, [targetRole])

  // Case 1: Logged In & Empty Profile (Not Onboarded)
  if (isLoggedIn && !isOnboarded) {
    return (
      <section
        aria-label="Personalize Your Experience"
        className="p-5 sm:p-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 dark:bg-amber-950/10 space-y-4 shadow-xs"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                <Sparkles className="w-3 h-3" />
                Empty Profile
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                No course recommendations yet
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-sans font-bold text-foreground">
              Personalize your ASCI experience
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              We do not show meaningless or random course recommendations. Complete your career profile so we can prioritize curriculum relevant to your target role.
            </p>
          </div>

          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs sm:text-sm font-semibold transition-all shadow-xs shrink-0 cursor-pointer"
          >
            <span>Build my career profile</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="pt-2 border-t border-border/50 flex items-center gap-2 text-xs text-muted-foreground font-sans">
          <Shield className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>
            Personalization uses information you provide in your career profile. You control your learning tracks.
          </span>
        </div>
      </section>
    )
  }

  // Case 2: Logged In & Onboarded (Personalized Continue Learning + Role Prioritized Tracks)
  if (isLoggedIn && isOnboarded) {
    const hasEnrollments = enrollments.length > 0
    const activeCourse = hasEnrollments ? enrollments[0] : null

    return (
      <section aria-label="Personalized Learning Track" className="space-y-4 pt-1">
        {/* Active Enrolled Course Banner (if enrolled) */}
        {activeCourse && (
          <div className="p-4 sm:p-5 rounded-2xl border border-primary/30 bg-primary/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center shrink-0 shadow-xs">
                <BrandIcon name={activeCourse.brand || "python"} size={26} />
              </div>

              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
                    Continue Learning
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    • Lesson {activeCourse.lessonsCompleted} of {activeCourse.totalLessons}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground truncate">
                  {activeCourse.title}
                </h3>

                <div className="flex items-center gap-2.5 pt-0.5">
                  <div className="w-36 sm:w-48 h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-300"
                      style={{ width: `${activeCourse.progressPercent}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-primary font-bold">
                    {activeCourse.progressPercent}% complete
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <Link
                href={`/courses/${activeCourse.slug}/learn`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs sm:text-sm font-semibold transition-all shadow-xs active:scale-[0.98] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Continue</span>
              </Link>
            </div>
          </div>
        )}

        {/* Prioritized Courses for Target Role */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/70 pb-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-sans text-lg sm:text-xl font-bold tracking-tight text-foreground">
                  Prioritized for your {targetRole} track
                </h2>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  Target Role Matched
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Curriculum ordered by direct relevance to your target career profile and technical skills.
              </p>
            </div>
            <Link
              href="/courses"
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Explore All Catalog</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {roleCourses.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.slug}`}
                className="group flex flex-col justify-between p-3.5 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/30 transition-all shadow-2xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-secondary/80 border border-border flex items-center justify-center shrink-0">
                      <BrandIcon name={course.brand} size={20} />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary">
                      {course.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {course.title}
                    </h3>
                    {course.reason && (
                      <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2 leading-snug">
                        {course.reason}
                      </p>
                    )}
                    <div className="text-[11px] font-mono text-muted-foreground mt-2 flex items-center gap-2">
                      <span>{course.level}</span>
                      <span>•</span>
                      <span>{course.lessons} lessons</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
                  <span>Start Course</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          {/* Privacy Notice */}
          <div className="flex items-center gap-2 pt-1 text-[11px] text-muted-foreground">
            <Shield className="w-3 h-3 text-primary shrink-0" />
            <span>
              Course prioritization uses information you provided in your career profile ({targetRole}).
            </span>
          </div>
        </div>
      </section>
    )
  }

  // Case 3: Logged-out Users: "Start your learning journey." with starter courses
  return (
    <section aria-labelledby="start-learning-heading" className="space-y-3.5 pt-2">
      <div className="flex items-center justify-between border-b border-border/70 pb-2">
        <div>
          <h2
            id="start-learning-heading"
            className="font-sans text-lg sm:text-xl font-bold tracking-tight text-foreground"
          >
            Start your learning journey.
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Join thousands of scholars mastering systems engineering, algorithms, and full-stack craft.
          </p>
        </div>
        <Link
          href="/courses"
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>All 47+ Courses</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ROLE_SPECIFIC_COURSES.default.map((course) => (
          <Link
            key={course.id}
            href={`/courses/${course.slug}`}
            className="group flex flex-col justify-between p-3.5 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/30 transition-all shadow-2xs"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-lg bg-secondary/80 border border-border flex items-center justify-center shrink-0">
                  <BrandIcon name={course.brand} size={20} />
                </div>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-secondary border border-border text-muted-foreground">
                  {course.tag}
                </span>
              </div>

              <div>
                <h3 className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {course.title}
                </h3>
                <div className="text-[11px] font-mono text-muted-foreground mt-1 flex items-center gap-2">
                  <span>{course.level}</span>
                  <span>•</span>
                  <span>{course.lessons} lessons</span>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
              <span>Start Course</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
