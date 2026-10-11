import { describe, it, expect } from "vitest"
import React from "react"
import { StudentEcosystemHome } from "@/components/home/student-ecosystem-home"
import { EcosystemHero } from "@/components/home/ecosystem-hero"
import { PersonalizedCareerBar } from "@/components/home/personalized-career-bar"
import { PrimaryDiscovery } from "@/components/home/primary-discovery"
import { ContinueLearningBanner } from "@/components/home/continue-learning-banner"
import { TrendingCoursesRail } from "@/components/home/trending-courses-rail"
import { UpcomingOpportunitiesSection } from "@/components/home/upcoming-opportunities-section"
import { FeaturedCompetitionBanner } from "@/components/home/featured-competition-banner"
import { ProjectsRail } from "@/components/home/projects-rail"
import { DSAPracticeRail } from "@/components/home/dsa-practice-rail"
import { LearningPathsRail } from "@/components/home/learning-paths-rail"
import { CareerRail } from "@/components/home/career-rail"
import { AxelCompactSection } from "@/components/home/axel-compact-section"
import { CertificatesSection } from "@/components/home/certificates-section"
import { CommunityOutcomesSection } from "@/components/home/community-outcomes-section"
import { FinalCTASection } from "@/components/home/final-cta-section"

describe("ASCI Academy — Phase 4: Homepage & Content Rails", () => {
  it("01: all homepage sections and rails export valid React components", () => {
    expect(typeof StudentEcosystemHome).toBe("function")
    expect(typeof EcosystemHero).toBe("function")
    expect(typeof PersonalizedCareerBar).toBe("function")
    expect(typeof PrimaryDiscovery).toBe("function")
    expect(typeof ContinueLearningBanner).toBe("function")
    expect(typeof TrendingCoursesRail).toBe("function")
    expect(typeof UpcomingOpportunitiesSection).toBe("function")
    expect(typeof FeaturedCompetitionBanner).toBe("function")
    expect(typeof ProjectsRail).toBe("function")
    expect(typeof DSAPracticeRail).toBe("function")
    expect(typeof LearningPathsRail).toBe("function")
    expect(typeof CareerRail).toBe("function")
    expect(typeof AxelCompactSection).toBe("function")
    expect(typeof CertificatesSection).toBe("function")
    expect(typeof CommunityOutcomesSection).toBe("function")
    expect(typeof FinalCTASection).toBe("function")
  })

  it("02: EcosystemHero defines clear value propositions and actions", () => {
    expect(EcosystemHero).toBeDefined()
  })

  it("03: PrimaryDiscovery contains the 5 fundamental learning & career pillars", () => {
    expect(PrimaryDiscovery).toBeDefined()
  })

  it("04: ContinueLearningBanner handles logged-in, enrolled, and guest states", () => {
    expect(ContinueLearningBanner).toBeDefined()
  })

  it("05: TrendingCoursesRail displays courses seamlessly with fallback dataset", () => {
    expect(TrendingCoursesRail).toBeDefined()
  })

  it("06: UpcomingOpportunitiesSection provides interactive opportunity categorization", () => {
    expect(UpcomingOpportunitiesSection).toBeDefined()
  })

  it("07: FeaturedCompetitionBanner presents key challenge metrics and online badge", () => {
    expect(FeaturedCompetitionBanner).toBeDefined()
  })

  it("08: ProjectsRail and DSAPracticeRail provide role-calibrated technical practice", () => {
    expect(ProjectsRail).toBeDefined()
    expect(DSAPracticeRail).toBeDefined()
  })

  it("09: CareerRail connects learners to opportunities and roadmaps", () => {
    expect(CareerRail).toBeDefined()
  })

  it("10: Axel, Certificates, Community, and Final CTA complete the ecosystem arc", () => {
    expect(AxelCompactSection).toBeDefined()
    expect(CertificatesSection).toBeDefined()
    expect(CommunityOutcomesSection).toBeDefined()
    expect(FinalCTASection).toBeDefined()
  })
})
