"use client"

import React, { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useReducedMotion } from "framer-motion"
import { Star, BookOpen, Layers, ArrowRight, Cpu, Terminal, Database, Briefcase, Code2 } from "lucide-react"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { AppleGlassIcon, AppleGradientVariant } from "./primitives/apple-glass-icon"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, useGsap3DTilt, gsap } from "@/lib/gsap-motion"

export interface CourseItem {
  id: string
  title: string
  slug: string
  category: "AI" | "Programming" | "Systems" | "Data" | "Career"
  categoryLabel: string
  description: string
  level: "Beginner" | "Intermediate" | "Advanced"
  lessons: number
  projects: number
  duration: string
  rating: number
  reviewsCount: string
  tag: string
  isFree?: boolean
  motif: string
}

function getCourseAppleIcon(category: string): { icon: any; variant: AppleGradientVariant } {
  switch (category) {
    case "AI":
      return { icon: Cpu, variant: "swift-orange" }
    case "Programming":
      return { icon: Terminal, variant: "xcode-blue" }
    case "Systems":
      return { icon: Layers, variant: "testflight-cyan" }
    case "Data":
      return { icon: Database, variant: "metal-purple" }
    case "Career":
      return { icon: Briefcase, variant: "notes-amber" }
    default:
      return { icon: Code2, variant: "xcode-blue" }
  }
}

