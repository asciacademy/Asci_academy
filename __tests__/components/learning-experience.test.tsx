import { describe, it, expect, beforeEach, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { CURRICULUM_COURSES, type CurriculumCourse } from "@/lib/curriculum-data"
import { CourseCard } from "@/components/learn/course-card"
import { CurriculumSection } from "@/components/learn/curriculum-section"
import { CareerConnection } from "@/components/learn/career-connection"
import { CourseCertificateModal } from "@/components/learn/course-certificate-modal"
import { CourseDetailView } from "@/components/learn/course-detail-view"
import { LessonExperience } from "@/components/learn/lesson-experience"
import { LearnHome } from "@/components/learn/learn-home"
import { LearningProgressTracker } from "@/lib/learning/progress-tracker"

// Mock Next.js navigation and contexts
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/learn",
}))

vi.mock("@/context/auth-context", () => ({
  useAuth: () => ({
    user: { id: "u-123", email: "alex@asci.academy", user_metadata: { full_name: "Alex Carter" } },
    profile: { id: "u-123", name: "Alex Carter", xp: 1250, streak_count: 5 },
    isAuthenticated: true,
  }),
}))

vi.mock("@/lib/user-learning-store", () => ({
  useEnrollments: () => ({
    enrollments: [
      {
        id: "c-python",
        slug: "python",
        title: "Python Programming & Systems Architecture",
        category: "Programming",
        progressPercent: 65,
        totalLessons: 12,
      },
      {
        id: "c-dsa",
        slug: "dsa",
        title: "Data Structures & Advanced Algorithms",
        category: "DSA",
        progressPercent: 100,
        totalLessons: 18,
      },
    ],
    enroll: vi.fn(),
    unenroll: vi.fn(),
    isEnrolled: (slug: string) => slug === "python" || slug === "dsa",
  }),
}))

