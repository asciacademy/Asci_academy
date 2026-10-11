import { HeroSection } from "@/components/landing/hero/hero-section"
import {
  LandingBuildSection,
  LandingCareerSection,
  LandingFeaturedCoursesSection,
  LandingLearningPathsSection,
  LandingTrustSection,
} from "@/components/landing/home-core-sections"
import { FinalCtaSection } from "@/components/landing/final-cta-section"

export function StudentEcosystemHome() {
  return (
    <div className="w-full selection:bg-[#F05A00]/15 selection:text-[#171717]">
      <HeroSection />
      <LandingLearningPathsSection />
      <LandingFeaturedCoursesSection />
      <LandingBuildSection />
      <LandingCareerSection />
      <LandingTrustSection />
      <FinalCtaSection />
    </div>
  )
}
