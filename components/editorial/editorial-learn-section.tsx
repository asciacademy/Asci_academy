"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, Clock, Award, Sparkles, CheckCircle2, ChevronRight, BarChart2 } from "lucide-react"
import { Asci3DIcon } from "@/components/icons/asci-3d-icon"
import {
  HandDrawnArrow,
  SquiggleUnderline,
  HandDrawnCircle,
  SparkStar,
  Starburst,
  EditorialStamp,
} from "./doodle-library"

interface CoursePoster {
  index: string
  category: string
  title: string
  iconName: string
  modules: string
  level: string
  accentColor: string
  bgTint: string
  href: string
  featured?: boolean
}

const COURSES: CoursePoster[] = [
  {
    index: "01",
    category: "AI & ML",
    title: "MACHINE LEARNING & AGENTS",
    iconName: "ai",
    modules: "14 MODULES",
    level: "INTERMEDIATE",
    accentColor: "border-[#1C49C2] dark:border-[#0D6EFD]",
    bgTint: "bg-blue-50/60 dark:bg-blue-950/20",
    href: "/courses",
    featured: true,
  },
  {
    index: "02",
    category: "SYSTEMS",
    title: "DATA STRUCTURES & ALGORITHMS",
    iconName: "algorithms",
    modules: "474 PROBLEMS",
    level: "ALL LEVELS",
    accentColor: "border-[#7C3AED]",
    bgTint: "bg-purple-50/60 dark:bg-purple-950/20",
    href: "/practice",
  },
  {
    index: "03",
    category: "CORE",
    title: "PYTHON FOR ENGINEERS",
    iconName: "programming",
    modules: "10 MODULES",
    level: "BEGINNER",
    accentColor: "border-[#0D6EFD]",
    bgTint: "bg-orange-50/60 dark:bg-orange-950/20",
    href: "/courses",
  },
  {
    index: "04",
    category: "SCALE",
    title: "DISTRIBUTED SYSTEM DESIGN",
    iconName: "systems",
    modules: "16 MODULES",
    level: "ADVANCED",
    accentColor: "border-[#111827] dark:border-white",
    bgTint: "bg-gray-50 dark:bg-gray-800/40",
    href: "/courses",
  },
]

export function EditorialLearnSection() {
  const [activeRole, setActiveRole] = useState<"ai" | "backend" | "swe">("ai")

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F9FF] dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-white/10" data-purpose="editorial-learn-section">
      <div className="max-w-[1240px] mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EditorialStamp>01 / LEARN</EditorialStamp>
              <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
                {"//"} FOUNDATIONAL CRAFT
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black text-[#111827] dark:text-white tracking-tight uppercase leading-[0.95]">
              MASTER THE <br />
              <span className="text-[#1C49C2] dark:text-[#0D6EFD]">FOUNDATIONS.</span>
            </h2>

            <div className="flex items-center gap-2 mt-3">
              <p className="font-mono text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300">
                Build skills that compound. Real code, step-by-step guidance, and hands-on exercises.
              </p>
              <SparkStar className="w-4 h-4 text-[#FACC15]" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold bg-[#111827] dark:bg-white text-white dark:text-gray-950 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 uppercase tracking-wider"
            >
              <span>VIEW ALL COURSES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Asymmetrical Poster Course Cards Grid matching Section 13 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COURSES.map((course) => (
            <Link
              key={course.title}
              href={course.href}
              className={`group relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#161C26] border-2 ${course.accentColor} transition-all transform hover:-translate-x-1 hover:-translate-y-1 overflow-hidden`}
            >
              {/* Top Header Row */}
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-gray-900/10 dark:border-white/10 text-xs font-mono">
                  <span className="font-bold text-gray-400">
                    {course.index} / {course.category}
                  </span>
                  {course.featured && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#F97316] text-white">
                      TOP TRACK
                    </span>
                  )}
                </div>

                {/* Course Title */}
                <h3 className="text-xl sm:text-2xl font-black text-[#111827] dark:text-white mt-4 tracking-tight leading-tight uppercase group-hover:text-[#1C49C2] dark:group-hover:text-[#F97316] transition-colors">
                  {course.title}
                </h3>
              </div>

              {/* Central 3D Educational Object Display matching Section 13 & 21 */}
              <div className="my-8 flex items-center justify-center relative">
                <div className={`w-32 h-32 rounded-2xl ${course.bgTint} flex items-center justify-center p-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                  <Asci3DIcon name={course.iconName} size={88} />
                </div>
              </div>

              {/* Bottom Metadata & Start Learning CTA */}
              <div className="pt-4 border-t-2 border-gray-900/10 dark:border-white/10 space-y-3 font-mono">
                <div className="flex justify-between text-[11px] text-gray-500 font-bold">
                  <span>{course.modules}</span>
                  <span className="text-[#111827] dark:text-gray-300">{course.level}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#111827] dark:text-white group-hover:text-[#1C49C2] dark:group-hover:text-[#F97316] uppercase tracking-wider transition-colors">
                  <span>START LEARNING</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* ==============================================================
            SECTION 14: Interactive Career Learning Paths
        ============================================================== */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#161C26] border border-[#E2E8F0] dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
            <div>
              <span className="text-[11px] font-mono font-bold tracking-widest text-[#F97316] uppercase block mb-1">
                CAREER-ORIENTED PIPELINE
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#111827] dark:text-white tracking-tight uppercase">
                Become An AI Engineer
              </h3>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-bold">
                EST. SALARY: ₹18 - 28 LPA
              </span>
              <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-[#1C49C2] dark:text-blue-400 border border-blue-500/20 font-bold">
                9 MODULES
              </span>
            </div>
          </div>

          {/* Interactive Pipeline Steps matching Section 14 */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { step: "01", name: "Python", state: "done" },
              { step: "02", name: "Mathematics", state: "done" },
              { step: "03", name: "Machine Learning", state: "active" },
              { step: "04", name: "Deep Learning", state: "pending" },
              { step: "05", name: "LLMs", state: "pending" },
              { step: "06", name: "RAG Systems", state: "pending" },
              { step: "07", name: "AI Agents", state: "pending" },
              { step: "08", name: "Deployment", state: "pending" },
              { step: "09", name: "Capstone", state: "pending" },
              { step: "🏆", name: "ASCI Credential", state: "trophy" },
            ].map((node) => (
              <div
                key={node.step + node.name}
                className={`p-3.5 rounded-2xl border-2 font-mono transition-all flex flex-col justify-between h-24 ${
                  node.state === "done"
                    ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-500/40 text-emerald-800 dark:text-emerald-300"
                    : node.state === "active"
                    ? "bg-[#1C49C2]/10 border-[#1C49C2] text-[#1C49C2] dark:text-blue-300"
                    : node.state === "trophy"
                    ? "bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-300 font-bold"
                    : "bg-[#F5F9FF] dark:bg-[#111827] border-gray-900/10 dark:border-white/10 text-gray-500"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>{node.step}</span>
                  {node.state === "done" ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  ) : node.state === "active" ? (
                    <span className="w-2 h-2 rounded-full bg-[#1C49C2] animate-pulse" />
                  ) : node.state === "trophy" ? (
                    <Award className="w-4 h-4 text-amber-500" />
                  ) : null}
                </div>
                <span className="font-bold text-xs leading-snug line-clamp-1">
                  {node.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
