"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, Trophy, Briefcase, Code2, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const BANNERS = [
  {
    id: "hackathon",
    eyebrow: "Flagship Hackathon",
    title: "National Student Hackathon 2026",
    subtitle: "Build autonomous agents. Compete for ₹10L+ prize pools and fast-track interviews.",
    cta: "Register Now",
    href: "/competitions",
    tone: "from-[#1C4980] via-[#163b6b] to-[#0F2847]",
    accent: "bg-[#FFC700] text-[#1C1C1C]",
    icon: Trophy,
  },
  {
    id: "internships",
    eyebrow: "Hiring Now",
    title: "2,400+ Engineering Internships",
    subtitle: "Verified roles from startups to FAANG-track teams. Apply with one ASCI profile.",
    cta: "Explore Internships",
    href: "/internships",
    tone: "from-[#0D6EFD] via-[#0B5ED7] to-[#1C4980]",
    accent: "bg-white text-[#0D6EFD]",
    icon: Briefcase,
  },
  {
    id: "practice",
    eyebrow: "Practice Arena",
    title: "Master DSA with 470+ Challenges",
    subtitle: "Interactive visualizers, A2Z sheet, and Axel AI hints — interview-ready practice.",
    cta: "Open Practice Arena",
    href: "/dsa",
    tone: "from-[#112C4D] via-[#1C4980] to-[#0D6EFD]",
    accent: "bg-[#05C165] text-white",
    icon: Code2,
  },
]

const STATS = [
  { value: "14,800+", label: "Students learning" },
  { value: "47", label: "Engineering tracks" },
  { value: "₹25L+", label: "Contest prizes" },
  { value: "98.4%", label: "Placement verified" },
]

export function UnstopHero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % BANNERS.length)
    }, 5500)
    return () => window.clearInterval(id)
  }, [])

  const banner = BANNERS[index]
  const Icon = banner.icon

  return (
    <section className="relative w-full bg-[#F6F8FA] border-b border-[#E2E2E2]">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8 sm:pb-10">
        {/* Promotional banner carousel — Unstop signature */}
        <div className="relative overflow-hidden rounded-2xl shadow-[0_6px_16px_rgba(0,0,0,0.08)]">
          <div className={cn("relative min-h-[220px] sm:min-h-[260px] lg:min-h-[300px] bg-gradient-to-br p-6 sm:p-8 lg:p-10 text-white", banner.tone)}>
            <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-[#FFC700]/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full", banner.accent)}>
                  <Icon className="w-3.5 h-3.5" />
                  {banner.eyebrow}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-bold leading-[1.15] tracking-tight">
                {banner.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
                {banner.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={banner.href}
                  className="inline-flex items-center h-11 px-5 rounded-lg text-sm font-semibold bg-white text-[#1C4980] hover:bg-[#F2F8FE] shadow-sm transition-colors active:scale-[0.98]"
                >
                  {banner.cta}
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center h-11 px-5 rounded-lg text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/25 text-white transition-colors"
                >
                  Create free account
                </Link>
              </div>
            </div>

            {/* Carousel controls */}
            <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous banner"
                onClick={() => setIndex((i) => (i - 1 + BANNERS.length) % BANNERS.length)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 px-2">
                {BANNERS.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-label={`Show banner ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === index ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next banner"
                onClick={() => setIndex((i) => (i + 1) % BANNERS.length)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Brand positioning row under banner */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0D6EFD] mb-2">
              Student talent ecosystem
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1C4980] leading-tight">
              Engineer your future with{" "}
              <span className="text-[#0D6EFD]">ASCI Academy</span>
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#727272] max-w-2xl leading-relaxed">
              Learn engineering, practice DSA, compete in hackathons, and land verified internships & jobs — one profile across the full talent pipeline.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white border border-[#E2E2E2] px-3.5 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              >
                <div className="text-lg font-bold text-[#1C1C1C]">{stat.value}</div>
                <div className="text-[12px] text-[#727272] mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Axel AI strip */}
        <Link
          href="/axel"
          className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-[#DEEDFC] bg-gradient-to-r from-[#F2F8FE] to-white p-4 sm:p-5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.06)] transition-shadow"
        >
          <div className="w-11 h-11 rounded-xl bg-[#0D6EFD] text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#1C1C1C]">Axel AI Mentor</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F7F5FE] text-[#6548EE] border border-[#EBE7FD]">
                BETA
              </span>
            </div>
            <p className="text-[13px] text-[#727272] mt-0.5">
              Socratic coding help, study plans, and interview prep — without spoiling answers.
            </p>
          </div>
          <span className="inline-flex items-center text-[13px] font-semibold text-[#0D6EFD]">
            Summon Axel
            <ArrowRight className="w-4 h-4 ml-1" />
          </span>
        </Link>
      </div>
    </section>
  )
}
