"use client"

import React from "react"
import Link from "next/link"
import { Building2, Star, CheckCircle2, Quote, ArrowRight, ShieldCheck } from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"

interface TestimonialItem {
  id: string
  name: string
  role: string
  company: string
  companyLogo: string
  college: string
  ratingAchieved: string
  quote: string
  highlight: string
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "1",
    name: "Ishu Rajora",
    role: "Software Development Engineer",
    company: "Amazon",
    companyLogo: "amazon",
    college: "IET Lucknow",
    ratingAchieved: "2140 (Div 1 · 6★)",
    quote: "ASCI completely transformed how I approach algorithms. The 474 curated sheets and weekly rated contests taught me to optimize time complexity under time constraints. When I faced the Amazon barter round, the problem was almost identical to a hard sliding window we practiced here.",
    highlight: "Cracked SDE-1 at Amazon",
  },
  {
    id: "2",
    name: "Ruchit Jagodara",
    role: "Backend Systems Engineer",
    company: "Microsoft",
    companyLogo: "microsoft",
    college: "IIT Gandhinagar",
    ratingAchieved: "2280 (Div 1 · 6★)",
    quote: "The built-in multi-language compiler with edge case test suites mirrors actual technical screening platforms. The automated invariant diagnostics and edge-case suites helped me master dynamic programming state transitions without blindly looking up solutions.",
    highlight: "L4 Offer at Microsoft",
  },
  {
    id: "3",
    name: "Sai Suman Chitturi",
    role: "Platform Engineer",
    company: "Google",
    companyLogo: "google",
    college: "IIIT Hyderabad",
    ratingAchieved: "2350 (Div 1 · 7★)",
    quote: "Going from Division 4 to Division 1 was the single biggest factor on my resume. Recruiters specifically reached out because of my verifiable skill certification and contest ratings. ASCI proves your capability beyond a paper degree.",
    highlight: "SDE-2 at Google",
  },
]

const HIRING_COMPANIES = [
  { name: "Google", brand: "google" },
  { name: "Microsoft", brand: "microsoft" },
  { name: "Amazon", brand: "amazon" },
  { name: "Uber", brand: "uber" },
  { name: "Razorpay", brand: "razorpay" },
  { name: "Docker", brand: "docker" },
  { name: "AWS", brand: "aws" },
  { name: "GitHub", brand: "github" },
]

export function PlacementOutcomes() {
  return (
    <section aria-labelledby="outcomes-heading" className="w-full space-y-8">
      {/* Hiring Companies Strip with Unstop Card Surface */}
      <div className="rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] p-6 text-center space-y-4 shadow-card">
        <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
          Companies where ASCI developers and contest winners are engineering
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-90">
          {HIRING_COMPANIES.map((comp) => (
            <div key={comp.name} className="flex items-center gap-2">
              <BrandIcon name={comp.brand} size={22} />
              <span className="font-bold text-sm text-[#1C1C1C] dark:text-white font-sans">
                {comp.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0073E6] uppercase tracking-wider mb-1">
            <Quote className="w-3.5 h-3.5" />
            <span>AUTHENTIC STUDENT OUTCOMES</span>
          </div>
          <h2
            id="outcomes-heading"
            className="text-2xl sm:text-[32px] font-bold font-sans text-[#112C4D] dark:text-white tracking-tight"
          >
            From college dorms to Tier-1 engineering teams.
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#555555] dark:text-[#94A3B8] max-w-md font-sans">
          Real feedback from engineers who solved the problems, climbed the divisions, and earned certified offers.
        </p>
      </div>

      {/* 3 Detailed Cards with Unstop Shadow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TESTIMONIALS.map((item) => (
          <div
            key={item.id}
            className="p-5 sm:p-6 rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] hover:border-[#0073E6]/40 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Top Row: Company & Rating */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-[8px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-center">
                    <BrandIcon name={item.companyLogo} size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1C1C1C] dark:text-white">{item.company}</div>
                    <div className="text-[10px] font-mono text-[#64748B]">{item.role}</div>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FFFBEF] text-[#D97706] border border-[#FDE68A]">
                  {item.ratingAchieved}
                </span>
              </div>

              {/* Quote */}
              <p className="text-xs sm:text-[13px] text-[#555555] dark:text-[#94A3B8] leading-relaxed italic font-sans">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            {/* Author Profile */}
            <div className="pt-4 mt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-[#1C1C1C] dark:text-white font-sans">{item.name}</div>
                <div className="text-[10px] font-mono text-[#64748B]">{item.college}</div>
              </div>
              <div className="text-[11px] font-mono font-semibold text-[#0073E6] dark:text-[#38BDF8] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Hire</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
