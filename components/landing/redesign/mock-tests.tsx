"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, Clock, ShieldCheck, Target, CheckCircle2, ChevronRight, BrainCircuit, Code, Database, Monitor, Server, Briefcase } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { LandingContainer, SectionHeader, AsciBadge } from "./shared"
import { cn } from "@/lib/utils"

export function RoleBasedMockTests() {
  const [activeTab, setActiveTab] = useState<"Tech" | "Management" | "General">("Tech")

  const mockTests = {
    Tech: [
      {
        title: "Full Stack Engineer (React/Node)",
        description: "End-to-end assessment on React 19, Next.js, and API design.",
        time: "60 mins",
        questions: 45,
        icon: Code,
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        title: "Backend Distributed Systems",
        description: "Test your knowledge on concurrency, sharding, and caching.",
        time: "90 mins",
        questions: 60,
        icon: Server,
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg",
      },
      {
        title: "AI & Machine Learning",
        description: "Evaluate your skills in RAG, vector databases, and LLM tuning.",
        time: "120 mins",
        questions: 50,
        icon: BrainCircuit,
        logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
    ],
    Management: [
      {
        title: "Technical Product Manager",
        description: "Assess agile methodologies, system design, and roadmap planning.",
        time: "60 mins",
        questions: 40,
        icon: Briefcase,
      },
      {
        title: "Engineering Manager",
        description: "Test leadership, system architecture, and team scaling scenarios.",
        time: "90 mins",
        questions: 50,
        icon: Target,
      }
    ],
    General: [
      {
        title: "Quantitative Aptitude",
        description: "Core logic, probability, and speed mathematics.",
        time: "45 mins",
        questions: 30,
        icon: Monitor,
      },
      {
        title: "Logical Reasoning",
        description: "Pattern recognition, data sufficiency, and critical thinking.",
        time: "45 mins",
        questions: 35,
        icon: Database,
      }
    ]
  }

  const activeTests = mockTests[activeTab]

  return (
    <section className="w-full py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#0E131F] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <SectionHeader
          title="Unlock 360° prep with realistic, AI-powered mock exams."
          description="Simulate real interview environments with timed execution, strict proctoring, and instant performance analytics."
          action={{
            label: "View All Tests",
            href: "/dsa/mock-tests",
          }}
        />

        {/* Unstop-style Tabs */}
        <div className="flex items-center gap-2 sm:gap-3 mb-8 pb-4 border-b border-slate-200/80 dark:border-white/10 overflow-x-auto no-scrollbar">
          {(["Tech", "Management", "General"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer",
                activeTab === tab
                  ? "bg-[#1C4980] text-white shadow-xs"
                  : "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-400 hover:bg-slate-200/80 hover:text-[#1C4980] dark:hover:bg-white/10"
              )}
            >
              {tab} Roles
            </button>
          ))}
        </div>

        {/* Horizontal scroll container similar to Unstop layout */}
        <motion.div layout className="flex overflow-x-auto gap-5 pb-6 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <AnimatePresence mode="popLayout">
            {activeTests.map((test) => (
              <motion.div
                key={test.title}
                layout
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -20 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="group min-w-[280px] sm:min-w-[320px] max-w-[360px] flex-1 flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 hover:border-[#1C4980]/40 dark:hover:border-blue-500/40 transition-all duration-200 shadow-xs hover:shadow-lg hover:-translate-y-1 snap-start"
              >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 shadow-2xs p-2">
                    {"logoUrl" in test && test.logoUrl ? (
                      <img src={test.logoUrl} alt="" className="w-full h-full object-contain" />
                    ) : (
                      <test.icon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    )}
                  </div>
                  <AsciBadge variant="unstop" size="sm">
                    AI Scored
                  </AsciBadge>
                </div>

                <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-[#1C4980] dark:group-hover:text-blue-400 transition-colors">
                  {test.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {test.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/5">
                <div className="flex items-center justify-between text-xs text-slate-500 font-sans mb-4">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {test.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0073E6]" />
                    {test.questions} Qs
                  </span>
                </div>
                <Link
                  href="/dsa/mock-tests"
                  className="inline-flex items-center justify-between w-full h-10 px-4 rounded-xl bg-blue-50 text-[#1C4980] hover:bg-[#1C4980] hover:text-white dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-[#1C4980] dark:hover:text-white text-xs font-semibold transition-all group/btn shadow-2xs"
                >
                  <span>Start Mock Test</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>
      </LandingContainer>
    </section>
  )
}
