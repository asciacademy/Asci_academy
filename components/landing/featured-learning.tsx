"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Clock,
  Layers,
  Sparkles,
  CheckCircle2,
  Star,
  ChevronRight,
  Code2,
} from "lucide-react"

interface SecondaryCourseItem {
  id: string
  title: string
  skills: string[]
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  lessons: number
  rating: string | null // Verified rating or placeholder
  students: string | null // Verified students or placeholder
  href: string
}

const SECONDARY_COURSES: SecondaryCourseItem[] = [
  {
    id: "python-dev",
    title: "Python for Developers",
    skills: ["Python 3.12", "AsyncIO", "Type Hinting", "Packaging"],
    difficulty: "Beginner",
    duration: "6 weeks",
    lessons: 24,
    rating: "4.9",
    students: "Verified Syllabus",
    href: "/courses/python",
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    skills: ["Striver 474", "Two Pointers", "Trees & Graphs", "Dynamic Programming"],
    difficulty: "Intermediate",
    duration: "12 weeks",
    lessons: 474,
    rating: "4.95",
    students: "Verified Arena",
    href: "/dsa",
  },
  {
    id: "ml-foundations",
    title: "Machine Learning Foundations",
    skills: ["NumPy", "Scikit-Learn", "Regression", "Gradient Descent"],
    difficulty: "Beginner",
    duration: "8 weeks",
    lessons: 28,
    rating: "4.85",
    students: "Verified Syllabus",
    href: "/courses/machine-learning",
  },
  {
    id: "gen-ai",
    title: "Generative AI",
    skills: ["LLMs", "Vector RAG", "Prompt Invariants", "LangChain"],
    difficulty: "Intermediate",
    duration: "10 weeks",
    lessons: 32,
    rating: "4.9",
    students: "Verified Syllabus",
    href: "/courses/generative-ai",
  },
  {
    id: "backend-eng",
    title: "Backend Engineering",
    skills: ["Go", "Microservices", "Postgres", "Zero-Copy Sockets"],
    difficulty: "Intermediate",
    duration: "14 weeks",
    lessons: 38,
    rating: "4.92",
    students: "Verified Syllabus",
    href: "/courses/backend",
  },
  {
    id: "system-design",
    title: "System Design Fundamentals",
    skills: ["Distributed Storage", "Caching", "Load Balancing", "Raft Consensus"],
    difficulty: "Advanced",
    duration: "10 weeks",
    lessons: 30,
    rating: "4.96",
    students: "Verified Syllabus",
    href: "/courses/system-design",
  },
]