describe("ASCI Academy Learning Experience & Career Connection", () => {
  const sampleCourse: CurriculumCourse = {
    id: "course-python-test",
    title: "Python for Systems Architecture & AI Engineering",
    slug: "python",
    description: "Master modern Python 3.12, asynchronous I/O, and production backend services.",
    category: "Programming",
    level: "Intermediate",
    weeks: "8 Weeks",
    duration_hours: 40,
    lessons: 12,
    projects: 3,
    certificate: "ASCI Accredited",
    is_premium: false,
    tools: ["Python", "FastAPI", "Docker", "PyTorch"],
    highlights: ["Distributed concurrency", "Memory profiling", "Production API deployment"],
    modules: [
      {
        id: "mod-1",
        title: "Systems Fundamentals & Memory Model",
        sequence_order: 1,
        description: "Deep dive into bytecode and memory allocators.",
        lessons: [
          {
            id: "les-1-1",
            title: "Variables and Memory Addressing",
            sequence_order: 1,
            content_type: "text",
            xp_reward: 30,
            description: "Understand pointers and reference counting in Python.",
            content: "Python manages objects dynamically through PyObject references.",
          },
          {
            id: "les-1-2",
            title: "Data Structures in CPython",
            sequence_order: 2,
            content_type: "text",
            xp_reward: 40,
            description: "Hash table collisions and list growth amortizations.",
            content: "Dynamic arrays double in capacity upon exceeding limits.",
          },
        ],
      },
      {
        id: "mod-2",
        title: "Object-Oriented Architecture & Descriptors",
        sequence_order: 2,
        description: "Metaprogramming and descriptor protocol.",
        lessons: [
          {
            id: "les-2-1",
            title: "Descriptor Protocols & Property Decorators",
            sequence_order: 1,
            content_type: "text",
            xp_reward: 50,
            description: "How descriptors power properties and ORM models.",
            content: "Descriptors implement __get__, __set__, or __delete__.",
          },
        ],
      },
      {
        id: "mod-3",
        title: "Asynchronous Pipelines with AsyncIO",
        sequence_order: 3,
        description: "Event loops, coroutines, and task queues.",
        lessons: [
          {
            id: "les-3-1",
            title: "Event Loop Architecture & Tasks",
            sequence_order: 1,
            content_type: "challenge",
            xp_reward: 75,
            description: "Writing non-blocking network handlers.",
            content: "Asyncio uses an epoll/kqueue multiplexer.",
            challenge_data: {
              initialCode: "async def handle(): pass",
              expectedOutput: "Done",
              instructions: "Implement a non-blocking queue consumer",
            },
          },
        ],
      },
    ],
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 1. LEARN HOME TESTS
  // ══════════════════════════════════════════════════════════════════════════
  describe("1. Learn Home Experience", () => {
    it("renders all 6 required modules: Continue Learning, My Courses, Learning Paths, Recommended Courses, Skills, Certificates", () => {
      const html = renderToStaticMarkup(<LearnHome initialSection="all" />)

      // Test IDs for all 6 required sections
      expect(html).toContain('data-testid="learn-home-continue-learning"')
      expect(html).toContain('data-testid="learn-home-my-courses"')
      expect(html).toContain('data-testid="learn-home-learning-paths"')
      expect(html).toContain('data-testid="learn-home-recommended-courses"')
      expect(html).toContain('data-testid="learn-home-skills"')
      expect(html).toContain('data-testid="learn-home-certificates"')

      // Header copy
      expect(html).toContain("ASCI Learning &amp; Engineering Mastery")
      expect(html).toContain("The LEARN → APPLY Pathway")
    })

    it("displays continue learning card with active course and current lesson info", () => {
      const html = renderToStaticMarkup(<LearnHome initialSection="continue" />)

      expect(html).toContain("Continue Learning")
      expect(html).toContain("Current Lesson")
      expect(html).toContain("Continue Track")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 2. COURSE CARD TESTS
  // ══════════════════════════════════════════════════════════════════════════
  describe("2. Course Card Component", () => {
    it("renders thumbnail/icon, title, level, duration, progress, current lesson, and Continue CTA", () => {
      const html = renderToStaticMarkup(
        <CourseCard
          slug="python"
          title="Python for Systems Architecture"
          level="Intermediate"
          duration="40 Hours"
          progress={45}
          currentLesson="Lesson 4: Memory Allocators"
          category="Programming"
        />
      )

      // Card element
      expect(html).toContain('data-testid="learn-course-card-python"')
      // Title
      expect(html).toContain("Python for Systems Architecture")
      // Level
      expect(html).toContain("Intermediate")
      // Duration
      expect(html).toContain("40 Hours")
      // Progress
      expect(html).toContain("45%")
      // Current lesson
      expect(html).toContain("Current Lesson")
      expect(html).toContain("Lesson 4: Memory Allocators")
      // Continue CTA
      expect(html).toContain("Continue")
    })

    it("displays completed state when progress is 100%", () => {
      const html = renderToStaticMarkup(
        <CourseCard
          slug="dsa"
          title="Data Structures &amp; Algorithms"
          level="Advanced"
          duration="60 Hours"
          progress={100}
          category="DSA"
        />
      )

      expect(html).toContain("100%")
      expect(html).toContain("Done")
      expect(html).toContain("Review")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 3. COURSE DETAIL TESTS
  // ══════════════════════════════════════════════════════════════════════════
  describe("3. Course Detail Experience", () => {
    it("renders hero with title, provider/instructor, level, duration, skills, and enroll/continue CTA", () => {
      const html = renderToStaticMarkup(
        <CourseDetailView
          course={sampleCourse}
          instructorName="Prof. Maya Lin"
          instructorRole="Principal Systems Architect"
        />
      )

      // Hero container
      expect(html).toContain('data-testid="course-detail-hero"')
      // Title
      expect(html).toContain("Python for Systems Architecture")
      // Instructor
      expect(html).toContain("Prof. Maya Lin")
      expect(html).toContain("Principal Systems Architect")
      // Level & Duration
      expect(html).toContain("Level: Intermediate")
      expect(html).toContain("40 Hours")
      // Skills
      expect(html).toContain("Python")
      expect(html).toContain("FastAPI")
      expect(html).toContain("Docker")
       // Before hydration, browser history is not verified account enrollment.
       expect(html).toContain("Loading progress")
       expect(html).toContain("Browse lessons without enrolling")
       expect(html).not.toContain("Enrollment saved to your account")
      // Curriculum embed
      expect(html).toContain('data-testid="course-curriculum-section"')
      // Career connection embed
      expect(html).toContain('data-testid="career-connection-section"')
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 4. CURRICULUM SECTION TESTS (EXPANDABLE MODULES)
  // ══════════════════════════════════════════════════════════════════════════
  describe("4. Curriculum Expandable Modules & Statuses", () => {
    it("renders modules with sequential formatting and status pills (completed, current, locked)", () => {
      // Mark module 1 lessons completed, leaving module 2 current, and module 3 locked
      const completedLessons = ["les-1-1", "les-1-2"]

      const html = renderToStaticMarkup(
        <CurriculumSection
          courseSlug="python"
          modules={sampleCourse.modules}
          completedLessonIds={completedLessons}
        />
      )

      expect(html).toContain('data-testid="course-curriculum-section"')
      expect(html).toContain("Module 01")
      expect(html).toContain("completed")
      expect(html).toContain("Module 02")
      expect(html).toContain("current")
      expect(html).toContain("Module 03")
      expect(html).toContain("locked")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 5. LESSON EXPERIENCE TESTS (DISTRACTION-FREE)
  // ══════════════════════════════════════════════════════════════════════════
  describe("5. Lesson Experience Component", () => {
    it("renders distraction-free layout with sidebar curriculum, main lesson, progress, and previous/next navigation", () => {
      const html = renderToStaticMarkup(
        <LessonExperience
          course={sampleCourse}
          initialModuleId="mod-1"
          initialLessonId="les-1-1"
        />
      )

      // Root container
      expect(html).toContain('data-testid="lesson-experience-root"')
      // Sidebar curriculum
      expect(html).toContain('data-testid="lesson-sidebar-curriculum"')
      // Top course progress
      expect(html).toContain("Progress")
      // Lesson content
      expect(html).toContain("Variables and Memory Addressing")
      // Interactive code sandbox
      expect(html).toContain("Interactive Engineering Implementation")
      // Bottom navigation
      expect(html).toContain('data-testid="lesson-bottom-nav"')
      expect(html).toContain("Mark Complete &amp; Next")
      // Career connection loop at bottom of lesson
      expect(html).toContain('data-testid="career-connection-section"')
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 6. PROGRESS TRACKING TESTS
  // ══════════════════════════════════════════════════════════════════════════
  describe("6. Learning Progress Tracker Engine", () => {
    beforeEach(() => {
      // Clear or reset in-memory state
    })

    it("tracks lesson completion and updates progress statistics", () => {
      LearningProgressTracker.markLessonComplete(
        "python",
        "mod-1",
        "test-lesson-abc",
        ["Distributed Systems", "Concurrency"]
      )

      expect(LearningProgressTracker.isLessonCompleted("test-lesson-abc")).toBe(true)
      expect(LearningProgressTracker.getSkillsGained()).toContain("Distributed Systems")
    })

    it("calculates module completion correctly", () => {
      const moduleLessons = ["les-a", "les-b"]
      expect(LearningProgressTracker.isModuleCompleted(moduleLessons)).toBe(false)

      LearningProgressTracker.markLessonComplete("python", "mod-a", "les-a")
      LearningProgressTracker.markLessonComplete("python", "mod-a", "les-b")

      expect(LearningProgressTracker.isModuleCompleted(moduleLessons)).toBe(true)
    })

    it("calculates course completion percentage and current lesson extraction", () => {
      const stats = LearningProgressTracker.getCourseProgress(sampleCourse)
      expect(stats.courseSlug).toBe("python")
      expect(stats.totalLessonsCount).toBe(4)
      expect(typeof stats.progressPercent).toBe("number")
      expect(stats.currentLessonTitle).toBeDefined()
    })

    it("tracks projects completed and project skills", () => {
      LearningProgressTracker.markProjectComplete("project-capstone-agents", ["Autonomous Agents", "LangGraph"])
      const projects = LearningProgressTracker.getCompletedProjects()
      expect(projects).toContain("project-capstone-agents")

      const skills = LearningProgressTracker.getSkillsGained()
      expect(skills).toContain("Autonomous Agents")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 7. CERTIFICATES MODAL TESTS
  // ══════════════════════════════════════════════════════════════════════════
  describe("7. Course Completion Certificates", () => {
    it("renders certificate preview, verification details, download, and share actions", () => {
      const html = renderToStaticMarkup(
        <CourseCertificateModal
          isOpen={true}
          onClose={vi.fn()}
          courseTitle="Python for Systems Architecture"
          studentName="Alex Carter"
          skills={["Python", "AsyncIO", "Docker"]}
          certificateId="ASCI-CERT-2026-TEST"
          issueDate="September 27, 2026"
        />
      )

      // Modal container
      expect(html).toContain('data-testid="course-certificate-modal"')
      // Certificate preview title
      expect(html).toContain("Certificate of Engineering Mastery")
      // Student recipient name
      expect(html).toContain("Alex Carter")
      // Course title
      expect(html).toContain("Python for Systems Architecture")
      // Skills
      expect(html).toContain("Python")
      expect(html).toContain("AsyncIO")
      expect(html).toContain("Docker")
      // Verification Hash & permanent link
      expect(html).toContain("ASCI-CERT-2026-TEST")
      expect(html).toContain("Permanent verification link:")
      expect(html).toContain("Copy Link")
      // Download PDF CTA
      expect(html).toContain("Download PDF")
      // Share actions
      expect(html).toContain("Share to LinkedIn")
      expect(html).toContain("Share on X")
    })

    it("does not render when isOpen is false", () => {
      const html = renderToStaticMarkup(
        <CourseCertificateModal
          isOpen={false}
          onClose={vi.fn()}
          courseTitle="Test Course"
        />
      )
      expect(html).toBe("")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 8. CAREER CONNECTION TESTS (LEARN -> APPLY LOOP)
  // ══════════════════════════════════════════════════════════════════════════
  describe("8. Career Connection: LEARN → APPLY Loop", () => {
    it("matches verified opportunities using course skills and displays opportunity cards", () => {
      const html = renderToStaticMarkup(
        <CareerConnection
          courseTitle="Python for Systems Architecture"
          skills={["Python", "PyTorch", "FastAPI"]}
          maxItems={3}
        />
      )

      // Section test id
      expect(html).toContain('data-testid="career-connection-section"')
      // Exact prompt title requirement
      expect(html).toContain("Opportunities that use these skills")
      // Loop description
      expect(html).toContain("LEARN → APPLY")
      // Matched skills indicator
      expect(html).toContain("Uses:")
      // Apply CTA
      expect(html).toContain("Apply Now")
    })
  })
})
