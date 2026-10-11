"use client"

import React, { useState } from "react"
import { SkipToContent } from "@/components/landing/skip-to-content"
import { GlobalSearchModal } from "@/components/landing/search-modal"
import { RedesignNavbar } from "@/components/landing/redesign/navbar"
import { RedesignHero } from "@/components/landing/redesign/hero"
import { UnderHeroDiscoveryCards } from "@/components/landing/redesign/under-hero-cards"
import { StitchLandingMarquee } from "@/components/landing/stitch-landing-marquee"
import { ExploreByDomainPathways } from "@/components/landing/redesign/domain-pathways"
import { WhereShouldIStart } from "@/components/landing/redesign/where-to-start"
import { PopularLearningPaths } from "@/components/landing/redesign/learning-paths"
import { TrendingCourses } from "@/components/landing/redesign/trending-courses"
import { InteractiveSimulations } from "@/components/landing/redesign/simulations"
import { ChallengesAndDsaSection } from "@/components/landing/redesign/challenges-and-dsa"
import { CareerSection } from "@/components/landing/redesign/career"
import {
  SkillVerification,
  CertificationPreview,
} from "@/components/landing/redesign/verification-and-certificate"
import { StudentWorkAndOutcomes } from "@/components/landing/redesign/student-work"
import { WhyAsciSection } from "@/components/landing/redesign/why-asci"
import { FaqSection } from "@/components/landing/redesign/testimonials-and-faq"
import { LandingFinalCtaSection } from "@/components/landing/final-cta-section"
import { Footer01 } from "@/components/ui/footer-01"

export interface AsciLandingPageProps {
  courses?: any[]
  ecosystem?: any
  user?: {
    id: string
    email?: string
    user_metadata?: { name?: string; full_name?: string }
  } | null
  activeEnrollment?: {
    courseId: string
    courseTitle: string
    slug: string
    currentLessonTitle?: string
    currentLessonId?: string
    completedLessons: number
    totalLessons: number
    progressPercent: number
  } | null
  userEnrollments?: Record<string, { completed_lessons: number; progress_percent: number }>
  hackathons?: any[]
  jobs?: any[]
  testimonials?: any[]
}

/**
 * ============================================================================
 * ASCI ACADEMY — PRODUCTION LMS REDESIGN
 * ============================================================================
 * 19-Section Production Architecture (Section 10):
 * 01 — Navigation (Sticky, real routes, ⌘K search, auth state)
 * 02 — Hero (Editorial headline, clear value, Axel brand companion)
 * 03 — ASCI Learning Model (6 pillars: Courses, Practice, Projects, Challenges, Certificates, Career)
 * 04 — Find Your Path (Real domain categories & dynamic counts)
 * 05 — Where Should I Start? (Interactive student goal selector to real courses)
 * 06 — Learning Paths (Backend-driven roadmaps from curriculum milestones)
 * 07 — Explore Courses (Category-filtered catalog, real metadata, no fake ratings)
 * 08 — Product / LMS Preview (Real authenticated vs anonymous product view)
 * 09 — Learn by Doing (Flagship interactive simulations: DSA, AI RAG, System Design, DB)
 * 10 — Projects Showcase (Real guided engineering capstones)
 * 11 — DSA / Challenges / Hackathons (Problem solver & genuine hackathon records)
 * 12 — Career (Learn -> Build -> Prove -> Apply & genuine opportunities)
 * 13 — Skill Verification (4-stage code verification pipeline)
 * 14 — Certificates (Authentic certificate template preview with /verify)
 * 15 — Real Student Work / Outcomes (Only genuine approved testimonials; omits if none)
 * 16 — Why ASCI (Technical educational philosophy)
 * 17 — FAQ (Product questions & answers)
 * 18 — Final CTA (Clean conversion banner with real routes)
 * 19 — Footer (Clean semantic footer with real platform links)
 */
export function AsciLandingPage({
  courses = [],
  ecosystem = null,
  user = null,
  activeEnrollment = null,
  userEnrollments = {},
  hackathons = [],
  jobs = [],
  testimonials = [],
}: AsciLandingPageProps) {
  const effectiveHackathons = hackathons.length > 0 ? hackathons : (ecosystem?.hackathons || [])
  const effectiveJobs = jobs.length > 0 ? jobs : (ecosystem?.jobs || [])
  const [searchOpen, setSearchOpen] = useState(false)

  const handleOpenSearch = () => {
    setSearchOpen(true)
  }

  const handleCloseSearch = () => {
    setSearchOpen(false)
  }

  return (
    <div className="min-h-screen w-full bg-white dark:bg-[#0B0E14] text-slate-900 dark:text-white flex flex-col justify-between selection:bg-[#0073E6] selection:text-white dark:selection:bg-[#0073E6] dark:selection:text-white font-sans antialiased transition-colors duration-150">
      {/* 0. Accessible Skip-to-Content Link */}
      <SkipToContent />

      {/* 01 — NAVIGATION (Real routes, ⌘K search, authentic auth state) */}
      <RedesignNavbar onSearchClick={handleOpenSearch} user={user} />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">
        {/* 02 — HERO (Editorial headline & Axel brand companion) */}
        <RedesignHero />

        {/* 03 — UNDER-HERO QUICK DISCOVERY CARDS */}
        <UnderHeroDiscoveryCards />

        {/* 04 — INSTITUTIONAL TRUST MARQUEE */}
        <StitchLandingMarquee />

        {/* 05 — FIND YOUR PATH (8 High-Demand Pathways) */}
        <ExploreByDomainPathways courses={courses} />

        {/* 06 — LEARN BY DOING (Interactive Visualizers & Simulations) */}
        <InteractiveSimulations />

        {/* 07 — LEARNING PATHS (Curated Engineering Roadmaps) */}
        <PopularLearningPaths />

        {/* 08 — EXPLORE COURSES (Trending Engineering Courses) */}
        <TrendingCourses courses={courses} userEnrollments={userEnrollments} />

        {/* 09 — DSA / CHALLENGES / HACKATHONS */}
        <ChallengesAndDsaSection hackathons={effectiveHackathons} />

        {/* 10 — CAREER (Direct Industry Placement & Verified Pipeline) */}
        <CareerSection jobs={effectiveJobs} />

        {/* 11 — SKILL VERIFICATION & CERTIFICATES */}
        <SkillVerification />
        <CertificationPreview />

        {/* 12 — REAL STUDENT WORK / TESTIMONIALS */}
        <StudentWorkAndOutcomes testimonials={testimonials} />

        {/* 13 — WHY ASCI & FAQ */}
        <WhyAsciSection />
        <FaqSection />

        {/* 14 — FINAL CTA */}
        <LandingFinalCtaSection />
      </main>

      {/* 19 — FOOTER */}
      <Footer01 />

      {/* Global ⌘K Search Modal */}
      <GlobalSearchModal isOpen={searchOpen} onClose={handleCloseSearch} />
    </div>
  )
}
