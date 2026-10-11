"use client"

import React, { useState } from "react"
import { GlobalSearchModal } from "@/components/landing/search-modal"
import { SkipToContent } from "@/components/landing/skip-to-content"
import { P1Navbar } from "./navbar"
import { P1Hero } from "./hero"
import { P1TrustStrip } from "./search-trust-categories"
import { P1CourseDiscovery } from "./course-discovery"
import { P1LearningPaths } from "./learning-paths"
import { P1Projects } from "./projects"
import { P1Community, P1Instructors, P1Testimonials } from "./community-instructors-testimonials"
import { P1CareerCTA, P1Footer } from "./cta-and-footer"
import { UnderHeroDiscoveryCards } from "@/components/landing/redesign/under-hero-cards"
import { ExploreByDomainPathways } from "@/components/landing/redesign/domain-pathways"

/**
 * ============================================================================
 * ASCI ACADEMY — PHASE 1 LANDING PAGE
 * ============================================================================
 *
 * Visual Identity: Deep Black + Rich Purple + Electric Violet + Magenta/Pink
 *
 * Architecture:
 *   01. Navbar (sticky, transparent → blurred)
 *   02. Hero (full viewport, gradient headline, floating cards)
 *   03. Search (trending pills, ⌘K shortcut)
 *   04. Trust Strip (social proof statistics)
 *   05. Course Discovery (filterable course grid)
 *   06. Categories (8-category browse grid)
 *   07. Learning Paths (3 career roadmap cards)
 *   08. Projects / Practice (4 project cards)
 *   09. Community (stats + live activity feed)
 *   10. Instructor Section (4 expert instructor cards)
 *   11. Testimonials (3 alumni testimonial cards)
 *   12. Career CTA (gradient banner with trust markers)
 *   13. Footer (brand, links, social, copyright)
 *
 * Design Tokens: components/landing/phase1/design-tokens.ts
 * Shared Primitives: components/landing/phase1/shared.tsx
 */

interface Phase1LandingProps {
  courses?: unknown
  ecosystem?: unknown
}

export function Phase1LandingPage({ courses, ecosystem }: Phase1LandingProps = {}) {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="min-h-screen w-full bg-[#08080A] text-white flex flex-col overflow-x-hidden selection:bg-[#8B5CF6]/20 selection:text-[#D4B5FF] font-sans antialiased">
      {/* Accessible skip link */}
      <SkipToContent />

      {/* 01 — NAVIGATION */}
      <P1Navbar onSearchClick={() => setSearchOpen(true)} />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">
        {/* 02 — HERO */}
        <P1Hero />

        {/* 02.1 — CARDS UNDER MAIN HEADING ([Internships][Jobs][Competitions][Mock Tests][Hackathons][100 Days to Code]) */}
        <UnderHeroDiscoveryCards />

        {/* 02.2 — EXPLORE BY DOMAIN (8 High-Demand Pathways with 3D Illustrations) */}
        <ExploreByDomainPathways />

        {/* 04 — TRUST STRIP */}
        <P1TrustStrip />

        {/* 05 — COURSE DISCOVERY */}
        <P1CourseDiscovery />

        {/* 06 — LEARNING PATHS */}
        <P1LearningPaths />

        {/* 08 — PROJECTS / PRACTICE */}
        <P1Projects />

        {/* 09 — COMMUNITY */}
        <P1Community />

        {/* 10 — INSTRUCTORS */}
        <P1Instructors />

        {/* 11 — TESTIMONIALS */}
        <P1Testimonials />

        {/* 12 — CAREER CTA */}
        <P1CareerCTA />
      </main>

      {/* 13 — FOOTER */}
      <P1Footer />

      {/* Global Search Modal */}
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
