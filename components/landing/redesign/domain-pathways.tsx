"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Brain,
  Terminal,
  Code2,
  Server,
  ArrowRight,
} from "lucide-react"
import { LandingContainer } from "./shared"
import { cn } from "@/lib/utils"

export interface DomainPathwayItem {
  id: string
  title: string
  subtitle: string
  href: string
  image: string
  tag: string
  description?: string
}

export const DOMAIN_PATHWAYS: DomainPathwayItem[] = [
  {
    id: "ai-agents",
    title: "AI & Agents",
    subtitle: "LangGraph & RAG",
    href: "/courses?category=ai-ml",
    image: "/images/pathways/ai_agents_3d.jpg",
    tag: "Autonomous Systems",
    description: "Production RAG, multi-agent frameworks, and autonomous LLM orchestration.",
  },
  {
    id: "dsa-arena",
    title: "DSA Arena",
    subtitle: "RAM Inspector",
    href: "/dsa",
    image: "/images/pathways/dsa_arena_3d.jpg",
    tag: "Algorithms",
    description: "Visual memory execution, pointer mechanics, and algorithmic proofs.",
  },
  {
    id: "learn-2026",
    title: "Learn 2026",
    subtitle: "React 19 & Next 16",
    href: "/courses",
    image: "/images/pathways/learn_2026_3d.jpg",
    tag: "Modern Stack",
    description: "Next.js App Router, React 19 Server Components, and distributed backends.",
  },
  {
    id: "hackathons",
    title: "Hackathons",
    subtitle: "₹25L Grants",
    href: "/competitions",
    image: "/images/pathways/hackathons_3d.jpg",
    tag: "Competitions",
    description: "48-hour sprints, architectural hackathons, and product grant pools.",
  },
  {
    id: "capstones",
    title: "Capstones",
    subtitle: "Autonomous",
    href: "/build",
    image: "/images/pathways/capstones_3d.jpg",
    tag: "Engineering",
    description: "Full-scale production software systems with verified Git commits.",
  },
  {
    id: "potd",
    title: "POTD",
    subtitle: "+150 XP Daily",
    href: "/dsa",
    image: "/images/pathways/potd_fire_3d.jpg",
    tag: "Daily Practice",
    description: "Solve daily algorithmic problems and maintain your engineering streak.",
  },
  {
    id: "mentorship",
    title: "Mentorship",
    subtitle: "Mock Tech Calls",
    href: "/career",
    image: "/images/pathways/mentorship_3d.jpg",
    tag: "Career Guidance",
    description: "1-on-1 technical mentorship, resume audits, and realistic system design calls.",
  },
  {
    id: "certificates",
    title: "Certificates",
    subtitle: "Verifiable SHA-256",
    href: "/certificates",
    image: "/images/pathways/certificates_3d.jpg",
    tag: "Credentials",
    description: "Cryptographically verified proof of engineering competence on the public registry.",
  },
]

export interface PathwayCategory {
  id: string
  title: string
  subtitle: string
  href: string
  image: string
  tag: string
  description: string
  filterCategories: string[]
  icon: React.ComponentType<{ className?: string }>
}

interface ExploreByDomainPathwaysProps {
  courses?: any[]
}

export function ExploreByDomainPathways({ courses = [] }: ExploreByDomainPathwaysProps) {
  return (
    <section className="w-full py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              8 High-Demand Pathways
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Structured learning pathways curated for modern engineering roles.
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0073E6] hover:text-[#1C49C2] dark:text-[#38BDF8] dark:hover:text-blue-300 transition-colors shrink-0 group"
          >
            <span>Browse All Courses</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 8-Card Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DOMAIN_PATHWAYS.map((pathway) => (
            <Link
              key={pathway.id}
              href={pathway.href}
              className="group flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 hover:border-[#0073E6]/50 dark:hover:border-[#0073E6]/60 transition-all duration-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5"
            >
              <div>
                {/* Image Container */}
                <div className="relative w-full h-36 rounded-xl overflow-hidden bg-slate-100 dark:bg-white/5 mb-4 border border-slate-200/60 dark:border-white/5">
                  <Image
                    src={pathway.image}
                    alt={pathway.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-slate-900/80 text-white backdrop-blur-xs border border-white/10">
                      {pathway.tag}
                    </span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {pathway.title}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-2.5">
                  {pathway.subtitle}
                </p>

                {pathway.description && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed font-normal">
                    {pathway.description}
                  </p>
                )}
              </div>

              {/* Footer */}
              <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500 dark:text-slate-400 font-medium">
                  {pathway.subtitle}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#0073E6] dark:text-[#38BDF8] group-hover:translate-x-0.5 transition-transform">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </LandingContainer>
    </section>
  )
}
