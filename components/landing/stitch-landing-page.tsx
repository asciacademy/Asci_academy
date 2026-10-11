"use client"

import React from "react"
import { StitchLandingNavbar } from "@/components/landing/stitch-landing-navbar"
import { StitchLandingHero } from "@/components/landing/stitch-landing-hero"
import { StitchLandingMarquee } from "@/components/landing/stitch-landing-marquee"
import { StitchLandingBento } from "@/components/landing/stitch-landing-bento"
import { StitchLandingInteractiveDSA } from "@/components/landing/stitch-landing-interactive-dsa"
import { StitchLandingStats } from "@/components/landing/stitch-landing-stats"
import { StitchLandingTestimonials } from "@/components/landing/stitch-landing-testimonials"
import { StitchLandingFAQ } from "@/components/landing/stitch-landing-faq"
import { StitchLandingCTA } from "@/components/landing/stitch-landing-cta"
import { Footer } from "@/components/footer"
import type { CurriculumCourse } from "@/lib/curriculum-data"

interface StitchLandingPageProps {
  courses?: CurriculumCourse[]
  ecosystem?: any
}

export function StitchLandingPage({ courses, ecosystem }: StitchLandingPageProps) {
  return (
    <div className="min-h-screen bg-surface dark:bg-background text-on-surface flex flex-col justify-between selection:bg-primary selection:text-white">
      {/* Top Glassmorphic Navigation Bar */}
      <StitchLandingNavbar />

      <main className="flex-1 w-full">
        {/* Hero Section with Interactive Sandbox */}
        <StitchLandingHero />

        {/* Institutional Trust Logo Marquee */}
        <StitchLandingMarquee />

        {/* 6-Pillar Engineering Bento Grid */}
        <StitchLandingBento />

        {/* Live Interactive DSA Code Runner */}
        <StitchLandingInteractiveDSA />

        {/* Impact & Placement Stats */}
        <StitchLandingStats />

        {/* Authentic Student Placement Testimonials */}
        <StitchLandingTestimonials />

        {/* Frequently Asked Questions */}
        <StitchLandingFAQ />

        {/* Closing Conversion CTA */}
        <StitchLandingCTA />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  )
}
