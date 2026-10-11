"use client"

import React from "react"
import { LenisProvider } from "@/components/lenis-provider"
import { CinematicPreloader } from "@/lib/motion/preloader"
import { IntelligentCursor } from "@/lib/motion/cursor"
import { BrutalistNavbar } from "./navigation"
import { BrutalistHeroSection } from "./hero-section"
import { BrutalistProofStrip } from "./proof-strip-section"
import { BrutalistLearningTracksSection } from "./learning-tracks-section"
import { BrutalistHowItWorksSection } from "./how-it-works-section"
import { BrutalistEcosystemSection } from "./ecosystem-section"
import { BrutalistFinalCtaSection } from "./final-cta-section"
import { BrutalistFooter } from "./footer"

export function NeoBrutalistLandingPage() {
  return (
    <LenisProvider>
      {/* 00. CHOREOGRAPHED PRELOADER & INTELLIGENT CURSOR */}
      <CinematicPreloader />
      <IntelligentCursor />

      <div className="min-h-screen bg-white text-[#0A0A0A] selection:bg-[#1C49C2] selection:text-white font-sans antialiased overflow-x-hidden">
        {/* WCAG 2.4.1 Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#FF6B00] focus:text-[#0A0A0A] focus:border-2 focus:border-[#0A0A0A] font-mono font-bold text-xs uppercase"
        >
          Skip to main content
        </a>

        {/* 01. NAVIGATION */}
        <BrutalistNavbar />

        {/* MAIN EDITORIAL CONTENT */}
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {/* 02. HERO SECTION */}
          <BrutalistHeroSection />

          {/* 03. PROOF / POSITIONING STRIP */}
          <BrutalistProofStrip />

          {/* 04. LEARNING TRACKS */}
          <BrutalistLearningTracksSection />

          {/* 05. HOW ASCI WORKS */}
          <BrutalistHowItWorksSection />

          {/* 06. ECOSYSTEM / CAREER LAYER */}
          <BrutalistEcosystemSection />

          {/* 07. FINAL CTA */}
          <BrutalistFinalCtaSection />
        </main>

        {/* 08. COLOPHON FOOTER */}
        <BrutalistFooter />
      </div>
    </LenisProvider>
  )
}
