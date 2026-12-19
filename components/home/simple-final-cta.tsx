"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Users } from "lucide-react"

export function SimpleFinalCta() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 rounded-[18px] border border-border/80 dark:border-white/10 bg-gradient-to-b from-card via-card to-secondary/40 dark:from-[#0F141F] dark:via-[#111724] dark:to-[#0B0E14] shadow-xl text-center p-6 sm:p-12">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#0D6EFD]/10 dark:bg-[#0D6EFD]/15 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-2xl mx-auto space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#0D6EFD]/30 bg-[#0D6EFD]/10 text-[#0D6EFD] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Start Building Today • No Credit Card Required</span>
        </div>

        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
          Your Future in Tech &amp; AI Starts Right Here.
        </h2>

        <p className="text-xs sm:text-sm lg:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
          Join thousands of college students and tech builders learning autonomous agents, machine learning, full-stack web development, and workflow automations.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-7 py-3 rounded-[9px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white font-semibold text-sm transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span>Get Started for Free</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/courses"
            className="w-full sm:w-auto px-6 py-3 rounded-[9px] border border-border dark:border-white/10 bg-card hover:bg-secondary dark:hover:bg-[#161D2B] text-foreground font-semibold text-sm transition-colors flex items-center justify-center gap-2"
          >
            <span>Browse All Tracks &amp; Roadmaps</span>
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Forever Free Starter Tier</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Weekly Live Interactive Classes</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Direct 1-on-1 Mentorship</span>
          </div>
        </div>
      </div>
    </section>
  )
}
