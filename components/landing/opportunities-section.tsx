"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Clock, MapPin, Building2, Briefcase } from "lucide-react"

interface OpportunityFeedItem {
  id: string
  title: string
  organization: string
  type: string
  location: string
  daysLeft: number
  skills: string[]
  href: string
}

const OPPORTUNITY_FEED: OpportunityFeedItem[] = [
  {
    id: "ai-intern",
    title: "AI Systems Engineering Intern",
    organization: "Google DeepMind",
    type: "AI Internship",
    location: "Remote / Hybrid",
    daysLeft: 8,
    skills: ["Python", "PyTorch", "LLMs"],
    href: "/career",
  },
  {
    id: "genai-hackathon",
    title: "Global GenAI Autonomous Hackathon",
    organization: "Anthropic & AWS",
    type: "Hackathon",
    location: "Online",
    daysLeft: 12,
    skills: ["Python", "AI Agents", "MCP"],
    href: "/competitions",
  },
  {
    id: "frontend-intern",
    title: "Frontend Engineering Intern",
    organization: "Razorpay",
    type: "Frontend Internship",
    location: "Hyderabad",
    daysLeft: 5,
    skills: ["React", "TypeScript", "Next.js"],
    href: "/career",
  },
  {
    id: "systems-swe",
    title: "Systems Software Engineer (Entry)",
    organization: "CRED",
    type: "Full-Time Role",
    location: "Bengaluru",
    daysLeft: 14,
    skills: ["Go", "Distributed Systems", "Postgres"],
    href: "/career",
  },
]

export function LandingOpportunitiesSection() {
  return (
    <section id="opportunities" className="py-16 sm:py-20 bg-[#FAF8FF] border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
              Find your next opportunity.
            </h2>
            <p className="text-sm sm:text-base text-[#475569] max-w-xl">
              Discover internships, hackathons, and entry-level engineering roles.
            </p>
          </div>

          <Link
            href="/career"
            className="text-xs font-semibold text-[#1C49C2] hover:text-[#0073E6] flex items-center gap-1 group self-start sm:self-auto"
          >
            <span>View All Opportunities</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* 4 Marketplace Feed Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {OPPORTUNITY_FEED.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl p-5 sm:p-6 bg-white border border-[#E2E8F0] shadow-xs hover:border-[#1C49C2]/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Meta Header */}
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#F2F3FF] text-[#1C49C2] font-semibold">
                    {item.type}
                  </span>
                  <span className="text-[#E11D48] font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{item.daysLeft} days left</span>
                  </span>
                </div>

                {/* Title & Organization */}
                <div>
                  <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#64748B] mt-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#64748B]" />
                    <span className="font-medium text-[#0F172A]">{item.organization}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#64748B] mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#64748B]" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Relevant Skills */}
                <div className="pt-1">
                  <span className="text-[10px] font-mono text-[#64748B] uppercase font-bold block mb-1.5">
                    Skills:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-[#FAF8FF] border border-[#E2E8F0] text-[11px] font-mono text-[#475569]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-[#E2E8F0]">
                <Link
                  href={item.href}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white hover:bg-[#F2F3FF] border border-[#E2E8F0] hover:border-[#1C49C2]/40 text-xs font-bold text-[#1C49C2] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0073E6]"
                >
                  <span>View Opportunity</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
