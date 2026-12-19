"use client"

import React from "react"
import { LenisProvider } from "@/components/lenis-provider"
import { EditorialNav } from "./editorial-nav"
import { EditorialHero } from "./editorial-hero"
import { EditorialDiscoveryStrip } from "./editorial-discovery-strip"
import { EditorialLearnSection } from "./editorial-learn-section"
import { EditorialBuildSection } from "./editorial-build-section"
import { EditorialCompeteSection } from "./editorial-compete-section"
import { EditorialCareerSection } from "./editorial-career-section"
import { EditorialSkillGraphSection } from "./editorial-skill-graph-section"
import { EditorialProfileSection } from "./editorial-profile-section"
import { EditorialTransformationSection } from "./editorial-transformation-section"
import { EditorialFinalCta } from "./editorial-final-cta"
import { EditorialFooter } from "./editorial-footer"

export function EditorialLandingPage() {
  return (
    <LenisProvider>
      <div className="min-h-screen bg-[#F5F9FF] dark:bg-[#111827] text-[#111827] dark:text-[#F3F4F6] font-sans antialiased selection:bg-[#F97316]/25 selection:text-[#F97316] overflow-x-hidden">
        {/* Navigation */}
        <EditorialNav />

        {/* Main Editorial Story Flow */}
        <main id="main-content">
          {/* 01. Hero Poster */}
          <EditorialHero />

          {/* 02. Trending Discovery Strip */}
          <EditorialDiscoveryStrip />

          {/* 03. The 4-Stage Ecosystem Roadmap */}
          <EditorialTransformationSection />

          {/* 04. 01 / LEARN — Foundations & Courses */}
          <EditorialLearnSection />

          {/* 05. 02 / BUILD — Guided Projects & Interactive Simulator */}
          <EditorialBuildSection />

          {/* 06. 03 / COMPETE — Coding Tournaments & Arenas */}
          <EditorialCompeteSection />

          {/* 07. 04 / CAREER — Jobs, Internships & Skill Matching */}
          <EditorialCareerSection />

          {/* 08. 05 / ROADMAP — Interactive Skills Map */}
          <EditorialSkillGraphSection />

          {/* 09. 06 / IDENTITY — Verified Career Profile */}
          <EditorialProfileSection />

          {/* 10. Final Call to Action */}
          <EditorialFinalCta />
        </main>

        {/* 11. Editorial Footer */}
        <EditorialFooter />
      </div>
    </LenisProvider>
  )
}
