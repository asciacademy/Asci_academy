"use client"

import React from "react"
import Link from "next/link"
import { SparkleIcon, ClayButton } from "./clay-primitives"

export function ClayHero() {
  return (
    <section className="pt-10 pb-6 relative text-center" data-purpose="hero-banner">
      {/* Cohort Badge Right Top */}
      <div className="flex justify-end mb-2 pr-2">
        <div className="inline-flex flex-col items-center bg-[#8B7A9F]/20 text-[#715E8D] px-3.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border border-[#715E8D]/20">
          <span>RE Production</span>
          <span className="text-[9px] font-semibold opacity-80">2026.04</span>
        </div>
      </div>

      {/* Large Center Headline with embedded Amber Pill and Swoop SVG */}
      <div className="max-w-2xl mx-auto mt-2">
        <h1 className="text-4xl sm:text-5xl md:text-[58px] font-black text-gray-900 tracking-tight leading-[1.14]">
          Level Up Your
          <div className="inline-flex items-center justify-center my-1 sm:my-0 align-middle">
            <span className="inline-block mx-1">Skills</span>
            {/* Amber Pill Container with Sparkle Icon matching reference */}
            <span className="inline-flex items-center justify-center w-20 h-9 sm:w-24 sm:h-11 bg-[#FFAE34] rounded-full shadow-inner mx-1 relative">
              <SparkleIcon className="w-4 h-4 bg-white animate-pulse" />
            </span>
            <span className="inline-block ml-1">with Our</span>
          </div>
          {/* Line with loop/swoop graphic indicator */}
          <div className="flex items-center justify-center gap-3 mt-1 sm:mt-2">
            <span className="relative inline-flex items-center">
              <svg
                className="w-16 h-7 sm:w-20 sm:h-8 text-[#715E8D] inline -mt-2 -mr-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                viewBox="0 0 100 45"
              >
                <path
                  d="M10,35 C50,45 90,30 75,15 C60,2 15,10 40,25 C65,40 95,20 95,20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Engineering Class</span>
            </span>
          </div>
        </h1>
      </div>

      {/* Hero Sub-Row: Stats on left, CTA on right */}
      <div className="flex items-end justify-between mt-10 pt-4 px-2 sm:px-6">
        {/* Sub-stats Pill */}
        <div className="text-left text-[11px] sm:text-xs text-gray-600 font-medium tracking-tight">
          <p className="text-gray-400 font-normal">With more than</p>
          <p className="font-extrabold text-gray-900 tracking-wide text-xs sm:text-[13px]">
            5K+ ALUMNI
          </p>
          <p className="font-extrabold text-gray-900 tracking-wide text-xs sm:text-[13px]">
            474+ CHALLENGES
          </p>
        </div>

        {/* Join Pill Button */}
        <ClayButton
          variant="amber"
          size="md"
          href="/courses"
          withArrow
          className="shadow-md"
        >
          Join us
        </ClayButton>
      </div>
    </section>
  )
}
