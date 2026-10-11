"use client"

import React from "react"
import { SparkleIcon } from "./clay-primitives"
import { ClayNavbar } from "./clay-navbar"
import { ClayHero } from "./clay-hero"
import { ClayCategoryCarousel } from "./clay-category-carousel"
import { ClayTracksSection } from "./clay-tracks-section"
import { ClayPracticeSandbox } from "./clay-practice-sandbox"
import { ClayCommunityCard } from "./clay-community-card"

export function ClayLandingPage() {
  return (
    <div className="bg-[#7F7096] min-h-screen py-6 md:py-12 px-3 sm:px-6 flex justify-center items-start text-[#1E1B24] font-sans antialiased selection:bg-[#FFAE34] selection:text-white relative overflow-x-hidden">
      {/* Outer ambient canvas sparkles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
        <SparkleIcon className="w-6 h-6 bg-white/20 absolute top-12 left-8 animate-pulse" />
        <SparkleIcon className="w-4 h-4 bg-white/30 absolute top-36 right-12 animate-pulse" />
        <SparkleIcon className="w-8 h-8 bg-white/15 absolute bottom-24 left-16 animate-pulse" />
        <SparkleIcon className="w-5 h-5 bg-white/25 absolute bottom-40 right-16 animate-pulse" />
      </div>

      {/* Main Clay Card Canvas */}
      <main
        className="w-full max-w-[860px] lg:max-w-[940px] bg-white rounded-[36px] sm:rounded-[44px] shadow-[0_25px_60px_-15px_rgba(45,34,60,0.25)] overflow-hidden border border-white/40 p-6 sm:p-10 md:p-12 relative mx-auto z-10"
        data-purpose="academy-landing-card"
      >
        {/* Floating Sparkles inside card wrapper */}
        <SparkleIcon className="w-4 h-4 bg-[#8E7DA7]/40 absolute top-28 left-8 hidden sm:block pointer-events-none" />
        <SparkleIcon className="w-5 h-5 bg-[#8E7DA7]/60 absolute top-40 right-10 hidden sm:block pointer-events-none" />
        <SparkleIcon className="w-3.5 h-3.5 bg-[#8E7DA7]/50 absolute top-[430px] right-14 hidden sm:block pointer-events-none" />
        <SparkleIcon className="w-4 h-4 bg-[#8E7DA7]/40 absolute bottom-[420px] left-6 hidden sm:block pointer-events-none" />

        {/* Navigation Bar */}
        <ClayNavbar />

        {/* Hero Section */}
        <ClayHero />

        {/* Quick Category Carousel Pods */}
        <ClayCategoryCarousel />

        {/* Featured Curriculum ("Our Class") Section */}
        <ClayTracksSection />

        {/* Micro Section Navigation Separator */}
        <div className="flex justify-end gap-2 my-4 px-2 text-gray-500 font-mono text-xs select-none">
          <button
            type="button"
            aria-label="Previous section"
            className="hover:text-[#715E8D] transition-colors p-1"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next section"
            className="hover:text-[#715E8D] transition-colors p-1"
          >
            →
          </button>
        </div>

        {/* Interactive Practice Sandbox */}
        <ClayPracticeSandbox />

        {/* Bottom Community Showcase Card */}
        <ClayCommunityCard />
      </main>
    </div>
  )
}
