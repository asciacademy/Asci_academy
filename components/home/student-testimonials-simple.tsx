"use client"

import React from "react"
import { Star, CheckCircle2, Building, Quote } from "lucide-react"

const TESTIMONIALS = [
  {
    name: "Rishi Mathur",
    college: "IIT Kharagpur, CS '25",
    roleLanded: "AI Engineer Intern @ Bengaluru AI Labs",
    compensation: "₹1.2 Lakh / month",
    quote:
      "College taught us theoretical Turing machines and outdated Java from 2008. At ASCI Academy, I learned LangGraph, MCP, and built a multi-agent testing suite. My interviewer was blown away by my GitHub capstones and hired me on the spot during round 2.",
    track: "Autonomous AI Agents",
  },
  {
    name: "Priya Sundaram",
    college: "BITS Pilani, EEE '26",
    roleLanded: "Full-Stack AI Developer @ US FinTech Startup",
    compensation: "$3,500 / month (Remote)",
    quote:
      "I was completely non-CS and struggling with complex web dev tutorials. The 1-on-1 mentorship made all the difference. My mentor reviewed my Next.js and Supabase code weekly and helped me debug real production blockers. I landed my first remote US role before graduating.",
    track: "Web & App Dev with AI",
  },
  {
    name: "Tanmay Deshmukh",
    college: "Pune University, IT '25",
    roleLanded: "Automation Specialist & Freelance Agency Owner",
    compensation: "₹3.5 Lakh / month revenue",
    quote:
      "The workflow automations and programmatic marketing track showed me how to solve real business pain. I started building n8n pipelines for local logistics firms, and now I run my own 3-person automation agency as a final-year student.",
    track: "AI Workflow Automations",
  },
]

export function StudentTestimonialsSimple() {
  return (
    <section className="py-12 sm:py-16">
      <div className="space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border dark:border-white/10 bg-secondary dark:bg-[#161D2B] text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD]" />
            <span>Proven Student Outcomes</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Built by Students, Proven by Real Offers
          </h2>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Here is what happens when you replace passive video watching with active building and 1-on-1 mentorship.
          </p>
        </div>

        {/* 3-Column Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-[14px] border border-border/80 dark:border-white/10 bg-card dark:bg-[#101520] flex flex-col justify-between space-y-4 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                {/* 5-Star Rating & Track Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>

                  <span className="text-[10px] font-mono text-[#0D6EFD] font-semibold px-2 py-0.5 rounded-[6px] bg-[#0D6EFD]/10 border border-[#0D6EFD]/20">
                    {t.track}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-xs text-foreground/90 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Student Metadata */}
              <div className="pt-4 border-t border-border/60 dark:border-white/5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground">
                    {t.name}
                  </span>
                  <span className="text-[11px] font-mono text-[#0D6EFD] dark:text-[#38BDF8] font-bold">
                    {t.compensation}
                  </span>
                </div>

                <div className="text-[11px] text-muted-foreground">
                  {t.college}
                </div>

                <div className="text-[11px] font-medium text-[#0D6EFD] pt-0.5">
                  {t.roleLanded}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