function CourseCard({ course }: { course: CourseItem }) {
  const cardRef = useGsap3DTilt<HTMLDivElement>(3, 900)
  const { icon: CourseIcon, variant: appleVariant } = getCourseAppleIcon(course.category)

  return (
    <div
      ref={cardRef}
      className="bg-white dark:bg-[#111722] rounded-2xl border border-[#E2E8F0] dark:border-[#232D3F] hover:border-[#0D6EFD]/50 p-6 flex flex-col justify-between shadow-3xs hover:shadow-[0_14px_30px_rgba(240,90,0,0.08)] transition-all duration-200 group"
    >
      <div>
        {/* Top: Apple Glassy Squircle Icon & Category Tag */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E2E8F0] dark:border-[#232D3F]">
          <div className="flex items-center gap-2.5">
            <AppleGlassIcon icon={CourseIcon} variant={appleVariant} size="sm" />
            <span className="font-mono text-[10px] font-bold text-[#0D6EFD] uppercase tracking-wider">
              {course.categoryLabel}
            </span>
          </div>
          <span className="font-mono text-[10px] bg-[#F5F9FF] dark:bg-[#1A2333] px-2 py-0.5 rounded text-[#667085] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#232D3F]">
            {course.level}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 text-xs text-amber-500 mb-2 font-mono">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="font-bold text-[#0F172A] dark:text-white">{course.rating}</span>
          <span className="text-[#8C95A6] dark:text-[#64748B]">({course.reviewsCount})</span>
        </div>

        {/* Title */}
        <h3 className="font-ui font-bold text-base text-[#0F172A] dark:text-white group-hover:text-[#0D6EFD] transition-colors line-clamp-1 mb-2">
          {course.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-[#667085] dark:text-[#94A3B8] font-sans line-clamp-2 leading-relaxed mb-4">
          {course.description}
        </p>

        {/* Dense Technical Specs: Duration & Projects */}
        <div className="grid grid-cols-3 gap-1.5 py-2.5 px-3 rounded-xl bg-[#F5F9FF] dark:bg-[#0D1117] border border-[#E2E8F0] dark:border-[#232D3F] font-mono text-[10px] text-[#667085] dark:text-[#94A3B8] text-center mb-4">
          <div>
            <span className="block text-[#8C95A6]">DURATION</span>
            <strong className="text-[#0F172A] dark:text-white text-[11px]">{course.duration}</strong>
          </div>
          <div className="border-x border-[#E2E8F0] dark:border-[#232D3F]">
            <span className="block text-[#8C95A6]">PROJECTS</span>
            <strong className="text-[#0F172A] dark:text-white text-[11px]">{course.projects} Built</strong>
          </div>
          <div>
            <span className="block text-[#8C95A6]">MODULES</span>
            <strong className="text-[#0F172A] dark:text-white text-[11px]">{course.lessons} Units</strong>
          </div>
        </div>
      </div>

      {/* Card Action Bar */}
      <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between">
        <span className="font-mono text-[11px] text-[#0D6EFD] font-bold">
          {course.isFree ? "Free Access" : "Cohort Curriculum"}
        </span>

        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex items-center gap-1 text-xs font-ui font-bold text-[#0F172A] dark:text-white group-hover:text-[#0D6EFD] transition-colors"
        >
          <span>Explore →</span>
        </Link>
      </div>
    </div>
  )
}

export function FeaturedCoursesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All")
  const containerRef = useRef<HTMLDivElement>(null)

  const courses: CourseItem[] = [
    {
      id: "course-1",
      title: "Generative AI & LLMs",
      slug: "generative-ai-llms",
      category: "AI",
      categoryLabel: "AI / MACHINE LEARNING",
      description: "Fine-tune models, master prompt engineering, build autonomous agent swarms and scalable RAG pipelines.",
      level: "Intermediate",
      lessons: 32,
      projects: 6,
      duration: "8 Weeks",
      rating: 4.9,
      reviewsCount: "2,400+",
      tag: "FLAGSHIP",
      motif: "λ_AI",
    },
    {
      id: "course-2",
      title: "Data Structures & Algorithms",
      slug: "dsa-mastery",
      category: "Programming",
      categoryLabel: "COMPUTER SCIENCE",
      description: "Comprehensive 474-problem roadmap from arrays to dynamic programming with memory-level mental models.",
      level: "Beginner",
      lessons: 64,
      projects: 12,
      duration: "12 Weeks",
      rating: 4.9,
      reviewsCount: "4,800+",
      tag: "POPULAR",
      motif: "O(1)",
    },
    {
      id: "course-3",
      title: "Python Programming for Engineers",
      slug: "python-programming",
      category: "Programming",
      categoryLabel: "CORE SYSTEMS",
      description: "Master modern Python: decorators, generators, concurrency, typing, architecture and automation.",
      level: "Beginner",
      lessons: 28,
      projects: 4,
      duration: "6 Weeks",
      rating: 4.8,
      reviewsCount: "1,900+",
      tag: "FOUNDATION",
      isFree: true,
      motif: "def py()",
    },
    {
      id: "course-4",
      title: "System Design & Distributed Scalability",
      slug: "system-design",
      category: "Systems",
      categoryLabel: "ARCHITECTURE",
      description: "Learn to design large-scale systems: microservices, sharding, consensus, fault-tolerance, and latency tuning.",
      level: "Advanced",
      lessons: 36,
      projects: 5,
      duration: "8 Weeks",
      rating: 4.9,
      reviewsCount: "3,100+",
      tag: "HIGH DEMAND",
      motif: "10M qps",
    },
  ]

  const categories = [
    { id: "All", label: "All Courses" },
    { id: "AI", label: "AI & ML" },
    { id: "Programming", label: "Software Engineering" },
    { id: "Systems", label: "System Design" },
  ]

  const filtered =
    activeCategory === "All"
      ? courses
      : courses.filter((c) => c.category === activeCategory)

  useGsapEffect(() => {
    if (!containerRef.current) return
    const cards = containerRef.current.querySelectorAll(".course-card")
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 30, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [activeCategory])

  return (
    <section
      id="courses"
      ref={containerRef}
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors overflow-hidden"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.25]" coordinateLabel="SYS:CURRIC-01 // COURSE DIRECTORY" showCoordinates />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-[680px]">
            <SectionHeaderTag
              number="10"
              label="COURSE DIRECTORY"
              code="ASCI-CRS-001 // SYSTEM CURRICULUM"
              accent="orange"
            />

            <h2 className="font-ui text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.08]">
              Learn what the industry needs.
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#667085] dark:text-[#94A3B8] font-sans leading-relaxed">
              Curated, information-dense engineering courses taught from first principles. Real systems, code reviews, and tangible deliverables.
            </p>
          </div>

          <Link
            href="/courses"
            className="group inline-flex items-center gap-2 text-sm font-sans font-bold text-[#0F172A] dark:text-white hover:text-[#0D6EFD] dark:hover:text-[#0D6EFD] transition-colors shrink-0"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A] shadow-xs"
                  : "bg-[#F5F9FF] dark:bg-[#111722] text-[#667085] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#232D3F] hover:text-[#0F172A]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 4-Column High Density Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((course) => (
            <div key={course.id} className="course-card">
              <CourseCard course={course} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
