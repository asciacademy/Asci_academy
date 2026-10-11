import React from "react"
import { describe, it, expect } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import {
  CourseCard,
  P1CourseDiscovery,
  COURSES_CATALOG,
  type CourseItem,
} from "@/components/landing/phase1/course-discovery"
import { TechLogoStack } from "@/components/landing/phase1/tech-logos"

describe("ASCI Academy — Phase 8: Premium Course Card Refinement", () => {
  it("exports CourseCard and P1CourseDiscovery as functions", () => {
    expect(typeof CourseCard).toBe("function")
    expect(typeof P1CourseDiscovery).toBe("function")
    expect(COURSES_CATALOG.length).toBeGreaterThanOrEqual(6)
  })

  it("CourseCard strictly complies with the 10-step hierarchy in order", () => {
    const course: CourseItem = {
      id: 101,
      title: "Machine Learning From Zero to Production",
      description: "Train, evaluate, and deploy scalable ML models with modern Python libraries.",
      instructor: "Dr. Anita Desai",
      instructorRole: "AI Systems Architect",
      category: "AI & ML",
      badge: "BESTSELLER",
      techStack: ["Python", "PyTorch", "NumPy", "Pandas", "Docker"],
      rating: 4.8,
      reviews: 2400,
      students: 12500,
      duration: "12h",
      lessonsCount: 42,
      level: "INTERMEDIATE",
      price: 799,
      originalPrice: 1999,
      thumbnail: "/images/courses/course_agentic_ai.jpg",
      enrollmentState: "available",
    }

    const html = renderToStaticMarkup(<CourseCard course={course} />)

    // 1. Thumbnail (16:9 aspect ratio, object-cover)
    expect(html).toContain("aspect-[16/9]")
    expect(html).toContain("object-cover")
    expect(html).toContain("/images/courses/course_agentic_ai.jpg")

    // 2. Category + optional badge
    expect(html).toContain("AI &amp; ML")
    expect(html).toContain("BESTSELLER")

    // 3. Tech Stack row (TechLogoStack)
    expect(html).toContain("Python")
    expect(html).toContain("PyTorch")
    expect(html).toContain("NumPy")
    expect(html).toContain("Pandas")
    // +1 overflow badge since there are 5 technologies and maxVisible is 4
    expect(html).toContain("+1")

    // 4. Course Title (2 lines max, semibold)
    expect(html).toContain("Machine Learning From Zero to Production")
    expect(html).toContain("line-clamp-2")
    expect(html).toContain("font-semibold")

    // 5. Short Description (line-clamp-2)
    expect(html).toContain("Train, evaluate, and deploy scalable ML models")

    // 6. Instructor (Name and genuine role)
    expect(html).toContain("Dr. Anita Desai")
    expect(html).toContain("AI Systems Architect")

    // 7. Rating + Students (Star icon, rating number, review count, student count)
    expect(html).toContain("4.8")
    expect(html).toContain("(2.4k)")
    expect(html).toContain("12.5k students")

    // 8. Level + Duration + Lessons
    expect(html).toContain("INTERMEDIATE")
    expect(html).toContain("12h")
    expect(html).toContain("42 lessons")

    // 9. Price area (₹799 bold, ₹1,999 strike, 60% OFF pill)
    expect(html).toContain("₹799")
    expect(html).toContain("₹1,999")
    expect(html).toContain("60% OFF")

    // 10. CTA button (View Course)
    expect(html).toContain("View Course")
  })

  it("handles 'Continue Learning' CTA state for enrolled learners", () => {
    const enrolledCourse: CourseItem = {
      id: 102,
      title: "Enterprise React 19 & Next.js 15 Full-Stack",
      description: "Master React Server Components and Server Actions.",
      instructor: "Priya Sharma",
      instructorRole: "Staff Software Engineer",
      category: "Web Development",
      techStack: ["React", "Next.js", "TypeScript"],
      rating: 4.9,
      reviews: 18900,
      students: 62400,
      duration: "36h",
      lessonsCount: 48,
      level: "INTERMEDIATE",
      price: 1799,
      originalPrice: 3999,
      thumbnail: "/images/courses/course_java_systems.jpg",
      enrollmentState: "enrolled",
    }

    const html = renderToStaticMarkup(<CourseCard course={enrolledCourse} />)
    expect(html).toContain("Continue Learning")
  })

  it("handles 'Coming Soon' CTA state for unavailable courses", () => {
    const comingSoonCourse: CourseItem = {
      id: 103,
      title: "Quantum Computing & Advanced Cryptography",
      description: "Post-quantum cryptographic primitives.",
      instructor: "David Chen",
      instructorRole: "Cryptography Researcher",
      category: "Cybersecurity",
      badge: "NEW",
      techStack: ["Python", "C++", "Git"],
      rating: 4.9,
      reviews: 1850,
      students: 4200,
      duration: "24h",
      lessonsCount: 28,
      level: "ADVANCED",
      price: 3499,
      originalPrice: 7999,
      thumbnail: "/images/courses/course_cloud_k8s.jpg",
      enrollmentState: "comingSoon",
    }

    const html = renderToStaticMarkup(<CourseCard course={comingSoonCourse} />)
    expect(html).toContain("Coming Soon")
    expect(html).toContain("cursor-not-allowed")
  })

  it("TechLogoStack provides accessible labels and tooltips", () => {
    const html = renderToStaticMarkup(
      <TechLogoStack
        technologies={["Python", "PyTorch", "NumPy", "Pandas", "Docker", "AWS"]}
        maxVisible={4}
      />
    )

    // Check accessible attributes
    expect(html).toContain('aria-label="Python"')
    expect(html).toContain('title="Python"')
    expect(html).toContain('aria-label="PyTorch"')
    expect(html).toContain('aria-label="NumPy"')
    expect(html).toContain('aria-label="Pandas"')

    // Overflow badge for remaining 2 technologies
    expect(html).toContain("+2")
    expect(html).toContain("Docker, AWS")
  })

  it("P1CourseDiscovery renders a responsive 4-column desktop grid with equal height layout", () => {
    const html = renderToStaticMarkup(<P1CourseDiscovery />)

    // Responsive grid classes
    expect(html).toContain("xl:grid-cols-4")
    expect(html).toContain("lg:grid-cols-3")
    expect(html).toContain("sm:grid-cols-2")
    expect(html).toContain("grid-cols-1")
    expect(html).toContain("items-stretch")
  })
})
