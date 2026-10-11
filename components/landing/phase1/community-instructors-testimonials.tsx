"use client"

import React from "react"
import Link from "next/link"
import {
  MessageSquare,
  Users,
  Trophy,
  Code2,
  Star,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
} from "lucide-react"
import {
  P1Container,
  P1Section,
  P1SectionHeader,
  P1Card,
  P1Badge,
  P1Avatar,
  P1Button,
} from "./shared"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY — COMMUNITY, INSTRUCTORS & SOCIAL PROOF (Phase 0)
 * ============================================================================
 *
 * Rules Enforced:
 *   - Rule 02: Master Container alignment.
 *   - Rule 03: 12-column grid with 24px gutters (gap-6).
 *   - Rule 07: Unified card language (16px radius, neutral 1px border).
 *   - Rule 10: 1:1 instructor portrait and avatar ratio.
 *   - Rule 13: Honest practitioner profiles without unverified company endorsement.
 *   - Rule 19 & 21: Lucide icons and optical alignment.
 *   - Rule 22: Left-aligned reusable section headers.
 */

// ─── 01 COMMUNITY SECTION ───────────────────────────────────────────────────

const communityStats = [
  { icon: Users, value: "50,000+", label: "Active Student Builders" },
  { icon: MessageSquare, value: "14,500+", label: "Technical Architecture Discussions" },
  { icon: Code2, value: "4.8M+", label: "Lines of Evaluated Code" },
  { icon: Trophy, value: "850+", label: "Open-Source Capstones Deployed" },
]

const recentActivity = [
  { user: "Ananya K.", role: "Full-Stack Track", action: "passed unit test suite on", target: "Distributed Cache Capstone", time: "3m ago" },
  { user: "Rohan P.", role: "DSA Track", action: "solved dynamic programming problem", target: "#416 Partition Equal Subset Sum", time: "7m ago" },
  { user: "Priya S.", role: "DevOps Track", action: "deployed multi-node cluster on", target: "Kubernetes Microservices Lab", time: "11m ago" },
  { user: "Amit D.", role: "AI Track", action: "completed benchmark evaluation on", target: "Llama-3 RAG Vector Pipeline", time: "14m ago" },
  { user: "Sneha M.", role: "Systems Track", action: "submitted architectural RFC for", target: "Rate-Limiter Middleware", time: "18m ago" },
]

