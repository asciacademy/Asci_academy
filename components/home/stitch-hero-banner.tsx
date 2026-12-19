"use client"

import React from "react"
import Link from "next/link"
import { useAuth } from "@/context/auth-context"
import { useCareerIntelligence } from "@/lib/career-intelligence"
import { ArrowRight, Trophy, Terminal, Users, BookOpen, Zap } from "lucide-react"

export function StitchHeroBanner() {
  const { isAuthenticated } = useAuth()
  const { preferences, isOnboarded, careerProfile } = useCareerIntelligence()

  const targetRole =
    preferences.targetRoles?.[0] || careerProfile?.target_roles?.[0] || "AI Engineering"

  return (
    <section className="relative w-full rounded-3xl bg-card dark:bg-[#0B0E14] p-6 sm:p-8 lg:p-10 shadow-xs overflow-hidden border border-border dark:border-white/10">
      {/* Decorative radial gradients */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-[#0D6EFD]/15 dark:bg-[#0D6EFD]/10 blur-2xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Copy & Actions */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          {/* Access Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-primary/15 text-primary border border-primary/20">
            <Zap className="w-3.5 h-3.5 text-[#0D6EFD]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide">
              {isAuthenticated && isOnboarded
                ? `Personalized Path: ${targetRole} • 47+ Tracks & 157 Modules`
                : "Access to 47+ Engineering Tracks & 157 Modules"}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight leading-tight">
            Engineer Your Future with{" "}
            <span className="text-primary dark:text-[#0D6EFD] inline-block">ASCI Academy</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            The complete student talent ecosystem bridging computer science education with competitive hackathons, interactive visualizers, verifiable credentials, and Axel 3D AI mentorship.
          </p>

          {/* CTA Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/courses"
              className="px-6 sm:px-7 py-3 rounded-full bg-primary hover:bg-primary-hover text-white dark:bg-[#0D6EFD] dark:hover:bg-[#0B5ED7] dark:text-white text-xs sm:text-sm font-semibold transition-all shadow-xs active:scale-95 flex items-center gap-2"
            >
              <span>Explore All Tracks</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/competitions"
              className="px-5 sm:px-6 py-3 rounded-full bg-card hover:bg-secondary text-foreground text-xs sm:text-sm font-medium transition-all flex items-center gap-2 border border-border"
            >
              <Trophy className="w-4 h-4 text-[#F2B705]" />
              <span>Live Hackathons (₹25L Pools)</span>
            </Link>

            <Link
              href="/dsa"
              className="px-5 sm:px-6 py-3 rounded-full bg-card hover:bg-secondary text-foreground text-xs sm:text-sm font-medium transition-all flex items-center gap-2 border border-border"
            >
              <Terminal className="w-4 h-4 text-primary" />
              <span>Practice DSA</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Axel 3D Companion */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-[340px] sm:max-w-[400px]">
            <div className="absolute top-2 left-2 z-10 px-3 py-1 rounded-full bg-white/90 dark:bg-black/60 border border-border/80 text-[11px] font-mono font-bold tracking-wider uppercase text-foreground backdrop-blur-md shadow-2xs">
              AXEL • Learning Companion
            </div>
            <picture className="block w-full">
              <source srcSet="/images/axel/axel-hero.avif" type="image/avif" />
              <source srcSet="/images/axel/axel-hero.webp" type="image/webp" />
              <img
                src="/images/axel/axel-hero.png"
                alt="Axel — ASCI Academy learning companion"
                width={1448}
                height={1086}
                loading="eager"
                className="w-full h-auto max-h-[380px] sm:max-h-[420px] object-contain drop-shadow-[0_16px_32px_rgba(0,115,230,0.18)]"
              />
            </picture>
          </div>
        </div>
      </div>

      {/* Student Stat Badges Bar */}
      <div className="mt-8 sm:mt-10 pt-6 border-t border-border dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Stat 1 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base sm:text-lg font-bold text-foreground">14,800+</div>
            <div className="text-xs text-muted-foreground font-medium">Students Upskilling</div>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base sm:text-lg font-bold text-foreground">47 Tracks</div>
            <div className="text-xs text-muted-foreground font-medium">Modern Engineering</div>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/10 border border-[#0D6EFD]/25 flex items-center justify-center text-[#0D6EFD] font-bold shrink-0">
            <Trophy className="w-5 h-5 text-[#F2B705]" />
          </div>
          <div>
            <div className="text-base sm:text-lg font-bold text-foreground">₹25L+</div>
            <div className="text-xs text-muted-foreground font-medium">Grants &amp; Prizes</div>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
            <Zap className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <div className="text-base sm:text-lg font-bold text-foreground">100% Real</div>
            <div className="text-xs text-muted-foreground font-medium">Proof of Work</div>
          </div>
        </div>
      </div>
    </section>
  )
}
