"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  Play,
  Code2,
  Briefcase,
  Trophy,
  BookOpen,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const EASE_OUT = [0.23, 1, 0.32, 1] as const

const TABS = [
  { id: "dsa", label: "Practice", icon: Code2 },
  { id: "compete", label: "Compete", icon: Trophy },
  { id: "career", label: "Career", icon: Briefcase },
  { id: "learn", label: "Learn", icon: BookOpen },
] as const

type TabId = (typeof TABS)[number]["id"]

export function PremiumHero() {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState<TabId>("dsa")
  const [running, setRunning] = useState(false)
  const [output, setOutput] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setOutput(null)
      setRunning(false)
    })
    return () => { active = false }
  }, [tab])

  const runTests = () => {
    if (running) return
    setRunning(true)
    setOutput(null)
    window.setTimeout(() => {
      setRunning(false)
      setOutput("18/18 passed · 42ms · faster than 94%")
    }, reduce ? 0 : 520)
  }

  const enter = (delay = 0) =>
    reduce
      ? undefined
      : {
          initial: { opacity: 0, transform: "translateY(16px)" },
          animate: { opacity: 1, transform: "translateY(0px)" },
          transition: { duration: 0.55, ease: EASE_OUT, delay },
        }

  return (
    <section className="relative w-full overflow-hidden border-b border-[#E2E2E2]">
      {/* Full-bleed atmosphere */}
      <div className="absolute inset-0 bg-[#F4F7FB]" />
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 15% 10%, rgba(0,115,230,0.16), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 20%, rgba(28,73,128,0.12), transparent 50%), radial-gradient(ellipse 60% 40% at 50% 100%, rgba(255,199,0,0.08), transparent 45%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(28,73,128,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(28,73,128,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 85%)",
        }}
      />

      <div className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy — brand first composition */}
          <div className="lg:col-span-5 xl:col-span-5">
            <motion.p
              {...enter(0)}
              className="font-[family-name:var(--font-plus-jakarta)] text-[13px] sm:text-sm font-bold tracking-[0.08em] uppercase text-[#0D6EFD]"
            >
              ASCI Academy
            </motion.p>

            <motion.h1
              {...enter(0.06)}
              className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[2.35rem] sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.035em] leading-[1.05] text-[#112C4D]"
            >
              Learn. Compete.
              <span className="block text-[#0D6EFD]">Get hired.</span>
            </motion.h1>

            <motion.p
              {...enter(0.12)}
              className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5A6B7D] max-w-md"
            >
              The student engineering platform for courses, DSA practice, hackathons, and verified internships — one profile end to end.
            </motion.p>

            <motion.div
              {...enter(0.18)}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <Link
                href="/signup"
                className="inline-flex items-center justify-center h-12 px-6 rounded-xl text-[15px] font-semibold text-white bg-[#0D6EFD] hover:bg-[#0B5ED7] shadow-[0_1px_2px_rgba(0,115,230,0.25)] transition-[transform,background-color] duration-150 ease-out active:scale-[0.98]"
              >
                Start free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/discover"
                className="inline-flex items-center justify-center h-12 px-6 rounded-xl text-[15px] font-semibold text-[#1C4980] bg-white/80 border border-[#D5E3F2] hover:bg-white hover:border-[#0D6EFD]/40 transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.98]"
              >
                Explore opportunities
              </Link>
            </motion.div>

            <motion.div
              {...enter(0.24)}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#5A6B7D]"
            >
              {["14,800+ learners", "470+ DSA problems", "₹25L+ prizes"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#05C165]" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Dominant product stage */}
          <motion.div
            {...enter(0.14)}
            className="lg:col-span-7 xl:col-span-7"
          >
            <div className="relative rounded-2xl border border-[#D5E3F2] bg-white/90 backdrop-blur-sm shadow-[0_20px_50px_-24px_rgba(28,73,128,0.35)] overflow-hidden">
              <div className="flex items-center justify-between gap-2 px-3 sm:px-4 h-12 border-b border-[#E8EEF5] bg-[#F8FBFE]">
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                  {TABS.map((t) => {
                    const Icon = t.icon
                    const active = tab === t.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTab(t.id)}
                        className={cn(
                          "inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-[12px] font-semibold transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] whitespace-nowrap",
                          active
                            ? "bg-white text-[#0D6EFD] shadow-sm border border-[#E2E2E2]"
                            : "text-[#727272] hover:text-[#1C4980] hover:bg-white/70"
                        )}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {t.label}
                      </button>
                    )
                  })}
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#05C165]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#05C165] animate-pulse" />
                  Live
                </span>
              </div>

              <div className="p-4 sm:p-5 min-h-[300px] sm:min-h-[320px]">
                {tab === "dsa" && (
                  <div className="flex flex-col h-full min-h-[280px]">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div>
                        <p className="text-[13px] font-bold text-[#1C1C1C]">Two Sum II — Sorted Array</p>
                        <p className="text-[12px] text-[#727272] mt-0.5">Medium · O(n) time · O(1) space</p>
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#FFF8DE] text-[#B38600] border border-[#FFC700]/40">
                        POTD
                      </span>
                    </div>
                    <pre className="flex-1 rounded-xl bg-[#0F172A] text-[12px] sm:text-[13px] leading-relaxed text-slate-200 p-4 overflow-x-auto font-mono border border-slate-800">
{`def two_sum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        s = numbers[left] + numbers[right]
        if s == target: return [left + 1, right + 1]
        if s < target: left += 1
        else: right -= 1`}
                    </pre>
                    <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#E8EEF5]">
                      <p className="text-[12px] font-medium text-[#727272] min-h-[1.25rem]">
                        {running
                          ? "Running hidden suites…"
                          : output
                            ? <span className="text-[#05C165]">{output}</span>
                            : "Ready · 18 hidden test cases"}
                      </p>
                      <button
                        type="button"
                        onClick={runTests}
                        disabled={running}
                        className="inline-flex items-center justify-center h-9 px-4 rounded-lg text-[13px] font-semibold text-white bg-[#1C4980] hover:bg-[#153a66] disabled:opacity-60 transition-[transform,background-color] duration-150 ease-out active:scale-[0.97]"
                      >
                        <Play className="w-3.5 h-3.5 mr-1.5 fill-current" />
                        {running ? "Running…" : "Run tests"}
                      </button>
                    </div>
                  </div>
                )}

                {tab === "compete" && (
                  <CompetePreview />
                )}
                {tab === "career" && (
                  <CareerPreview />
                )}
                {tab === "learn" && (
                  <LearnPreview />
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function CompetePreview() {
  return (
    <div className="space-y-3">
      {[
        { title: "National Agent Hackathon", meta: "₹10L pool · 2 days left", tone: "text-[#D63500]" },
        { title: "Algorithmic Sprint #42", meta: "Live now · 418 competing", tone: "text-[#05C165]" },
        { title: "Systems Optimization Challenge", meta: "Starts in 5 days", tone: "text-[#727272]" },
      ].map((row) => (
        <div
          key={row.title}
          className="flex items-center justify-between gap-3 rounded-xl border border-[#E8EEF5] bg-[#F8FBFE] px-4 py-3"
        >
          <div>
            <p className="text-[14px] font-semibold text-[#1C1C1C]">{row.title}</p>
            <p className={cn("text-[12px] font-medium mt-0.5", row.tone)}>{row.meta}</p>
          </div>
          <Link
            href="/competitions"
            className="shrink-0 text-[12px] font-semibold text-[#0D6EFD] hover:text-[#0B5ED7]"
          >
            Enter
          </Link>
        </div>
      ))}
    </div>
  )
}

function CareerPreview() {
  return (
    <div className="space-y-3">
      {[
        { role: "SDE Intern — Backend", pay: "₹60k/mo", place: "Bengaluru / Remote" },
        { role: "ML Intern — LLM Apps", pay: "₹80k/mo", place: "Hyderabad" },
        { role: "SDE-1 — Distributed Systems", pay: "18–28 LPA", place: "Bengaluru" },
      ].map((row) => (
        <div
          key={row.role}
          className="rounded-xl border border-[#E8EEF5] bg-[#F8FBFE] px-4 py-3 flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-[14px] font-semibold text-[#1C1C1C]">{row.role}</p>
            <p className="text-[12px] text-[#727272] mt-0.5">{row.place}</p>
          </div>
          <span className="text-[13px] font-bold text-[#1C4980]">{row.pay}</span>
        </div>
      ))}
      <Link
        href="/internships"
        className="inline-flex items-center text-[13px] font-semibold text-[#0D6EFD]"
      >
        Browse all roles
        <ArrowRight className="w-3.5 h-3.5 ml-1" />
      </Link>
    </div>
  )
}

function LearnPreview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {[
        { title: "DSA A2Z Sheet", meta: "470+ problems", href: "/dsa/a2z-sheet" },
        { title: "Systems with C++", meta: "12 modules", href: "/programs/cpp" },
        { title: "Next.js Full-Stack", meta: "React 19 track", href: "/programs/webdev" },
        { title: "Enterprise Java", meta: "Interview path", href: "/programs/java" },
      ].map((card) => (
        <Link
          key={card.title}
          href={card.href}
          className="rounded-xl border border-[#E8EEF5] bg-[#F8FBFE] p-4 hover:border-[#0D6EFD]/35 hover:bg-white transition-[border-color,background-color,transform] duration-150 ease-out hover:-translate-y-0.5"
        >
          <p className="text-[14px] font-semibold text-[#1C1C1C]">{card.title}</p>
          <p className="text-[12px] text-[#727272] mt-1">{card.meta}</p>
        </Link>
      ))}
    </div>
  )
}
