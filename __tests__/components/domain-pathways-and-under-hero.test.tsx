import React from "react"
import { describe, it, expect } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import {
  ExploreByDomainPathways,
  DOMAIN_PATHWAYS,
} from "@/components/landing/redesign/domain-pathways"
import {
  UnderHeroDiscoveryCards,
  UNDER_HERO_CARDS,
} from "@/components/landing/redesign/under-hero-cards"

describe("ASCI Academy — Domain Pathways & Under-Heading Discovery Cards", () => {
  describe("Under-Heading Discovery Cards", () => {
    it("renders all 9 requested opportunity cards with 3D illustration icons", () => {
      expect(UNDER_HERO_CARDS).toHaveLength(9)

      const titles = UNDER_HERO_CARDS.map((c) => c.title)
      expect(titles).toContain("Courses")
      expect(titles).toContain("Live Classes")
      expect(titles).toContain("Mentorship")
      expect(titles).toContain("Certificates")
      expect(titles).toContain("Internships")
      expect(titles).toContain("Jobs")
      expect(titles).toContain("Hackathons")
      expect(titles).toContain("DSA")
      expect(titles).toContain("Challenges")

      // Every card must have a 3D illustration icon
      UNDER_HERO_CARDS.forEach((card) => {
        expect(card.image).toBeDefined()
        expect(card.image).toMatch(/^\/images\/icons3d\/.*_3d\.png$/)
      })
    })

    it("renders markup containing all cards, links, and 3D illustration icons", () => {
      const html = renderToStaticMarkup(<UnderHeroDiscoveryCards />)
      expect(html).toContain("Courses")
      expect(html).toContain("Live Classes")
      expect(html).toContain("Mentorship")
      expect(html).toContain("Certificates")
      expect(html).toContain("Internships")
      expect(html).toContain("Jobs")
      expect(html).toContain("Hackathons")
      expect(html).toContain("DSA")
      expect(html).toContain("Challenges")

      // Verify that 3D illustration image alt text is rendered
      expect(html).toContain("Courses 3D Illustration")
      expect(html).toContain("Live Classes 3D Illustration")
      expect(html).toContain("Mentorship 3D Illustration")
      expect(html).toContain("Certificates 3D Illustration")
      expect(html).toContain("Internships 3D Illustration")
      expect(html).toContain("Jobs 3D Illustration")
      expect(html).toContain("Hackathons 3D Illustration")
      expect(html).toContain("DSA 3D Illustration")
      expect(html).toContain("Challenges 3D Illustration")
    })
  })

  describe("Explore by Domain — 8 High-Demand Pathways", () => {
    it("contains exactly 8 high-demand pathways with required tags and destinations", () => {
      expect(DOMAIN_PATHWAYS).toHaveLength(8)

      // 1. AI & Agents -> /courses?category=ai-ml (LangGraph & RAG)
      const ai = DOMAIN_PATHWAYS.find((p) => p.title === "AI & Agents")
      expect(ai).toBeDefined()
      expect(ai?.subtitle).toBe("LangGraph & RAG")
      expect(ai?.href).toBe("/courses?category=ai-ml")
      expect(ai?.image).toBe("/images/pathways/ai_agents_3d.jpg")

      // 2. DSA Arena -> /dsa (RAM Inspector)
      const dsa = DOMAIN_PATHWAYS.find((p) => p.title === "DSA Arena")
      expect(dsa).toBeDefined()
      expect(dsa?.subtitle).toBe("RAM Inspector")
      expect(dsa?.href).toBe("/dsa")
      expect(dsa?.image).toBe("/images/pathways/dsa_arena_3d.jpg")

      // 3. Learn 2026 -> /courses (React 19 & Next 16)
      const l2026 = DOMAIN_PATHWAYS.find((p) => p.title === "Learn 2026")
      expect(l2026).toBeDefined()
      expect(l2026?.subtitle).toBe("React 19 & Next 16")
      expect(l2026?.href).toBe("/courses")
      expect(l2026?.image).toBe("/images/pathways/learn_2026_3d.jpg")

      // 4. Hackathons -> /competitions (₹25L Grants)
      const hack = DOMAIN_PATHWAYS.find((p) => p.title === "Hackathons")
      expect(hack).toBeDefined()
      expect(hack?.subtitle).toBe("₹25L Grants")
      expect(hack?.href).toBe("/competitions")
      expect(hack?.image).toBe("/images/pathways/hackathons_3d.jpg")

      // 5. Capstones -> /build (Autonomous)
      const cap = DOMAIN_PATHWAYS.find((p) => p.title === "Capstones")
      expect(cap).toBeDefined()
      expect(cap?.subtitle).toBe("Autonomous")
      expect(cap?.href).toBe("/build")
      expect(cap?.image).toBe("/images/pathways/capstones_3d.jpg")

      // 6. POTD -> /dsa (+150 XP Daily)
      const potd = DOMAIN_PATHWAYS.find((p) => p.title === "POTD")
      expect(potd).toBeDefined()
      expect(potd?.subtitle).toBe("+150 XP Daily")
      expect(potd?.href).toBe("/dsa")
      expect(potd?.image).toBe("/images/pathways/potd_fire_3d.jpg")

      // 7. Mentorship -> /career (Mock Tech Calls)
      const mentor = DOMAIN_PATHWAYS.find((p) => p.title === "Mentorship")
      expect(mentor).toBeDefined()
      expect(mentor?.subtitle).toBe("Mock Tech Calls")
      expect(mentor?.href).toBe("/career")
      expect(mentor?.image).toBe("/images/pathways/mentorship_3d.jpg")

      // 8. Certificates -> /certificates (Verifiable SHA-256)
      const cert = DOMAIN_PATHWAYS.find((p) => p.title === "Certificates")
      expect(cert).toBeDefined()
      expect(cert?.subtitle).toBe("Verifiable SHA-256")
      expect(cert?.href).toBe("/certificates")
      expect(cert?.image).toBe("/images/pathways/certificates_3d.jpg")
    })

    it("renders markup without eyebrow badges and with 8 High-Demand Pathways", () => {
      const html = renderToStaticMarkup(<ExploreByDomainPathways />)
      expect(html).not.toContain("Explore by Domain")
      expect(html).toContain("8 High-Demand Pathways")
      expect(html).toContain("AI &amp; Agents")
      expect(html).toContain("LangGraph &amp; RAG")
      expect(html).toContain("DSA Arena")
      expect(html).toContain("RAM Inspector")
      expect(html).toContain("Learn 2026")
      expect(html).toContain("React 19 &amp; Next 16")
      expect(html).toContain("Hackathons")
      expect(html).toContain("₹25L Grants")
      expect(html).toContain("Capstones")
      expect(html).toContain("Autonomous")
      expect(html).toContain("POTD")
      expect(html).toContain("+150 XP Daily")
      expect(html).toContain("Mentorship")
      expect(html).toContain("Mock Tech Calls")
      expect(html).toContain("Certificates")
      expect(html).toContain("Verifiable SHA-256")
    })
  })
})
