"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ChevronDown, MessageSquare, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { LandingContainer } from "./shared"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * FAQ ACCORDION — EDITORIAL LAYOUT (Obsidian & Sapphire) (Section 17)
 * ============================================================================
 */
export interface FaqItem {
  id: string
  category: string
  q: string
  a: string
}

export const FAQS_DATA: FaqItem[] = [
  {
    id: "01",
    category: "Platform Architecture",
    q: "What is ASCI Academy?",
    a: "ASCI Academy (Academy of Software Craft & Intelligence) is a practical computer science and AI engineering platform where students learn through step-through visualizers, in-browser compiler challenges, and production capstone codebases evaluated against automated test suites.",
  },
  {
    id: "02",
    category: "Target Audience",
    q: "Who is ASCI for?",
    a: "ASCI is built for aspiring and practicing software engineers, computer science undergraduates, and self-taught developers who want to master practical software engineering, systems design, and algorithmic intuition to land high-impact technical roles.",
  },
  {
    id: "03",
    category: "Curriculum Design",
    q: "Are courses beginner-friendly?",
    a: "Yes. Pathways begin with clear foundational prerequisites before advancing into complex architectures. Whether you are learning basic pointer mechanics or scaling distributed Raft consensus nodes, each module provides step-by-step guidance and immediate visual feedback.",
  },
  {
    id: "04",
    category: "Production Capstones",
    q: "Do courses include real-world projects?",
    a: "Every track culminates in real, deployable production software. You build and own complete codebases—such as distributed key-value stores, hybrid vector search engines, and multi-agent AI execution loops—complete with unit tests and Docker orchestration.",
  },
  {
    id: "05",
    category: "Sandbox Technology",
    q: "How do interactive simulations work?",
    a: "Our simulators execute algorithms, data structures, and system topologies directly inside your browser sandbox. You can step forward and backward through memory pointers, inspect call stacks, simulate network latency, and observe concurrency race conditions in real time.",
  },
  {
    id: "06",
    category: "Credential Integrity",
    q: "How are certificates verified?",
    a: "Certificates are mathematically anchored to your passing test suites and sandbox code commits. Each credential generates a cryptographic SHA-256 fingerprint on the ASCI public registry, which recruiters and hiring managers can verify with one click.",
  },
  {
    id: "07",
    category: "Open Access & Pricing",
    q: "Is ASCI free to get started?",
    a: "Yes. Fundamental courses, interactive algorithm visualizers, and coding challenges are 100% free with no credit card required. Advanced specialized capstones, hackathon competitions, and specialized assessments are unlocked as you build proof of competence.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section className="relative w-full py-8 sm:py-10 lg:py-12 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      {/* Subtle atmospheric ambient glow with contained overflow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-100/15 via-transparent to-transparent dark:from-blue-950/15 dark:via-transparent to-transparent blur-3xl" />
      </div>

      <LandingContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start relative">
          
          {/* ================================================================ */}
          {/* LEFT COLUMN: EDITORIAL STICKY HEADER & HELP DOCK (5 cols)         */}
          {/* ================================================================ */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 xl:top-28 self-start">
            {/* Headline */}
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.2]">
              Frequently Asked Questions
            </h2>

            {/* Supporting Copy */}
            <p className="mt-1.5 text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              Everything you need to know about our engineering tracks, in-browser compiler sandbox, and verifiable credentials.
            </p>

            {/* Help / Community Dock Card */}
            <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-white/10 shadow-2xs">
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200/60 dark:border-blue-800/40 flex items-center justify-center text-[#1C49C2] dark:text-blue-400 shadow-2xs">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    Have a specific question?
                  </h3>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    Engineers & mentors online daily
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Can&apos;t find what you&apos;re looking for? Reach out to our community or explore technical discussion threads.
              </p>

              <Link
                href="/community"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#1C49C2] dark:text-blue-400 hover:text-[#0D6EFD] transition-colors group cursor-pointer"
              >
                <span>Join Engineering Community</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* ================================================================ */}
          {/* RIGHT COLUMN: HIGH-CRAFT ACCORDION BENTO (7 cols)                 */}
          {/* ================================================================ */}
          <div className="lg:col-span-7 space-y-3.5">
            {FAQS_DATA.map((faq, idx) => {
              const isOpen = openIndex === idx
              return (
                <div
                  key={faq.id}
                  className={cn(
                    "rounded-2xl transition-all duration-300 border overflow-hidden",
                    isOpen
                      ? "bg-white dark:bg-[#111622] border-[#1C49C2]/40 dark:border-blue-500/40 shadow-md shadow-blue-900/5 ring-1 ring-[#1C49C2]/15 dark:ring-blue-500/15"
                      : "bg-white/80 dark:bg-[#111622]/60 hover:bg-white dark:hover:bg-[#111622] border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-2xs"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus-visible:outline-none select-none group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                      {/* Monospace index */}
                      <span
                        className={cn(
                          "font-mono text-xs font-bold transition-colors shrink-0 mt-0.5 sm:mt-0",
                          isOpen
                            ? "text-[#1C49C2] dark:text-blue-400"
                            : "text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300"
                        )}
                      >
                        {faq.id}
                      </span>

                      <div>
                        {/* Category tag */}
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 font-medium">
                          {faq.category}
                        </span>
                        
                        {/* Question text */}
                        <h3
                          className={cn(
                            "text-sm sm:text-base font-bold tracking-tight transition-colors",
                            isOpen
                              ? "text-slate-900 dark:text-white"
                              : "text-slate-800 dark:text-slate-200 group-hover:text-[#1C49C2] dark:group-hover:text-blue-400"
                          )}
                        >
                          {faq.q}
                        </h3>
                      </div>
                    </div>

                    {/* Circular toggle trigger */}
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 border",
                        isOpen
                          ? "bg-[#1C49C2] text-white border-[#1C49C2] shadow-2xs rotate-180"
                          : "bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200/80 dark:border-white/10 group-hover:bg-slate-200/80 dark:group-hover:bg-white/10 group-hover:text-slate-900 dark:group-hover:text-white"
                      )}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-slate-100 dark:border-white/5">
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-7 sm:pl-8">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

        </div>
      </LandingContainer>
    </section>
  )
}
