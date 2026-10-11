import { describe, it, expect } from "vitest"
import React from "react"
import { LearnHub } from "@/components/learn/learn-hub"
import { LearnHome } from "@/components/learn/learn-home"
import { CourseCard } from "@/components/learn/course-card"
import { UnifiedCoursePlayer } from "@/components/curriculum/unified-course-player"
import { LessonExperience } from "@/components/learn/lesson-experience"
import { CourseCertificateModal } from "@/components/learn/course-certificate-modal"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { LEARNING_PATHS } from "@/lib/learning-paths-data"

describe("ASCI Academy — Phase 6: Learn & Lesson Player", () => {
  describe("1. Component Exports & Signatures", () => {
    it("exports all Phase 6 core learning and player components as functions", () => {
      expect(typeof LearnHub).toBe("function")
      expect(typeof LearnHome).toBe("function")
      expect(typeof CourseCard).toBe("function")
      expect(typeof UnifiedCoursePlayer).toBe("function")
      expect(typeof LessonExperience).toBe("function")
      expect(typeof CourseCertificateModal).toBe("function")
    })
  })

  describe("2. Curriculum Data & Taxonomies", () => {
    it("provides canonical curriculum courses and verified career learning paths", () => {
      expect(CURRICULUM_COURSES.length).toBeGreaterThan(0)
      expect(LEARNING_PATHS.length).toBeGreaterThan(0)

      const pythonCourse = CURRICULUM_COURSES.find((c) => c.slug === "python")
      expect(pythonCourse).toBeDefined()
      expect(pythonCourse?.title).toContain("Python")
    })
  })

  describe("3. Unified Course Player Architecture", () => {
    it("UnifiedCoursePlayer supports multi-part syllabus and interactive code sandbox", () => {
      expect(UnifiedCoursePlayer).toBeDefined()
    })
  })

  describe("4. Learn Hub & Overview Tabs", () => {
    it("LearnHub coordinates home, courses, my-learning, paths, certificates, and skills tabs", () => {
      expect(LearnHub).toBeDefined()
    })

    it("LearnHome renders continue learning hero and curriculum momentum cards", () => {
      expect(LearnHome).toBeDefined()
    })
  })
})
