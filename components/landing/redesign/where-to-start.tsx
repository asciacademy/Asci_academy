"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, BookOpen, Code2, Terminal, Layers, FolderGit2, CheckCircle2 } from "lucide-react"
import { LandingContainer } from "./shared"
import { cn } from "@/lib/utils"

interface OnboardingOption {
  id: string
  label: string
  icon: React.ElementType
  targetRole: string
  recommendationTitle: string
  recommendationDescription: string
  targetRoute: string
  primaryTrack: string
  tags: string[]
}

const ONBOARDING_OPTIONS: OnboardingOption[] = [
  {
    id: "new-to-programming",
    label: "I'm new to programming.",
    icon: BookOpen,
    targetRole: "Foundations Track",
    recommendationTitle: "Programming Fundamentals in Python & C",
    recommendationDescription: "Start with syntax basics, control flow, loops, memory concepts, and foundational algorithms before advancing to larger frameworks.",
    targetRoute: "/courses?category=Programming",
    primaryTrack: "Programming Track",
    tags: ["Python", "C Foundations", "Memory Basics", "Syntax"],
  },
  {
    id: "learn-ai",
    label: "I want to learn AI.",
    icon: Sparkles,
    targetRole: "AI Engineer Roadmap",
    recommendationTitle: "Machine Learning, LLMs & Retrieval Systems",
    recommendationDescription: "Proceed through neural networks, vector embeddings, LangGraph agents, and production Retrieval-Augmented Generation.",
    targetRoute: "/courses?category=AI+%26+ML",
    primaryTrack: "AI & ML Track",
    tags: ["PyTorch", "Embeddings", "RAG", "Agentic Loops"],
  },
  {
    id: "master-dsa",
    label: "I want to master DSA.",
    icon: Terminal,
    targetRole: "Algorithmic Mastery",
    recommendationTitle: "Data Structures & Algorithmic Patterns",
    recommendationDescription: "Step-through visualization of arrays, two pointers, binary trees, graphs, and dynamic programming with step inspectors.",
    targetRoute: "/dsa",
    primaryTrack: "DSA Arena",
    tags: ["Arrays", "Graphs", "DP", "Complexity Analysis"],
  },
  {
    id: "become-developer",
    label: "I want to become a developer.",
    icon: Code2,
    targetRole: "Full Stack Engineer",
    recommendationTitle: "Modern Full Stack Development",
    recommendationDescription: "Master React 19, TypeScript, Next.js App Router, relational database schemas, and robust backend APIs.",
    targetRoute: "/courses?category=Web+Development",
    primaryTrack: "Web Development",
    tags: ["React 19", "Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "build-projects",
    label: "I want to build projects.",
    icon: FolderGit2,
    targetRole: "Portfolio Construction",
    recommendationTitle: "Guided Engineering Capstones",
    recommendationDescription: "Build and deploy working systems: RAG knowledge assistants, distributed key-value stores, and high-throughput services.",
    targetRoute: "/projects",
    primaryTrack: "Guided Projects",
    tags: ["Milestones", "Git Repos", "System Design", "Architecture"],
  },
  {
    id: "interview-prep",
    label: "I want interview preparation.",
    icon: Layers,
    targetRole: "Interview Readiness",
    recommendationTitle: "Technical Coding & Problem Practice",
    recommendationDescription: "Curated problem patterns, timed sandbox execution, and invariant testing designed for engineering interview rounds.",
    targetRoute: "/dsa",
    primaryTrack: "DSA Arena",
    tags: ["Coding Rounds", "Time Complexity", "Compiler Sandbox"],
  },
]

/**
 * 05 — “WHERE SHOULD I START?” (Section 17)
 * Clear, useful onboarding component.
 * Maps 6 honest student questions to available real curriculum paths.
 */
export function WhereShouldIStart() {
  const [selectedId, setSelectedId] = useState<string>("new-to-programming")

  const currentOption =
    ONBOARDING_OPTIONS.find((opt) => opt.id === selectedId) ||
    ONBOARDING_OPTIONS[0]

  return (
    <section className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-blue-50 text-[#0D6EFD] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/80 dark:border-white/10 mb-3">
            <span>Onboarding Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Where should I start?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
            Select your primary learning goal to find the right starting curriculum.
          </p>
        </div>

        {/* 2-Column Composition: [ 6 Options Selector ] [ Recommendation Card ] */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: 6 Clear Options */}
          <div className="lg:col-span-6 flex flex-col gap-2.5">
            {ONBOARDING_OPTIONS.map((option) => {
              const isSelected = option.id === selectedId
              const Icon = option.icon

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedId(option.id)}
                  className={cn(
                    "flex items-center justify-between p-4 sm:p-4.5 rounded-xl border text-left transition-all duration-150 cursor-pointer select-none",
                    isSelected
                      ? "bg-blue-50/70 dark:bg-[#121821] border-[#0D6EFD] dark:border-[#0D6EFD] shadow-2xs"
                      : "bg-slate-50/60 dark:bg-[#0F131B] border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:bg-slate-100/60"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "p-2 rounded-lg shrink-0",
                        isSelected
                          ? "bg-[#0D6EFD] text-white"
                          : "bg-slate-200/70 dark:bg-white/5 text-slate-600 dark:text-slate-400"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        isSelected
                          ? "text-slate-950 dark:text-white"
                          : "text-slate-700 dark:text-slate-300"
                      )}
                    >
                      {option.label}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "text-xs font-mono font-medium shrink-0 ml-2",
                      isSelected
                        ? "text-[#0D6EFD] dark:text-[#38BDF8]"
                        : "text-slate-400 dark:text-slate-500"
                    )}
                  >
                    {isSelected ? "Selected" : "View"}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Column: Grounded Recommendation Display */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-[#0F131B] border border-slate-200/90 dark:border-white/10 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                  Recommended Path
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-blue-100/70 text-[#0D6EFD] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/60 dark:border-white/10">
                  {currentOption.primaryTrack}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                {currentOption.recommendationTitle}
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                {currentOption.recommendationDescription}
              </p>

              {/* Skills / Key Topics */}
              <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10">
                <div className="text-[11px] font-mono uppercase text-slate-400 font-semibold mb-2">
                  Key Focus Areas
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentOption.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 flex items-center justify-between">
                <Link
                  href={currentOption.targetRoute}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D6EFD] hover:bg-[#1C49C2] text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors group cursor-pointer"
                >
                  <span>Start this path</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <span className="text-xs text-slate-400 font-mono">
                  Self-paced
                </span>
              </div>
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
