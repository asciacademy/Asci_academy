import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { resolveStudentProfile } from "@/lib/student-profile-data"
import { updateUserProfile } from "@/app/actions/user"
import { StudentProfileView } from "@/components/profile/student-profile-view"

// Mock Next.js navigation and cache
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
  usePathname: () => "/profile",
  useSearchParams: () => new URLSearchParams(),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

// Mock Supabase client
const mockGetUser = vi.fn()
const mockUpdate = vi.fn()
const mockUpsert = vi.fn()
const mockSelect = vi.fn()
const mockEq = vi.fn()
const mockSingle = vi.fn()

vi.mock("@/utils/supabase/server", () => ({
  createClient: vi.fn(() => ({
    auth: {
      getUser: mockGetUser,
    },
    from: (table: string) => ({
      update: (...args: any[]) => {
        mockUpdate(table, ...args)
        return {
          eq: (...eqArgs: any[]) => {
            mockEq(...eqArgs)
            return {
              select: () => ({
                single: () => Promise.resolve({ data: { id: "user-123", ...args[0] }, error: null }),
              }),
            }
          },
        }
      },
      upsert: (...args: any[]) => {
        mockUpsert(table, ...args)
        return Promise.resolve({ data: args[0], error: null })
      },
      select: () => ({
        eq: () => ({
          maybeSingle: () => Promise.resolve({ data: null, error: null }),
        }),
      }),
    }),
  })),
}))

