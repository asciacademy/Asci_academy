"use client"

import React from "react"
import Link from "next/link"
import { SparkleIcon, ClayButton } from "./clay-primitives"

export function ClayCommunityCard() {
  return (
    <section className="mt-6 rounded-[32px] border border-gray-200/90 bg-white p-6 sm:p-10 relative overflow-hidden" data-purpose="community-showcase-card">
      {/* Decorative sparkles within card */}
      <SparkleIcon className="w-5 h-5 bg-[#8E7DA7]/40 absolute top-8 left-8" />
      <SparkleIcon className="w-3.5 h-3.5 bg-[#8E7DA7]/40 absolute bottom-12 right-12" />

      {/* Inner Tagline Header */}
      <div className="text-center max-w-xl mx-auto">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
          - ASCI Academy -
        </p>

        {/* Main Community Heading with Amber Highlight Pill */}
        <h3 className="text-2xl sm:text-3xl font-black text-gray-900 leading-snug tracking-tight">
          Helps you learn and hone your skills through a trusted
          <span className="inline-block bg-[#FFAE34]/80 text-gray-950 px-3.5 py-0.5 rounded-full font-bold mx-1 shadow-sm">
            ASCI Academy
          </span>
          community
        </h3>

        {/* Description Note */}
        <p className="text-xs text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
          Come join us to master computer science fundamentals, build production capstones,
          and prepare for top engineering roles with verifiable proof.
        </p>

        {/* Action Button */}
        <div className="mt-6 flex justify-center">
          <ClayButton variant="amber" size="md" href="/signup" withArrow>
            Join Cohort
          </ClayButton>
        </div>
      </div>

      {/* Card Sub-Footer Bar */}
      <footer className="mt-10 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-3" data-purpose="card-footer">
        <div className="font-medium text-gray-500">
          Part of ASCI Academy Platform
        </div>

        {/* Social / Direct Links */}
        <div className="flex items-center gap-3 text-gray-400">
          <Link aria-label="Explore Courses" className="hover:text-gray-700 transition-colors" href="/courses">
            Courses
          </Link>
          <span>•</span>
          <Link aria-label="Practice DSA" className="hover:text-gray-700 transition-colors" href="/dsa">
            DSA Arena
          </Link>
          <span>•</span>
          <Link aria-label="Career Portal" className="hover:text-gray-700 transition-colors" href="/career">
            Career
          </Link>
        </div>

        {/* Attribution / Archive */}
        <div className="font-mono text-[10px] text-gray-400">
          Archived by ASCI • 2026
        </div>
      </footer>
    </section>
  )
}
