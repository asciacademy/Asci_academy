"use client"

import React, { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Briefcase, ArrowUpRight, Award, CheckCircle2, GitBranch, Terminal, ShieldCheck } from "lucide-react"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { AppleGlassIcon } from "./primitives/apple-glass-icon"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, useGsap3DTilt, gsap } from "@/lib/gsap-motion"
import { cn } from "@/lib/utils"

export interface StudentStory {
  id: string
  name: string
  role: string
  company: string
  avatar: string
  background: string
  skillsLearned: string[]
  projectBuilt: string
  projectDesc: string
  outcome: string
  quote: string
  verifiedCohort: string
  token: string
  githubHref: string
}

function StoryCard({ story }: { story: StudentStory }) {
  const cardRef = useGsap3DTilt<HTMLDivElement>(3, 900)

  return (
    <div
      ref={cardRef}
      className="story-card bg-white dark:bg-[#111722] rounded-2xl border border-[#E2E8F0] dark:border-[#232D3F] hover:border-[#0D6EFD]/50 p-6 flex flex-col justify-between shadow-xs hover:shadow-[0_14px_32px_rgba(240,90,0,0.08)] transition-all duration-200 group"
    >
      <div>
        {/* Header: Student Profile & Verification Token */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E2E8F0] dark:border-[#232D3F]">
          <div className="flex items-center gap-3">
            <AppleGlassIcon icon={Briefcase} variant="swift-orange" size="sm" />
            <div>
              <h3 className="font-ui font-extrabold text-base text-[#0F172A] dark:text-white">
                {story.name}
              </h3>
              <div className="text-xs font-mono text-[#0D6EFD] font-semibold">
                {story.role} @ {story.company}
              </div>
            </div>
          </div>

          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#F5F9FF] dark:bg-[#0D1117] text-[#667085] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#232D3F]">
            {story.token}
          </span>
        </div>

        {/* Starting Point & Outcome */}
        <div className="space-y-2 mb-4 text-xs font-mono">
          <div className="flex items-center justify-between text-[#667085] dark:text-[#94A3B8]">
            <span>STARTING POINT:</span>
            <span className="text-[#0F172A] dark:text-white font-medium">{story.background}</span>
          </div>
          <div className="flex items-center justify-between text-[#667085] dark:text-[#94A3B8]">
            <span>OUTCOME:</span>
            <span className="text-[#0D6EFD] font-bold">{story.outcome}</span>
          </div>
        </div>

        {/* Project Built & Verification */}
        <div className="p-3 rounded-xl bg-[#F5F9FF] dark:bg-[#0D1117] border border-[#E2E8F0] dark:border-[#232D3F] mb-4 space-y-1">
          <div className="font-mono text-[10px] uppercase font-bold text-[#667085] dark:text-[#94A3B8]">
            VERIFIED REPO SHIPPED:
          </div>
          <div className="font-ui font-bold text-xs text-[#0F172A] dark:text-white">
            {story.projectBuilt}
          </div>
          <p className="text-[11px] text-[#667085] dark:text-[#94A3B8] leading-relaxed font-sans line-clamp-2">
            {story.projectDesc}
          </p>
        </div>

        {/* Quote */}
        <p className="text-xs text-[#555555] dark:text-[#CBD5E1] font-sans leading-relaxed italic mb-4">
          &ldquo;{story.quote}&rdquo;
        </p>
      </div>

      {/* Card Footer: Credential Hash & GitHub */}
      <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between text-[11px] font-mono text-[#667085] dark:text-[#94A3B8]">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#0D6EFD]" />
          <span>{story.verifiedCohort}</span>
        </div>

        <Link
          href={story.githubHref}
          className="text-[#0D6EFD] hover:text-[#0D6EFD] font-bold flex items-center gap-1 transition-colors"
        >
          <span>Verify</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  )
}

export function StudentSuccessSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  const stories: StudentStory[] = [
    {
      id: "story-1",
      name: "Aditya Verma",
      role: "AI Systems Engineer",
      company: "Synthesia Labs",
      avatar: "/avatars/alumni/user_1.jpg",
      background: "3rd Year CS Student",
      skillsLearned: ["PyTorch", "LangChain", "Vector DBs", "MCP"],
      projectBuilt: "Multi-Agent Code Review Bot",
      projectDesc: "Automated PR static analysis engine integrating GitHub Webhooks and local LLM runners.",
      outcome: "Full-Time Offer (₹22 LPA)",
      quote: "ASCI's project-driven approach forced me to build real systems rather than follow shallow tutorials. Hiring managers directly examined my GitHub repo.",
      verifiedCohort: "Cohort #08 · AI Systems",
      token: "AI",
      githubHref: "https://github.com",
    },
    {
      id: "story-2",
      name: "Sneha Patel",
      role: "Software Development Engineer",
      company: "Razorpay",
      avatar: "/avatars/alumni/user_2.jpg",
      background: "Information Technology Graduate",
      skillsLearned: ["Next.js", "TypeScript", "PostgreSQL", "Kafka"],
      projectBuilt: "Distributed Ledger Simulator",
      projectDesc: "High-throughput mock payment ledger with idempotent request routing and Redis lock management.",
      outcome: "SDE-1 Role Cleared",
      quote: "The DSA visualizers and system design playgrounds made abstract concepts click during technical rounds. I cleared Razorpay within 2 months.",
      verifiedCohort: "Cohort #06 · Full Stack",
      token: "{ }",
      githubHref: "https://github.com",
    },
    {
      id: "story-3",
      name: "Karan Singh",
      role: "Backend Infrastructure Intern",
      company: "Postman",
      avatar: "/avatars/alumni/user_3.jpg",
      background: "Electronics to CS Transition",
      skillsLearned: ["Go", "Distributed DB", "Docker", "gRPC"],
      projectBuilt: "Distributed Task Scheduler",
      projectDesc: "Fault-tolerant worker queue with Raft-inspired leader election and persistent job states.",
      outcome: "Paid Backend Internship",
      quote: "Transitioning from non-CS was daunting, but ASCI gave me the exact rigor and portfolio credibility that tech recruiters look for.",
      verifiedCohort: "Cohort #09 · Backend",
      token: "</>",
      githubHref: "https://github.com",
    },
  ]

  useGsapEffect(() => {
    if (!containerRef.current) return
    const cards = containerRef.current.querySelectorAll(".story-card")
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 35, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#F5F9FF] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] overflow-hidden transition-colors"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.25]" coordinateLabel="SYS:PROOF-01 // ALUMNI REPOSITORIES" showCoordinates />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-[680px] mb-14">
          <SectionHeaderTag
            number="11"
            label="VERIFIED OUTCOMES"
            code="ASCI-PROOF-001 // REPO PROOF OF WORK"
            accent="orange"
          />

          <h2 className="font-ui font-extrabold text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#0F172A] dark:text-white tracking-tight">
            <span>Real learners. </span>
            <span className="text-[#0D6EFD]">Real progress.</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#667085] dark:text-[#94A3B8] font-sans leading-relaxed">
            See how students master engineering fundamentals, build production artifacts, and land competitive roles.
          </p>
        </div>

        {/* 3-Column Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>

      </div>
    </section>
  )
}
