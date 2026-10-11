import { describe, it, expect } from "vitest"
import React from "react"
import { PRIMARY_NAV, STUDENT_PORTAL_NAV, EXPLORE_MEGA_MENU } from "@/components/navbar"
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav"
import { SearchCommandDialog } from "@/components/search-command-dialog"
import {
  ALL_SEARCH_ITEMS,
  SEARCH_COURSES,
  SEARCH_CHALLENGES,
  SEARCH_JOBS,
  SEARCH_INTERNSHIPS,
  SEARCH_COMPETITIONS,
  SEARCH_PROJECTS,
  SEARCH_USERS,
} from "@/lib/search-dataset"

describe("ASCI Academy — Phase 3: Global Shell & Navigation System", () => {
  describe("1. Navbar & Primary Navigation", () => {
    it("primary navigation has the 4 core pillars with correct routes", () => {
      const labels = PRIMARY_NAV.map((n) => n.label)
      expect(labels).toEqual(["Learn", "Practice", "Compete", "Career"])
      expect(PRIMARY_NAV.find((n) => n.label === "Learn")?.href).toBe("/learn")
      expect(PRIMARY_NAV.find((n) => n.label === "Practice")?.href).toBe("/dsa")
      expect(PRIMARY_NAV.find((n) => n.label === "Compete")?.href).toBe("/discover?tab=competitions")
      expect(PRIMARY_NAV.find((n) => n.label === "Career")?.href).toBe("/career")
    })

    it("student portal navigation includes all 6 ecosystem destinations", () => {
      const labels = STUDENT_PORTAL_NAV.map((n) => n.label)
      expect(labels).toEqual(["Home", "Learn", "Discover", "Career", "Applications", "Community"])
      expect(STUDENT_PORTAL_NAV.find((n) => n.label === "Home")?.href).toBe("/")
      expect(STUDENT_PORTAL_NAV.find((n) => n.label === "Discover")?.href).toBe("/discover")
      expect(STUDENT_PORTAL_NAV.find((n) => n.label === "Applications")?.href).toBe("/applications")
      expect(STUDENT_PORTAL_NAV.find((n) => n.label === "Community")?.href).toBe("/community")
    })
  })

  describe("2. Explore Mega Menu (5 Canonical Pillars)", () => {
    it("has exactly 5 canonical pillars: LEARN, PRACTICE, BUILD, COMPETE, CAREER", () => {
      const categories = EXPLORE_MEGA_MENU.map((p) => p.category)
      expect(categories).toEqual(["LEARN", "PRACTICE", "BUILD", "COMPETE", "CAREER"])
    })

    it("LEARN pillar contains structured courses, paths, tutorials, and certificates", () => {
      const pillar = EXPLORE_MEGA_MENU.find((p) => p.category === "LEARN")
      expect(pillar).toBeDefined()
      const labels = pillar!.items.map((i) => i.label)
      expect(labels).toContain("Courses")
      expect(labels).toContain("Learning Paths")
      expect(labels).toContain("Tutorials")
      expect(labels).toContain("Certificates")
      expect(labels).toContain("Skills")
    })

    it("PRACTICE pillar contains DSA, Challenges, Assessments, and RAM Inspector", () => {
      const pillar = EXPLORE_MEGA_MENU.find((p) => p.category === "PRACTICE")
      expect(pillar).toBeDefined()
      const labels = pillar!.items.map((i) => i.label)
      expect(labels).toContain("DSA")
      expect(labels).toContain("Challenges")
      expect(labels).toContain("Assessments")
      expect(labels).toContain("RAM Inspector")
    })

    it("BUILD pillar contains Projects, Simulators, and Capstones", () => {
      const pillar = EXPLORE_MEGA_MENU.find((p) => p.category === "BUILD")
      expect(pillar).toBeDefined()
      const labels = pillar!.items.map((i) => i.label)
      expect(labels).toContain("Projects")
      expect(labels).toContain("Simulators")
      expect(labels).toContain("Capstones")
    })

    it("COMPETE pillar contains Hackathons, Competitions, and Quizzes", () => {
      const pillar = EXPLORE_MEGA_MENU.find((p) => p.category === "COMPETE")
      expect(pillar).toBeDefined()
      const labels = pillar!.items.map((i) => i.label)
      expect(labels).toContain("Hackathons")
      expect(labels).toContain("Competitions")
      expect(labels).toContain("Quizzes")
    })

    it("CAREER pillar contains Jobs, Internships, Hiring Challenges, Mentorship, Resume & ATS, Applications", () => {
      const pillar = EXPLORE_MEGA_MENU.find((p) => p.category === "CAREER")
      expect(pillar).toBeDefined()
      const labels = pillar!.items.map((i) => i.label)
      expect(labels).toContain("Jobs")
      expect(labels).toContain("Internships")
      expect(labels).toContain("Hiring Challenges")
      expect(labels).toContain("Mentorship")
      expect(labels).toContain("Resume & ATS")
      expect(labels).toContain("Applications")
    })

    it("all 5 canonical pillars have descriptive subtitles and category icons", () => {
      for (const pillar of EXPLORE_MEGA_MENU) {
        expect(pillar.subtitle).toBeDefined()
        expect(pillar.subtitle!.length).toBeGreaterThan(0)
        expect(pillar.icon).toBeDefined()
      }
    })

    it("standout items have highlighted capability badges", () => {
      const dsaItem = EXPLORE_MEGA_MENU.find((p) => p.category === "PRACTICE")?.items.find((i) => i.label === "DSA")
      expect(dsaItem?.badge).toBe("474 Qs")

      const resumeItem = EXPLORE_MEGA_MENU.find((p) => p.category === "CAREER")?.items.find((i) => i.label === "Resume & ATS")
      expect(resumeItem?.badge).toBe("ATS AI")
    })
  })

  describe("3. Global Search Palette Capabilities", () => {
    it("SearchCommandDialog component is defined and callable", () => {
      expect(SearchCommandDialog).toBeDefined()
      expect(typeof SearchCommandDialog).toBe("function")
    })

    it("covers the 8 canonical search categories with rich data items", () => {
      expect(SEARCH_COURSES.length).toBeGreaterThan(0)
      expect(SEARCH_CHALLENGES.length).toBeGreaterThan(0)
      expect(SEARCH_JOBS.length).toBeGreaterThan(0)
      expect(SEARCH_INTERNSHIPS.length).toBeGreaterThan(0)
      expect(SEARCH_COMPETITIONS.filter((c) => c.type === "Hackathon").length).toBeGreaterThan(0)
      expect(SEARCH_COMPETITIONS.filter((c) => c.type === "Competition").length).toBeGreaterThan(0)
      expect(SEARCH_PROJECTS.length).toBeGreaterThan(0)
      expect(SEARCH_USERS.length).toBeGreaterThan(0)
      expect(ALL_SEARCH_ITEMS.length).toBeGreaterThanOrEqual(30)
    })

    it("all search catalog items have valid title, subtitle, href, and icon attributes", () => {
      for (const item of ALL_SEARCH_ITEMS) {
        expect(item.title).toBeTruthy()
        expect(item.subtitle).toBeTruthy()
        expect(item.href).toBeTruthy()
        expect(item.type).toBeTruthy()
        expect(["brand", "company", "avatar", "lucide"]).toContain(item.iconType)
      }
    })
  })

  describe("4. Mobile Bottom Navigation", () => {
    it("MobileBottomNav component is defined and callable", () => {
      expect(MobileBottomNav).toBeDefined()
      expect(typeof MobileBottomNav).toBe("function")
    })
  })
})