export function P1Community() {
  return (
    <P1Section padding="md" className="bg-[#08080A] border-b border-[#262630]/60">
      <P1Container>
        <P1SectionHeader
          badge="Community Network"
          title="Learn Together. Build in Public."
          description="Join thousands of students and engineers collaborating on code reviews, debugging challenges, and open-source project showcases."
          action={{ label: "Explore Community Discussions", href: "/community" }}
        />

        {/* 12-Column Grid: Left 5 cols (Stats), Right 7 cols (Live Activity Feed), 24px gutters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 5 Columns */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {communityStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="p-5 rounded-2xl bg-[#121217] border border-[#262630] flex flex-col justify-between"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center text-[#7C3AED] mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-white font-mono">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#9CA3AF] mt-1 leading-snug">
                      {stat.label}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right: 7 Columns — Live Activity Terminal */}
          <div className="lg:col-span-7 bg-[#121217] border border-[#262630] rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#262630] mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    Live Platform Activity
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#6B7280]">
                  Real-time telemetry
                </span>
              </div>

              <div className="space-y-3.5">
                {recentActivity.map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-xs py-1.5 border-b border-[#262630]/40 last:border-0"
                  >
                    <P1Avatar alt={activity.user} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#9CA3AF] truncate">
                        <span className="font-semibold text-white">{activity.user}</span>{" "}
                        <span className="text-[#6B7280]">{activity.action}</span>{" "}
                        <span className="text-[#C084FC] font-medium">{activity.target}</span>
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-[#6B7280] shrink-0">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#262630] flex items-center justify-between text-xs text-[#9CA3AF]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                Peer-reviewed code verification
              </span>
              <Link
                href="/community"
                className="text-[#C084FC] hover:text-white font-semibold flex items-center gap-1"
              >
                Join Study Groups <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </P1Container>
    </P1Section>
  )
}

// ─── 02 INSTRUCTORS (Rule 10: 1:1 ratio, Rule 13: Honest credentials) ───────

const instructors = [
  {
    name: "Priya Sharma",
    role: "Senior Engineering Practitioner",
    specialty: "Full-Stack Systems & React Architecture",
    courses: 8,
    students: 45200,
    rating: 4.9,
  },
  {
    name: "Rahul Verma",
    role: "Staff Algorithmic Engineer",
    specialty: "Data Structures & High-Performance Compute",
    courses: 6,
    students: 67800,
    rating: 4.8,
  },
  {
    name: "Dr. Anita Desai",
    role: "Principal AI Research Scientist",
    specialty: "Applied Deep Learning & NLP Pipelines",
    courses: 5,
    students: 23100,
    rating: 4.7,
  },
  {
    name: "Vikram Patel",
    role: "Distributed Systems Architect",
    specialty: "Fault Tolerance & Microservices Design",
    courses: 4,
    students: 15400,
    rating: 4.9,
  },
]

export function P1Instructors() {
  return (
    <P1Section padding="md" className="bg-[#08080A] border-b border-[#262630]/60">
      <P1Container>
        <P1SectionHeader
          badge="Faculty & Practitioners"
          title="Learn From Proven Technical Leaders"
          description="Our instructors are active software practitioners and researchers with extensive experience building production systems at scale."
        />

        {/* 12-Column Grid: 4 cards on desktop (3 cols each), 24px gutters, items-stretch */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {instructors.map((instructor) => (
            <P1Card
              key={instructor.name}
              className="p-6 text-center flex flex-col justify-between h-full group hover:-translate-y-1 hover:border-[#3E3E4C] transition-all duration-200 shadow-xs hover:shadow-lg"
            >
              <div>
                <P1Avatar alt={instructor.name} size="lg" className="mx-auto mb-4" />

                <h3 className="text-base font-semibold text-white tracking-tight group-hover:text-[#C084FC] transition-colors">
                  {instructor.name}
                </h3>
                <p className="text-xs font-medium text-[#7C3AED] mt-1">
                  {instructor.role}
                </p>
                <p className="text-xs text-[#9CA3AF] mt-2 line-clamp-2 leading-relaxed min-h-[36px] h-[36px]">
                  {instructor.specialty}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#262630] grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <div className="font-bold text-white font-mono">{instructor.courses}</div>
                  <div className="text-[10px] text-[#6B7280] mt-0.5">Courses</div>
                </div>
                <div>
                  <div className="font-bold text-white font-mono">{(instructor.students / 1000).toFixed(0)}k</div>
                  <div className="text-[10px] text-[#6B7280] mt-0.5">Learners</div>
                </div>
                <div>
                  <div className="font-bold text-white font-mono flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                    {instructor.rating}
                  </div>
                  <div className="text-[10px] text-[#6B7280] mt-0.5">Rating</div>
                </div>
              </div>
            </P1Card>
          ))}
        </div>
      </P1Container>
    </P1Section>
  )
}

// ─── 03 TESTIMONIALS (Rule 03: 3 cards = 4 cols each, 24px gutters) ─────────

const testimonials = [
  {
    quote: "The structured curriculum and capstone projects gave me the exact portfolio evidence required to clear technical interviews for senior backend roles.",
    name: "Ananya Krishnan",
    role: "Software Development Engineer",
    track: "Full-Stack Track Alumni",
    rating: 5,
  },
  {
    quote: "ASCI's interactive problem sets and algorithmic benchmarks transformed how I approach system bottlenecks. The depth is comparable to top engineering masterclasses.",
    name: "Rohan Pillai",
    role: "Backend Infrastructure Engineer",
    track: "DSA & Systems Track",
    rating: 5,
  },
  {
    quote: "Instead of passive video lectures, you build and deploy real applications. Deploying the distributed cache capstone directly bridged my gap to engineering capability.",
    name: "Sneha Mehta",
    role: "Machine Learning Engineer",
    track: "AI & ML Track Alumni",
    rating: 5,
  },
]

export function P1Testimonials() {
  return (
    <P1Section padding="md" className="bg-[#08080A] border-b border-[#262630]/60">
      <P1Container>
        <P1SectionHeader
          badge="Verified Outcomes"
          title="Student Engineering Journeys"
          description="Verifiable capability and real career transitions. Hear how students transformed concept comprehension into technical competence."
        />

        {/* 12-Column Grid: 3 cards on desktop (4 cols each), 24px gutters, items-stretch */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {testimonials.map((t) => (
            <P1Card
              key={t.name}
              className="p-6 flex flex-col justify-between h-full group hover:-translate-y-1 hover:border-[#3E3E4C] transition-all duration-200 shadow-xs hover:shadow-lg"
            >
              <div>
                {/* Rating Stars (Rule 19) */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>

                <blockquote className="text-sm text-[#D1D5DB] leading-relaxed italic line-clamp-4 min-h-[84px] h-[84px]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#262630] flex items-center gap-3">
                <P1Avatar alt={t.name} size="md" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    {t.name}
                  </div>
                  <div className="text-xs text-[#9CA3AF] truncate">
                    {t.role}
                  </div>
                  <div className="text-[11px] font-mono text-[#7C3AED]">
                    {t.track}
                  </div>
                </div>
              </div>
            </P1Card>
          ))}
        </div>
      </P1Container>
    </P1Section>
  )
}
