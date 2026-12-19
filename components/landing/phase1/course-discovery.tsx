"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Clock,
  Users,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Star,
  PlayCircle,
  Sparkles,
} from "lucide-react"
import {
  P1Container,
  P1Section,
  P1SectionHeader,
  P1Button,
  P1Badge,
  P1Avatar,
} from "./shared"
import { TechLogoStack } from "./tech-logos"
import { ValidBadgeType } from "./design-tokens"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY — PHASE 8: PREMIUM COURSE CARD REFINEMENT
 * ============================================================================
 *
 * Strict 10-Step Course Card Hierarchy:
 *   1. Course thumbnail (16:9 aspect-ratio, object-fit: cover, subtle overlay, 1.03 zoom on hover)
 *   2. Category + optional badge (neutral category bg, accent for Bestseller/New)
 *   3. Technology logo row (TechLogoStack: 20-24px icons, subtle containers, hover tooltips, max 4, +N overflow)
 *   4. Course title (2 lines max, semibold, strong contrast, line-clamp)
 *   5. Short description (2 lines max, clear summary, line-clamp)
 *   6. Instructor ([avatar] Instructor Name + Role/Company)
 *   7. Rating + students (★ 4.8 (2.4k) with Star icon, not emoji, plus student count)
 *   8. Level + duration (Intermediate · 12h · 42 lessons with subtle separators)
 *   9. Price area (₹799 bold, ₹1,999 strike, 20% OFF pill)
 *  10. CTA (View Course / Continue Learning / Coming Soon — becomes more visible on hover)
 *
 * Card Hover Physics:
 *   - Image zoom 1.02–1.04
 *   - Card rises 2–4px (hover:-translate-y-1)
 *   - Border becomes slightly stronger (hover:border-[#3E3E4C])
 *   - CTA becomes more visible (group-hover highlights)
 *   - No card rotation, no aggressive scaling, no neon glow, no background flip
 *
 * Card Grid:
 *   - Desktop: 4 cards per row on large desktop (xl:grid-cols-4), 3 on lg:
 *   - Tablet: 2 cards (sm:grid-cols-2)
 *   - Mobile: 1 column
 *   - All cards align to the exact same height (items-stretch, equal flex heights)
 */

export interface CourseItem {
  id: number | string
  title: string
  description: string
  instructor: string
  instructorRole: string
  category: string
  badge?: ValidBadgeType
  techStack: string[]
  rating: number
  reviews: number
  students: number
  duration: string
  lessonsCount: number
  level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED"
  price: number
  originalPrice: number
  thumbnail: string
  enrollmentState?: "available" | "enrolled" | "comingSoon"
}

const courseFilters = [
  { id: "all", label: "All Courses" },
  { id: "ai", label: "AI & Machine Learning" },
  { id: "web", label: "Web Development" },
  { id: "dsa", label: "Systems & DSA" },
  { id: "devops", label: "DevOps & Cloud" },
  { id: "security", label: "Cybersecurity" },
]

export const COURSES_CATALOG: CourseItem[] = [
  {
    id: 1,
    title: "Production AI Systems & Agentic Workflows",
    description: "Design autonomous agent loops, LangGraph state machines, multi-model evaluation harnesses, and scalable RAG pipelines.",
    instructor: "Dr. Anita Desai",
    instructorRole: "AI Systems Architect",
    category: "AI & ML",
    badge: "BESTSELLER",
    techStack: ["Python", "PyTorch", "NumPy", "Pandas", "Docker"],
    rating: 4.9,
    reviews: 14250,
    students: 48600,
    duration: "42h",
    lessonsCount: 56,
    level: "ADVANCED",
    price: 1999,
    originalPrice: 4999,
    thumbnail: "/images/courses/course_agentic_ai.jpg",
    enrollmentState: "available",
  },
  {
    id: 2,
    title: "Enterprise React 19 & Next.js 15 Full-Stack",
    description: "Architect high-performance web applications with React Server Components, Server Actions, TypeScript, and distributed state.",
    instructor: "Priya Sharma",
    instructorRole: "Staff Software Engineer",
    category: "Web Development",
    badge: "BESTSELLER",
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "SQL"],
    rating: 4.9,
    reviews: 18900,
    students: 62400,
    duration: "36h",
    lessonsCount: 48,
    level: "INTERMEDIATE",
    price: 1799,
    originalPrice: 3999,
    thumbnail: "/images/courses/course_java_systems.jpg",
    enrollmentState: "enrolled", // Demonstrates 'Continue Learning' state
  },
  {
    id: 3,
    title: "Cloud-Native Kubernetes & Distributed DevOps",
    description: "Automate containerized infrastructure, ingress controllers, GitOps deployment pipelines, and service mesh observability.",
    instructor: "Arjun Mehta",
    instructorRole: "Principal DevOps Lead",
    category: "DevOps & Cloud",
    badge: "FEATURED",
    techStack: ["Docker", "Kubernetes", "AWS", "Git"],
    rating: 4.8,
    reviews: 9340,
    students: 31200,
    duration: "38h",
    lessonsCount: 52,
    level: "ADVANCED",
    price: 2499,
    originalPrice: 5999,
    thumbnail: "/images/courses/course_cloud_k8s.jpg",
    enrollmentState: "available",
  },
  {
    id: 4,
    title: "Data Structures & Algorithms Interview Sheet",
    description: "Master foundational and advanced problem-solving patterns from binary trees to graph dynamic programming with 450+ problems.",
    instructor: "Rahul Verma",
    instructorRole: "Senior Algorithmic Engineer",
    category: "Systems & DSA",
    badge: "BESTSELLER",
    techStack: ["C++", "Java", "Python", "SQL"],
    rating: 4.9,
    reviews: 22100,
    students: 85300,
    duration: "64h",
    lessonsCount: 140,
    level: "BEGINNER",
    price: 1499,
    originalPrice: 3499,
    thumbnail: "/images/courses/course_dsa_bootcamp.jpg",
    enrollmentState: "available",
  },
  {
    id: 5,
    title: "High-Throughput Distributed System Design",
    description: "Design fault-tolerant backend infrastructures handling millions of concurrent requests with caching, queues, and sharding.",
    instructor: "Vikram Patel",
    instructorRole: "Principal Systems Architect",
    category: "Systems & DSA",
    badge: "FEATURED",
    techStack: ["Go", "Docker", "SQL", "Kubernetes"],
    rating: 4.9,
    reviews: 8120,
    students: 26800,
    duration: "32h",
    lessonsCount: 44,
    level: "ADVANCED",
    price: 2999,
    originalPrice: 6999,
    thumbnail: "/images/courses/course_system_design.jpg",
    enrollmentState: "available",
  },
  {
    id: 6,
    title: "Backend Engineering with Node.js & SQL",
    description: "Build secure REST and GraphQL APIs, query optimization, connection pooling, and multi-tenant authentication patterns.",
    instructor: "Sneha Gupta",
    instructorRole: "Senior Backend Engineer",
    category: "Web Development",
    techStack: ["Node.js", "TypeScript", "SQL", "Docker"],
    rating: 4.8,
    reviews: 7200,
    students: 21500,
    duration: "30h",
    lessonsCount: 40,
    level: "INTERMEDIATE",
    price: 1699,
    originalPrice: 3799,
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    enrollmentState: "available",
  },
  {
    id: 7,
    title: "Applied Data Science & Machine Learning",
    description: "Build robust data pipelines, feature stores, statistical modeling, hypothesis testing, and production dashboarding.",
    instructor: "Kavita Krishnan",
    instructorRole: "Data Platform Lead",
    category: "AI & ML",
    badge: "NEW",
    techStack: ["Python", "NumPy", "Pandas", "SQL"],
    rating: 4.7,
    reviews: 4100,
    students: 12900,
    duration: "28h",
    lessonsCount: 36,
    level: "BEGINNER",
    price: 1299,
    originalPrice: 2999,
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    enrollmentState: "available",
  },
  {
    id: 8,
    title: "Quantum Computing & Advanced Cryptography",
    description: "Explore post-quantum cryptographic primitives, zero-knowledge proofs, lattice algorithms, and hardware security.",
    instructor: "David Chen",
    instructorRole: "Cryptography Researcher",
    category: "Cybersecurity",
    badge: "NEW",
    techStack: ["Python", "C++", "Git"],
    rating: 4.9,
    reviews: 1850,
    students: 4200,
    duration: "24h",
    lessonsCount: 28,
    level: "ADVANCED",
    price: 3499,
    originalPrice: 7999,
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80",
    enrollmentState: "comingSoon", // Demonstrates 'Coming Soon' state
  },
]

function formatCount(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1).replace(/\.0$/, "")}k`
  }
  return num.toString()
}

// ─── REFINED COURSE CARD (Phase 8 Specification) ─────────────────────────────

export function CourseCard({ course }: { course: CourseItem }) {
  const [imgError, setImgError] = useState(false)

  const discountPercent =
    course.originalPrice > course.price
      ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
      : 0

  const isEnrolled = course.enrollmentState === "enrolled"
  const isComingSoon = course.enrollmentState === "comingSoon"

  return (
    <article
      className={cn(
        "group flex flex-col h-full rounded-2xl bg-[#121217] border border-[#262630] overflow-hidden select-none",
        "transition-all duration-200 hover:-translate-y-1 hover:border-[#3E3E4C] shadow-xs hover:shadow-lg"
      )}
    >
      {/* ──────────────────────────────────────────────────────────────────────
          1. COURSE THUMBNAIL
          - aspect-ratio: 16 / 9
          - fill the width, object-fit: cover, no distortion
          - subtle overlay for readability
          - hover: image zoom 1.02–1.04
      ────────────────────────────────────────────────────────────────────── */}
      <div className="relative w-full aspect-[16/9] bg-[#16161D] overflow-hidden shrink-0">
        {!imgError ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#7C3AED]/15 via-[#16161D] to-[#121217]">
            <Sparkles className="w-8 h-8 text-[#C084FC]/60 mb-1" />
            <span className="text-[11px] font-mono text-[#9CA3AF] uppercase tracking-wider">
              {course.category}
            </span>
          </div>
        )}

        {/* Subtle readability overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121217]/70 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* ──────────────────────────────────────────────────────────────────────
          CARD CONTENT BODY
          Strict equal height vertical rhythm: flex-1 flex flex-col justify-between
      ────────────────────────────────────────────────────────────────────── */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* ──────────────────────────────────────────────────────────────────
              2. CATEGORY + OPTIONAL BADGE
              - [AI & ML] neutral background
              - [Bestseller] accent only for important states
          ────────────────────────────────────────────────────────────────── */}
          <div className="flex items-center justify-between gap-2 h-6">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium tracking-wide uppercase bg-white/[0.05] text-[#9CA3AF] border border-[#262630]">
              {course.category}
            </span>

            {course.badge && (
              <P1Badge
                variant={
                  course.badge === "BESTSELLER"
                    ? "accent"
                    : course.badge === "NEW"
                    ? "secondary"
                    : "neutral"
                }
                size="sm"
              >
                {course.badge}
              </P1Badge>
            )}
          </div>

          {/* ──────────────────────────────────────────────────────────────────
              3. TECHNOLOGY LOGO ROW
              - Compact tech stack row with 20–24px icons in subtle containers
              - Hover tooltips, max 4 visible, +N overflow
          ────────────────────────────────────────────────────────────────── */}
          <div className="mt-3 h-7 flex items-center">
            <TechLogoStack
              technologies={course.techStack}
              maxVisible={4}
              iconSize={20}
            />
          </div>

          {/* ──────────────────────────────────────────────────────────────────
              4. COURSE TITLE
              - 2 lines maximum (line-clamp-2)
              - semibold, strong contrast, readable
              - fixed min-h and height allocation for equal grid alignment
          ────────────────────────────────────────────────────────────────── */}
          <h3 className="mt-3 text-base font-semibold text-white tracking-tight leading-snug line-clamp-2 min-h-[44px] h-[44px] group-hover:text-[#C084FC] transition-colors">
            {course.title}
          </h3>

          {/* ──────────────────────────────────────────────────────────────────
              5. SHORT DESCRIPTION
              - 2 lines maximum (line-clamp-2)
              - clear summary, subtle secondary text
              - fixed height allocation for equal grid alignment
          ────────────────────────────────────────────────────────────────── */}
          <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed line-clamp-2 min-h-[36px] h-[36px]">
            {course.description}
          </p>

          {/* ──────────────────────────────────────────────────────────────────
              6. INSTRUCTOR
              - [avatar] Instructor Name
              - Role · Company (clean, truthful role)
          ────────────────────────────────────────────────────────────────── */}
          <div className="mt-4 pt-3 border-t border-[#262630]/60 flex items-center gap-2.5 min-w-0 h-10">
            <P1Avatar alt={course.instructor} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-white truncate">
                {course.instructor}
              </div>
              <div className="text-[11px] text-[#6B7280] truncate">
                {course.instructorRole}
              </div>
            </div>
          </div>

          {/* ──────────────────────────────────────────────────────────────────
              7. RATING + STUDENTS
              - ★ 4.8 (2.4k) with Star icon, not emoji
              - student count indicator
          ────────────────────────────────────────────────────────────────── */}
          <div className="mt-3 flex items-center justify-between text-xs h-5">
            <div className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B] shrink-0" />
              <span className="font-semibold text-white tabular-nums">
                {course.rating.toFixed(1)}
              </span>
              <span className="text-[#6B7280]">
                ({formatCount(course.reviews)})
              </span>
            </div>

            <div className="flex items-center gap-1 text-[11px] text-[#9CA3AF] font-mono">
              <Users className="w-3 h-3 text-[#6B7280]" />
              <span>{formatCount(course.students)} students</span>
            </div>
          </div>

          {/* ──────────────────────────────────────────────────────────────────
              8. LEVEL + DURATION
              - Compact row: Intermediate · 12h · 42 lessons
              - Subtle dot separators
          ────────────────────────────────────────────────────────────────── */}
          <div className="mt-2.5 pt-2 border-t border-[#262630]/40 flex items-center text-[11px] font-medium text-[#9CA3AF] gap-1.5 h-6">
            <span>{course.level}</span>
            <span className="text-[#4B5563]">·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#6B7280]" />
              {course.duration}
            </span>
            <span className="text-[#4B5563]">·</span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-[#6B7280]" />
              {course.lessonsCount} lessons
            </span>
          </div>
        </div>

        {/* ────────────────────────────────────────────────────────────────────
            9. PRICE AREA & 10. CTA (Pinned Bottom Footer)
            - Strong price hierarchy: ₹799 bold, ₹1,999 strike, 20% OFF pill
            - CTA: View Course / Continue Learning / Coming Soon
            - CTA becomes more visible on card hover
        ──────────────────────────────────────────────────────────────────── */}
        <div className="mt-4 pt-3.5 border-t border-[#262630] flex items-center justify-between gap-3">
          {/* 9. Price Area */}
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-bold text-white font-mono leading-none">
                ₹{course.price.toLocaleString()}
              </span>
              {course.originalPrice > course.price && (
                <span className="text-xs text-[#6B7280] line-through font-mono">
                  ₹{course.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            {discountPercent > 0 && (
              <span className="text-[10px] font-semibold text-[#0D6EFD] font-mono tracking-tight mt-0.5">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {/* 10. CTA Button */}
          {isComingSoon ? (
            <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.03] text-[#6B7280] border border-[#262630] cursor-not-allowed select-none">
              <span>Coming Soon</span>
            </span>
          ) : (
            <Link
              href={`/courses/${course.id}`}
              className={cn(
                "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 select-none",
                isEnrolled
                  ? "bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30 group-hover:bg-[#10B981] group-hover:text-white group-hover:border-[#10B981]"
                  : "bg-white/[0.05] text-[#D1D5DB] border border-[#2E2E38] group-hover:bg-[#7C3AED] group-hover:text-white group-hover:border-[#7C3AED] group-hover:shadow-sm"
              )}
            >
              <span>{isEnrolled ? "Continue Learning" : "View Course"}</span>
              {isEnrolled ? (
                <PlayCircle className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              )}
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

// ─── COURSE DISCOVERY SECTION ────────────────────────────────────────────────

export function P1CourseDiscovery() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredCourses =
    activeFilter === "all"
      ? COURSES_CATALOG
      : COURSES_CATALOG.filter((c) => {
          if (activeFilter === "ai") return c.category === "AI & ML"
          if (activeFilter === "web") return c.category === "Web Development"
          if (activeFilter === "dsa") return c.category === "Systems & DSA"
          if (activeFilter === "devops") return c.category === "DevOps & Cloud"
          if (activeFilter === "security") return c.category === "Cybersecurity"
          return true
        })

  return (
    <P1Section padding="md" className="bg-[#08080A] border-b border-[#262630]/60">
      <P1Container>
        <P1SectionHeader
          badge="Curriculum Catalog"
          title="Trending Engineering Courses"
          description="Skills students and developers are learning right now. Structured, project-first, and aligned with industry job requirements."
          action={{ label: "View All 200+ Courses", href: "/courses" }}
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {courseFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 border select-none cursor-pointer",
                activeFilter === filter.id
                  ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                  : "bg-[#121217] text-[#9CA3AF] border-[#262630] hover:border-[#3E3E4C] hover:text-white"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Course Card Grid:
            - Desktop: 4 cards per row (xl:grid-cols-4), 3 cards on lg:
            - Tablet: 2 cards (sm:grid-cols-2)
            - Mobile: 1 column
            - Exact equal height aligned (items-stretch)
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Bottom Action */}
        <div className="mt-12 text-center">
          <P1Button variant="secondary" size="md" href="/courses">
            <span>Explore All 200+ Interactive Modules</span>
            <ArrowRight className="w-4 h-4" />
          </P1Button>
        </div>
      </P1Container>
    </P1Section>
  )
}