describe("Phase 9: Polish User Profiles & Truthful Progress Tracking", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("resolveStudentProfile (Truthful vs Showcase Resolution)", () => {
    it("returns truthful 0-state for a real user with no completions (Anti-AI-Slop)", () => {
      const realProfile = {
        id: "usr-real-1",
        name: "Devon Lane",
        username: "devonlane",
        email: "devon@example.com",
        xp: 0,
        streak_count: 0,
        rank: "Scholar",
        bio: "",
        headline: "Junior Backend Engineer",
        github_url: "",
        portfolio_url: "",
      }
      const realUser = {
        id: "usr-real-1",
        email: "devon@example.com",
      }

      const result = resolveStudentProfile(realProfile, realUser, { totalXp: 0, streakDays: 0 }, [], [])

      expect(result.name).toBe("Devon Lane")
      expect(result.username).toBe("devonlane")
      expect(result.xp).toBe(0)
      expect(result.streak_count).toBe(0)
      // Anti-slop: zero fake courses or fake certificates
      expect(result.completedCourses).toEqual([])
      expect(result.certificates).toEqual([])
      expect(result.projects).toEqual([])
      expect(result.links?.github).toBe("")
      expect(result.github_url).toBe("")
      expect(result.links?.github).not.toContain("alexcarter")
    })

    it("accurately maps 100% completed enrollments to verified completedCourses", () => {
      const realProfile = {
        id: "usr-real-2",
        name: "Priya Sharma",
        username: "priyasharma",
      }
      const realUser = {
        id: "usr-real-2",
        email: "priya@example.com",
      }
      const enrollments = [
        {
          courseId: "course-python-101",
          slug: "python-101",
          title: "Introduction to Python",
          category: "Programming",
          progressPercent: 100,
          status: "completed",
          totalLessons: 18,
          completedLessons: 18,
          completedAt: "2026-09-15T10:00:00Z",
        },
        {
          courseId: "course-dsa-201",
          slug: "dsa-foundations",
          title: "Data Structures & Algorithms",
          category: "Computer Science",
          progressPercent: 40,
          status: "active",
          totalLessons: 30,
          completedLessons: 12,
        },
      ]

      const result = resolveStudentProfile(realProfile, realUser, { totalXp: 450, streakDays: 5 }, enrollments, [])

      expect(result.completedCourses.length).toBe(1)
      expect(result.completedCourses[0].title).toBe("Introduction to Python")
      expect(result.completedCourses[0].lessonsCount).toBe(18)
      expect(result.inProgressCourses?.length).toBe(1)
      expect(result.inProgressCourses?.[0].title).toBe("Data Structures & Algorithms")
      expect(result.inProgressCourses?.[0].progressPercent).toBe(40)
    })

    it("accurately maps real database certificates to accredited verified credentials", () => {
      const realProfile = {
        id: "usr-real-3",
        name: "Carlos Mendez",
        username: "cmendez",
      }
      const realUser = {
        id: "usr-real-3",
        email: "carlos@example.com",
      }
      const certificates = [
        {
          id: "cert-uuid-99",
          certificate_id: "ASCI-2026-GRV-8821",
          course_title: "Production Distributed Systems in Go",
          issuer_name: "ASCI Academy & Industry Council",
          issued_at: "2026-10-01T08:00:00Z",
          skills: ["Go", "Raft", "Distributed Systems"],
        },
      ]

      const result = resolveStudentProfile(realProfile, realUser, null, [], certificates)

      expect(result.certificates.length).toBe(1)
      const cert = result.certificates[0]
      expect(cert.certId).toBe("ASCI-2026-GRV-8821")
      expect(cert.title).toBe("Production Distributed Systems in Go")
      expect(cert.verified).toBe(true)
      expect(cert.verificationUrl).toBe("/verify/ASCI-2026-GRV-8821")
      expect(cert.skillsVerified).toEqual(["Go", "Raft", "Distributed Systems"])
    })

    it("preserves showcase defaults for unauthenticated demo or null profile calls", () => {
      const showcase = resolveStudentProfile(null)

      expect(showcase.name).toBe("Alex Carter")
      expect(showcase.username).toBe("alexcarter")
      expect(showcase.detailedSkills?.length).toBeGreaterThanOrEqual(4)
      expect(showcase.projects.length).toBeGreaterThanOrEqual(2)
      expect(showcase.certificates.length).toBeGreaterThanOrEqual(2)
      expect(showcase.achievements.length).toBeGreaterThanOrEqual(2)
      expect(showcase.activity?.length).toBeGreaterThanOrEqual(4)
    })
  })

  describe("updateUserProfile Server Action", () => {
    it("rejects unauthenticated caller", async () => {
      mockGetUser.mockResolvedValueOnce({ data: { user: null }, error: null })

      const res = await updateUserProfile({ name: "Hacker" })
      expect(res).toEqual({ error: "Unauthorized" })
    })

    it("updates profiles and synchronizes career_profiles and ats_resumes", async () => {
      mockGetUser.mockResolvedValueOnce({
        data: { user: { id: "user-123", email: "student@asci.academy" } },
        error: null,
      })

      const payload = {
        name: "Arjun Reddy",
        headline: "Systems Engineer · ASCI Fellow",
        bio: "Specializing in high-concurrency event brokers.",
        avatar_url: "/avatars/astronaut.png",
        github_url: "https://github.com/arjunreddy",
        portfolio_url: "https://arjunreddy.tech",
        career_goal: "Staff Engineer",
        current_path: "Distributed Systems Track",
        skills: ["Go", "Kafka", "Docker"],
      }

      const res = await updateUserProfile(payload)
      expect(res.success).toBe(true)
      expect(res.profile).toBeDefined()

      // Verifies updates to profiles
      expect(mockUpdate).toHaveBeenCalledWith("profiles", expect.objectContaining({
        name: "Arjun Reddy",
        avatar_url: "/avatars/astronaut.png",
        bio: "Systems Engineer · ASCI Fellow — Specializing in high-concurrency event brokers.",
      }))

      // Verifies sync to career_profiles
      expect(mockUpsert).toHaveBeenCalledWith(
        "career_profiles",
        expect.objectContaining({
          user_id: "user-123",
          headline: "Systems Engineer · ASCI Fellow",
          career_goals: ["Staff Engineer"],
          skills: ["Go", "Kafka", "Docker"],
        }),
        expect.anything()
      )

      // Verifies sync to ats_resumes
      expect(mockUpsert).toHaveBeenCalledWith(
        "ats_resumes",
        expect.objectContaining({
          user_id: "user-123",
          full_name: "Arjun Reddy",
          github_url: "https://github.com/arjunreddy",
        }),
        expect.anything()
      )
    })
  })

  describe("StudentProfileView Empty State Rendering", () => {
    it("renders honest empty states cleanly without exceptions for a fresh student", () => {
      const emptyProfile = resolveStudentProfile(
        {
          id: "fresh-student",
          name: "Fresh Scholar",
          username: "freshscholar",
          bio: "",
          headline: "Aspiring Engineer",
          xp: 0,
          streak_count: 0,
        },
        { id: "fresh-student", email: "fresh@asci.academy" },
        { totalXp: 0, streakDays: 0 },
        [],
        []
      )

      const element = React.createElement(StudentProfileView, {
        initialProfile: emptyProfile,
        isOwner: true,
      })

      const html = renderToStaticMarkup(element)

      // Verified component renders without error
      expect(html).toContain("Fresh Scholar")
      expect(html).toContain("Aspiring Engineer")

      // Overview tab empty state checks
      expect(html).toContain("No engineering projects added yet")
      expect(html).toContain("No verified credentials issued yet")
      expect(html).toContain("No Resume Generated Yet")
    })
  })
})