export function LandingFeaturedLearning() {
  return (
    <section id="featured-learning" className="py-20 sm:py-24 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        
        {/* ==================================================
            1. SECTION HEADER (Exact Specification)
            ================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] text-[#1C49C2] text-xs font-mono font-bold uppercase tracking-wider">
              LEARN
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              Build skills that move you forward.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
              Structured courses designed to take you from fundamentals to real-world software engineering.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F2F3FF] text-[#0F172A] border border-[#E2E8F0] text-xs font-mono font-bold transition-all shadow-2xs hover:shadow-xs focus:outline-hidden focus:ring-2 focus:ring-[#0073E6]"
            >
              <span>Explore All 47 Syllabi</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0073E6]" />
            </Link>
          </div>
        </div>

        {/* ==================================================
            2. VISUALLY DOMINANT FEATURED COURSE CARD
            (Tells the eye where to go first)
            ================================================== */}
        <div className="relative rounded-2xl bg-[#FAF8FF] border-2 border-[#1C49C2] p-6 sm:p-8 lg:p-10 shadow-xs overflow-hidden transition-all duration-200 hover:shadow-md">
          {/* Subtle Dynamic Momentum Glow Watermark */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#0073E6]/6 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 7 Columns: Core Featured Course Narrative */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Badge & Metadata Strip */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#1C49C2] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-2xs">
                  FEATURED COURSE
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#DEEDFC] text-[#1C49C2] text-xs font-mono font-bold">
                  Beginner
                </span>
                <span className="text-xs font-mono text-[#64748B] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0073E6]" />
                  <span>14 weeks</span>
                </span>
                <span className="text-xs font-mono text-[#64748B] flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-[#0073E6]" />
                  <span>42 lessons</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#0073E6]/15 text-[#0073E6] text-xs font-mono font-bold">
                  Projects included
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  AI Engineering Foundations
                </h3>
                <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl font-normal">
                  Build a strong foundation in Python, machine learning, LLMs and modern AI engineering.
                </p>
              </div>

              {/* Skills Priority Strip */}
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider block">
                  Core Skills You Will Master:
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Machine Learning", "LLMs", "AI Agents"].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#DEEDFC] text-xs font-mono font-bold text-[#1C49C2] shadow-2xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Primary CTA */}
              <div className="pt-2">
                <Link
                  href="/courses?featured=ai-foundations"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#1C49C2] hover:bg-[#0073E6] text-white text-sm font-bold transition-all shadow-[0_2px_12px_rgba(28,73,194,0.22)] hover:shadow-[0_4px_18px_rgba(0,115,230,0.32)] active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-[#0073E6] cursor-pointer"
                >
                  <span>Start Learning</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right 5 Columns: Visual Interactive Overview */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-4 shadow-2xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#0073E6]" />
                  <span className="text-xs font-mono font-bold text-[#0F172A] uppercase">
                    Curriculum Milestones
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#DEEDFC] text-[#1C49C2]">
                  42 Interactive Labs
                </span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                {[
                  { mod: "Module 01", name: "Python 3.12 Architecture & Vectors", tag: "Completed" },
                  { mod: "Module 02", name: "Supervised & Unsupervised Machine Learning", tag: "In Progress" },
                  { mod: "Module 03", name: "Deep Neural Networks & PyTorch Tensors", tag: "Labs Ready" },
                  { mod: "Module 04", name: "LLM Context Windows & Vector RAG", tag: "Verified" },
                  { mod: "Module 05", name: "Autonomous Agent Tool Calling (MCP)", tag: "Capstone" },
                ].map((m, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E2E8F0]/80 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6]" />
                      <span className="font-sans font-bold text-[#0F172A]">{m.name}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#64748B] shrink-0 ml-2">
                      {m.mod}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#64748B] border-t border-[#E2E8F0]">
                <span className="flex items-center gap-1 text-[#0073E6] font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>100% Compiler Backed</span>
                </span>
                <span>Zero Setup WebAssembly</span>
              </div>
            </div>

          </div>
        </div>

        {/* ==================================================
            3. SECONDARY COURSE GRID (6 Balanced Cards)
            Strict Information Priority:
            Course title -> Skills -> Difficulty + duration -> Progress / rating -> Action
            ================================================== */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider">
              Essential Foundations &amp; Specializations
            </span>
            <span className="text-xs font-mono text-[#0073E6] font-semibold">
              6 Curated Syllabi
            </span>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
            {SECONDARY_COURSES.map((course) => (
              <div
                key={course.id}
                className="w-[84vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-start rounded-2xl p-6 bg-[#FAF8FF] border border-[#E2E8F0] shadow-2xs hover:shadow-xs hover:border-[#0073E6]/40 hover:bg-white transition-all duration-200 flex flex-col justify-between space-y-5 group"
              >
                {/* 1. COURSE TITLE */}
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#1C49C2] transition-colors tracking-tight leading-snug">
                    {course.title}
                  </h3>

                  {/* 2. SKILLS */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {course.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[11px] font-mono text-[#475569]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* 3. DIFFICULTY + DURATION */}
                  <div className="flex items-center gap-2.5 text-xs font-mono text-[#64748B] pt-1">
                    <span className="px-2 py-0.5 rounded-full bg-[#DEEDFC] text-[#1C49C2] font-bold text-[10px]">
                      {course.difficulty}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#0073E6]" />
                      <span>{course.duration}</span>
                    </span>
                    <span>•</span>
                    <span>{course.lessons} lessons</span>
                  </div>

                  {/* 4. PROGRESS / RATING */}
                  <div className="pt-2 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-1 text-[#F59E0B] font-bold">
                      <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      <span>{course.rating}</span>
                    </div>
                    <span className="text-[11px] text-[#64748B]">
                      {course.students}
                    </span>
                  </div>
                </div>

                {/* 5. ACTION */}
                <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#0073E6] font-semibold">
                    100% Free Access
                  </span>

                  <Link
                    href={course.href}
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#1C49C2] group-hover:text-[#0073E6] transition-colors"
                  >
                    <span>Start Learning</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
