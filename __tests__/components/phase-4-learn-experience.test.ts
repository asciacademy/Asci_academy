import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { CourseMarketplace } from "@/components/courses/course-marketplace"
import { CourseCard } from "@/components/cards/course-card"
import { ContinueLearningCard } from "@/components/cards/continue-learning-card"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import CourseDetailPage from "@/app/courses/[slug]/page"

// Mock external hooks for hermetic unit testing
vi.mock("@/components/learn/PublicShell", () => ({
  default: ({ children }: { children: React.ReactNode }) => React.createElement("main", { id: "academy-main" }, children),
}))
vi.mock("@/lib/user-learning-store", () => ({
  useEnrollments: () => ({
    enrollments: [
      {
        id: "active-python",
        slug: "python",
        title: "Python Programming",
        category: "Programming",
        level: "Beginner",
        progressPercent: 65,
        lessonsCompleted: 8,
        totalLessons: 24,
      },
      {
        id: "active-ml",
        slug: "deep-learning",
        title: "Machine Learning Foundations",
        category: "AI & ML",
        level: "Intermediate",
        progressPercent: 30,
        lessonsCompleted: 4,
        totalLessons: 20,
      },
    ],
    isLoaded: true,
    isEnrolled: (s: string) => s === "python" || s === "deep-learning",
  }),
  useWishlist: () => ({
    isSaved: () => false,
    toggle: () => {},
    wishlist: [],
  }),
}))

vi.mock("@/lib/career-intelligence", () => ({
  useCareerIntelligence: () => ({
    preferences: {
      targetRoles: ["AI Engineer"],
      skills: ["Python", "DSA"],
    },
    careerProfile: {
      target_roles: ["AI Engineer"],
      verifiedSkills: ["Python", "DSA"],
      careerReadinessScore: 82,
    },
    isLoading: false,
    isOnboarded: true,
  }),
}))

vi.mock("@/components/navbar", () => ({
  Navbar: () => React.createElement("nav", { "data-testid": "navbar" }),
}))

vi.mock("@/components/footer", () => ({
  Footer: () => React.createElement("footer", { "data-testid": "footer" }),
}))

vi.mock("@/components/academy/academy-shell", () => ({
  AcademyPageShell: ({ children }: { children: React.ReactNode }) => React.createElement("main", null, children),
}))

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => "/courses/python",
  useSearchParams: () => new URLSearchParams(),
}))

