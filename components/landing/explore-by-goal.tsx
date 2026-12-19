"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, Code2, Cpu, Terminal, Briefcase } from "lucide-react"

interface GoalItem {
  id: string
  label: string
  desc: string
  icon: React.ElementType
  href: string
}

const GOALS: GoalItem[] = [
  {
    id: "swe",
    label: "Learn software engineering",
    desc: "Java, C++, systems programming, and modern backend architectures",
    icon: Code2,
    href: "/courses?track=swe",
  },
  {
    id: "aiml",
    label: "Learn AI / ML",
    desc: "Machine learning foundations, PyTorch, LLMs, and autonomous agents",
    icon: Cpu,
    href: "/courses?track=ai",
  },
  {
    id: "dsa",
    label: "Practice DSA",
    desc: "474+ curated problems across Striver A2Z and Blind 75 sheets",
    icon: Terminal,
    href: "/dsa",
  },
  {
    id: "opps",
    label: "Find opportunities",
    desc: "Direct-track internships, verified entry-level roles, and hackathons",
    icon: Briefcase,
    href: "/career",
  },
]

export function LandingExploreByGoal() {
  const [selectedGoal, setSelectedGoal] = useState<string>("swe")

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
            What are you here to do?
          </h2>
          <span className="text-xs font-mono text-[#64748B]">
            Select a goal to jump directly to structured curricula and practice
          </span>
        </div>

        {/* 4 Compact Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {GOALS.map((goal) => {
            const Icon = goal.icon
            const isSelected = selectedGoal === goal.id
            return (
              <Link
                key={goal.id}
                href={goal.href}
                onClick={() => setSelectedGoal(goal.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-150 flex flex-col justify-between gap-3 group focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD] ${
                  isSelected
                    ? "bg-[#F2F3FF] border-[#1C49C2] shadow-2xs"
                    : "bg-white border-[#E2E8F0] hover:border-[#1C49C2]/40 hover:bg-[#FAF8FF]"
                }`}
              >
                <div className="space-y-2">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#1C49C2] text-white"
                        : "bg-[#FAF8FF] text-[#1C49C2] border border-[#E2E8F0] group-hover:bg-[#F2F3FF]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3
                      className={`text-sm font-bold leading-snug transition-colors ${
                        isSelected ? "text-[#1C49C2]" : "text-[#0F172A] group-hover:text-[#1C49C2]"
                      }`}
                    >
                      {goal.label}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed line-clamp-2">
                      {goal.desc}
                    </p>
                  </div>
                </div>

                <div
                  className={`pt-2 border-t flex items-center justify-between text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-[#DEEDFC] text-[#1C49C2]"
                      : "border-[#F1F5F9] text-[#64748B] group-hover:text-[#1C49C2]"
                  }`}
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>

      </div>
    </section>
  )
}
