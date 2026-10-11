"use client"

import { useMemo } from "react"
import { DiscoveryRail } from "@/components/discovery/discovery-rail"
import { CourseCard } from "@/components/cards/course-card"
import type { CurriculumCourse } from "@/lib/curriculum-data"
import { useCareerIntelligence } from "@/lib/career-intelligence"

interface TrendingCoursesRailProps {
  courses?: CurriculumCourse[]
}

export function TrendingCoursesRail({ courses = [] }: TrendingCoursesRailProps) {
  const { preferences, isOnboarded } = useCareerIntelligence()

  const rawCourses = courses.length > 0 ? courses : [
    {
      id: "course-python",
      slug: "python",
      title: "Python Programming",
      description: "Foundational Python syntax, data structures, and async programming.",
      category: "Programming",
      level: "Beginner",
      weeks: "4 Weeks",
      duration_hours: 24,
      lessons: 24,
      projects: 3,
      certificate: "yes",
    },
    {
      id: "course-react",
      slug: "react",
      title: "React 19 & Architecture",
      description: "Modern component architecture, server components, and state management.",
      category: "Web Development",
      level: "Intermediate",
      weeks: "6 Weeks",
      duration_hours: 28,
      lessons: 28,
      projects: 4,
      certificate: "yes",
    },
    {
      id: "course-golang",
      slug: "golang",
      title: "Go Distributed Systems",
      description: "Build concurrent microservices, gRPC backends, and Raft consensus.",
      category: "Backend",
      level: "Advanced",
      weeks: "6 Weeks",
      duration_hours: 20,
      lessons: 20,
      projects: 3,
      certificate: "yes",
    },
    {
      id: "course-dsa",
      slug: "dsa",
      title: "Data Structures & Algorithms",
      description: "Comprehensive 470+ coding problems following the Striver A2Z roadmap.",
      category: "DSA",
      level: "All Levels",
      weeks: "8 Weeks",
      duration_hours: 48,
      lessons: 48,
      projects: 6,
      certificate: "yes",
    },
  ]

  const displayCourses = useMemo(() => {
    if (!isOnboarded || !preferences.targetRoles?.length) {
      return rawCourses.slice(0, 6)
    }

    const rolesLower = preferences.targetRoles.map((r) => r.toLowerCase())
    const interestsLower = (preferences.interests || []).map((i) => i.toLowerCase())

    const sorted = [...rawCourses].sort((a, b) => {
      const aMatches =
        rolesLower.some(
          (r) =>
            a.title.toLowerCase().includes(r.split(" ")[0]) ||
            (a.category && a.category.toLowerCase().includes(r.split(" ")[0]))
        ) ||
        interestsLower.some((i) => a.title.toLowerCase().includes(i.split(" ")[0]))

      const bMatches =
        rolesLower.some(
          (r) =>
            b.title.toLowerCase().includes(r.split(" ")[0]) ||
            (b.category && b.category.toLowerCase().includes(r.split(" ")[0]))
        ) ||
        interestsLower.some((i) => b.title.toLowerCase().includes(i.split(" ")[0]))

      if (aMatches && !bMatches) return -1
      if (!aMatches && bMatches) return 1
      return 0
    })

    return sorted.slice(0, 6)
  }, [rawCourses, isOnboarded, preferences.targetRoles, preferences.interests])

  return (
    <DiscoveryRail
      title="Trending Courses"
      subtitle={
        isOnboarded && preferences.targetRoles?.length
          ? `Tailored for ${preferences.targetRoles[0]}`
          : "Popular with ASCI learners"
      }
      actionHref="/courses"
      actionLabel="View All"
      count={courses.length || 47}
    >
      {displayCourses.map((c) => (
        <div key={c.id} className="min-w-[270px] sm:min-w-[290px] flex-1 snap-start">
          <CourseCard
            id={c.id}
            slug={c.slug}
            title={c.title}
            description={c.description}
            category={c.category}
            level={c.level}
            duration={c.weeks}
            lessonsCount={c.lessons}
            projectsCount={c.projects}
            hasCertificate={!!c.certificate}
          />
        </div>
      ))}
    </DiscoveryRail>
  )
}