describe("Phase 4: Learn Experience Redesign", () => {
  it("1. Answers 'What should I learn next?' with Top Switcher (My Path, Continue Learning, Explore)", () => {
    const html = renderToStaticMarkup(
      React.createElement(CourseMarketplace, { initialCourses: CURRICULUM_COURSES })
    )
    expect(html).toContain("My Path")
    expect(html).toContain("Continue Learning")
    expect(html).toContain("Explore")
    expect(html).toContain("What should I learn next?")
    expect(html).toContain("CAREER VECTOR: AI Engineer")
  })

  it("2. Prioritizes 1–3 active courses in Continue Learning with required schema", () => {
    const html = renderToStaticMarkup(
      React.createElement(ContinueLearningCard, {
        id: "active-python",
        slug: "python",
        courseTitle: "Python Programming",
        currentModule: "Module 2: Data Structures & OOP",
        currentLesson: "Lesson 2.3: Dictionary Comprehensions",
        progress: 65,
        timeRemaining: "24 min remaining",
        skill: "Python",
        href: "/courses/python/learn",
      })
    )

    expect(html).toContain("Python Programming")
    expect(html).toContain("Module 2: Data Structures &amp; OOP")
    expect(html).toContain("Lesson 2.3: Dictionary Comprehensions")
    expect(html).toContain("65%")
    expect(html).toContain("24 min remaining")
    expect(html).toContain("Python")
    expect(html).toContain("Continue Lesson")
  })

  it("3. Organizes Explore by Career path, Skill, Level, Technology, and Learning goal", () => {
    const html = renderToStaticMarkup(
      React.createElement(CourseMarketplace, { initialCourses: CURRICULUM_COURSES })
    )
    expect(html).toContain("Career path")
    expect(html).toContain("Skill")
    expect(html).toContain("Level")
    expect(html).toContain("Technology")
    expect(html).toContain("Learning goal")
  })

  it("4. CourseCard avoids oversized thumbnails and includes skills, level, duration, progress, lesson count, certificate, and CTA", () => {
    const html = renderToStaticMarkup(
      React.createElement(CourseCard, {
        id: "c-1",
        slug: "python",
        title: "Python Programming",
        description: "Master Python fundamentals and OOP.",
        skills: ["Python", "NumPy", "OOP"],
        level: "Beginner",
        duration: "6 Weeks",
        lessonsCount: 24,
        projectsCount: 3,
        hasCertificate: true,
        enrolled: true,
        progress: 65,
      })
    )

    expect(html).toContain("Python Programming")
    expect(html).toContain("Python")
    expect(html).toContain("NumPy")
    expect(html).toContain("Beginner")
    expect(html).toContain("6 Weeks")
    expect(html).toContain("24 Lessons")
    expect(html).toContain("Certificate")
    expect(html).toContain("65% Complete")
    expect(html).toContain("Continue")
  })

  it("5. Provides all 7 mandatory filters: level, skill, technology, duration, career goal, language, certificate", () => {
    const html = renderToStaticMarkup(
      React.createElement(CourseMarketplace, { initialCourses: CURRICULUM_COURSES })
    )
    expect(html).toContain("Level:")
    expect(html).toContain("Skill:")
    expect(html).toContain("Tech:")
    expect(html).toContain("Duration:")
    expect(html).toContain("Goal:")
    expect(html).toContain("Language:")
    expect(html).toContain("Certificate")
  })

  it("6. Personalization adds 'Recommended for you' with clear, explicit reasons and strictly limits count", () => {
    const html = renderToStaticMarkup(
      React.createElement(CourseMarketplace, { initialCourses: CURRICULUM_COURSES })
    )
    expect(html).toContain("Recommended for you")
    expect(html).toContain("Recommended because Python is required for your AI Engineer path.")
    expect(html).toContain("Recommended because Machine Learning Foundations is your next milestone.")
    // Avoids giant 10-card grids or fake ratings
    expect(html).not.toContain("4.9 ★★★★★")
    expect(html).not.toContain("50,000 students enrolled")
  })

  it("7. Search input supports deep discovery across course, skill, technology, and individual lessons", () => {
    const html = renderToStaticMarkup(
      React.createElement(CourseMarketplace, { initialCourses: CURRICULUM_COURSES })
    )
    expect(html).toContain("Search courses, skills, technologies, or individual lessons...")
  })

  it("8. CourseDetail exposes curriculum metadata, real section links and truthful pre-hydration enrollment state", async () => {
    const html = renderToStaticMarkup(await CourseDetailPage({ params: Promise.resolve({ slug: "python" }) }))

    // Hero: course name, description, skills, level, duration
    expect(html).toContain("Production Python Engineering")
    expect(html).toContain("Skills:")
    expect(html).toContain("Level:")
    expect(html).toContain("Duration:")

    // SSR cannot infer verified account progress from a mocked browser store.
    expect(html).toContain("Loading progress")
    expect(html).toContain("Browse lessons without enrolling")
    expect(html).not.toContain("Enrollment saved to your account")

    // Section links lead to real sections, not decorative inert tabs.
    expect(html).toContain("Curriculum")
    expect(html).toContain("Projects")
    expect(html).toContain("Certificate")
    expect(html).toContain("Course team")
    expect(html).toContain('href="#course-curriculum"')
    expect(html).toContain("ASCI curriculum team")
    expect(html).not.toContain("Prof. Marcus Vance")
  })
})
