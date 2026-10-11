"use client"

import React, { useState } from "react"
import { CheckCircle2, Quote, Building2, Briefcase, Star, Sparkles } from "lucide-react"

interface TestimonialItem {
  name: string
  role: string
  company: string
  package: string
  category: "all" | "tier1" | "fintech" | "systems"
  institution: string
  achievement: string
  quote: string
  avatar: string
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Most courses teach you how to write code that works on sample 1. Axel made me trace memory limits, cache misses, and concurrency races. That rigor directly cleared my Google L3 systems design round.",
    name: "Arjun Mehta",
    role: "Software Engineer",
    company: "Google India",
    package: "₹48 LPA",
    category: "tier1",
    institution: "IIT Madras, B.Tech CS '25",
    achievement: "Top 2% Talent Diagnostic & Raft Capstone Defense",
    avatar: "AM",
  },
  {
    quote:
      "The combination of the Striver DSA arena and the Raft distributed key-value project meant I didn't need to explain myself during interviews. The recruiters just inspected my verifiable on-chain commit ledger.",
    name: "Pooja Krishnan",
    role: "Backend Infrastructure Engineer",
    company: "Gravit Systems",
    package: "₹36 LPA",
    category: "systems",
    institution: "BITS Pilani, Goa Campus '25",
    achievement: "Won ₹3,00,000 in HackSprint '25",
    avatar: "PK",
  },
  {
    quote:
      "The ATS Resume Diagnostic gave me specific mathematical feedback on my distributed systems bullets. Bypassed the recruiter filter and had 3 offers within 40 days of completing the Java 21 Track.",
    name: "Devanshu Sharma",
    role: "Platform Engineer",
    company: "Razorpay",
    package: "₹32 LPA",
    category: "fintech",
    institution: "NIT Surathkal '25",
    achievement: "Passed Top 5% Core CS Benchmark",
    avatar: "DS",
  },
  {
    quote:
      "The live CallStack and Big-O profiler turned dynamic programming from a memorization chore into intuitive state visualization. Cleared CRED's tough machine coding round with zero hiccups.",
    name: "Sneha Rao",
    role: "Full Stack Engineer",
    company: "CRED",
    package: "₹38 LPA",
    category: "fintech",
    institution: "IIT Bombay, B.Tech '25",
    achievement: "Solved 380+ DSA Problems with 100% Test Pass",
    avatar: "SR",
  },
  {
    quote:
      "Building the micro-redis database in Go and seeing Axel point out my lock contention bottlenecks was better than any collegiate lab I took. Swiggy's principal architect was genuinely impressed during my bar-raiser round.",
    name: "Karan Johal",
    role: "Systems Engineer",
    company: "Swiggy Core Infra",
    package: "₹28 LPA",
    category: "systems",
    institution: "DTU Delhi '25",
    achievement: "Built High-Concurrency Sharded KV Store",
    avatar: "KJ",
  },
  {
    quote:
      "Coming from a Tier-3 college, recruiters usually ignored my applications. The Top 5% Talent Pass let me skip resume screening entirely and directly code in Uber's live interview environment.",
    name: "Ananya Iyer",
    role: "Software Development Engineer",
    company: "Uber",
    package: "₹44 LPA",
    category: "tier1",
    institution: "PES University '25",
    achievement: "99.1 Percentile on ASCI National Diagnostic",
    avatar: "AI",
  },
]

export function LandingTestimonialsSection() {
  const [activeCategory, setActiveCategory] = useState<"all" | "tier1" | "fintech" | "systems">("all")

  const filteredTestimonials = TESTIMONIALS.filter(
    (t) => activeCategory === "all" || t.category === activeCategory
  )

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8FF] border-b border-[#E2E8F0]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] text-[#1C49C2] text-xs font-mono font-bold uppercase tracking-wider">
              STUDENT PLACEMENTS &amp; PROOF
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              Built for the way modern engineers break in.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
              Hear from collegiate engineers who converted deep computer science fundamentals, hackathon proof-of-work, and verified diagnostic benchmarks into high-impact roles.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white border border-[#E2E8F0] shadow-2xs">
            {[
              { id: "all", label: "All Offers" },
              { id: "tier1", label: "FAANG / Tier-1" },
              { id: "fintech", label: "FinTech & Payments" },
              { id: "systems", label: "Core Systems" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#0073E6] focus:ring-offset-2 active:scale-95 ${
                  activeCategory === cat.id
                    ? "bg-[#1C49C2] text-white shadow-2xs"
                    : "text-[#64748B] hover:text-[#0F172A] hover:bg-[#F2F3FF]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl p-6 sm:p-7 bg-white border border-[#E2E8F0] flex flex-col justify-between shadow-2xs hover:shadow-xs hover:border-[#0073E6]/40 transition-all duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-7 h-7 text-[#0073E6]/30" />
                  <span className="font-mono text-xs font-extrabold text-[#0073E6] px-2.5 py-0.5 rounded-full bg-[#0073E6]/10 border border-[#0073E6]/20">
                    {t.package}
                  </span>
                </div>
                
                <p className="text-sm text-[#0F172A] leading-relaxed font-normal">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Achievement Badge */}
                <div className="p-3 rounded-xl bg-[#F2F3FF] border border-[#E2E8F0] text-xs space-y-0.5">
                  <span className="font-mono text-[10px] text-[#64748B] uppercase font-bold tracking-wider block">
                    Verified Placement Milestone
                  </span>
                  <span className="font-bold text-[#0073E6] block">
                    {t.achievement}
                  </span>
                </div>
              </div>

              {/* Author Info */}
              <div className="pt-5 mt-5 border-t border-[#E2E8F0] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1C49C2] flex items-center justify-center text-white font-mono font-bold text-xs shrink-0 shadow-2xs">
                  {t.avatar}
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm text-[#0F172A]">
                      {t.name}
                    </h3>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0073E6]" />
                  </div>
                  <div className="text-xs text-[#0073E6] font-bold">
                    {t.role} @ {t.company}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {t.institution}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
