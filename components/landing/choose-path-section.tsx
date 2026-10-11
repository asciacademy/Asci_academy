"use client"

import React, { useState, useRef } from "react"
import Link from "next/link"
import { useReducedMotion } from "framer-motion"
import { 
  ArrowRight, 
  Cpu, 
  Terminal, 
  Layout, 
  Database, 
  Server, 
  Network, 
  ShieldCheck, 
  ExternalLink,
  Code2,
  Workflow,
  Sparkles,
} from "lucide-react"
import { AsciBadge } from "./primitives/asci-primitives"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { AppleGlassIcon, AppleGradientVariant } from "./primitives/apple-glass-icon"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, useGsap3DTilt, gsap } from "@/lib/gsap-motion"

export interface EditorialPath {
  num: string
  category: string
  title: string
  secondaryTitle: string
  description: string
  skills: string[]
  courseCount: string
  duration: string
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  icon: React.ReactNode
  iconComponent: any
  appleVariant: AppleGradientVariant
  motif: string
  href: string
  techDiagram: string
}

export function ChoosePathSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const prefersReduced = useReducedMotion()

  const paths: EditorialPath[] = [
    {
      num: "01",
      category: "AI & MACHINE LEARNING",
      title: "AI Engineer",
      secondaryTitle: "ML Engineer",
      description: "Master LLMs, Vector DBs, Autonomous Agents, PyTorch, and inference pipelines.",
      skills: ["PyTorch", "LangChain", "Vector DB", "MCP", "AI Agents"],
      courseCount: "12 Courses",
      duration: "14 Weeks",
      difficulty: "Advanced",
      icon: <Cpu className="w-5 h-5 text-[#0073E6]" />,
      iconComponent: Cpu,
      appleVariant: "swift-orange",
      motif: "TENSOR",
      href: "/paths/ai-engineer",
      techDiagram: "INFER → EMBED → RAG [Latency: 14ms]",
    },
    {
      num: "02",
      category: "FULL-STACK ENGINEERING",
      title: "Software Engineer",
      secondaryTitle: "Full Stack Developer",
      description: "Build production-grade web platforms with Next.js 16, TypeScript, Tailwind, and Node.js.",
      skills: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind", "REST"],
      courseCount: "14 Courses",
      duration: "12 Weeks",
      difficulty: "Intermediate",
      icon: <Layout className="w-5 h-5 text-[#0073E6]" />,
      iconComponent: Layout,
      appleVariant: "xcode-blue",
      motif: "SSR/RSC",
      href: "/paths/full-stack",
      techDiagram: "CLIENT ⇄ EDGE ⇄ DB [Postgres Pool]",
    },
    {
      num: "03",
      category: "DATA & SYSTEMS",
      title: "ML Engineer",
      secondaryTitle: "Data & Systems Engineer",
      description: "Feature pipelines, data engineering, distributed model training, and analytical warehouses.",
      skills: ["Python", "Pandas", "Scikit-Learn", "Spark", "Pipelines"],
      courseCount: "10 Courses",
      duration: "14 Weeks",
      difficulty: "Intermediate",
      icon: <Database className="w-5 h-5 text-[#0073E6]" />,
      iconComponent: Database,
      appleVariant: "metal-purple",
      motif: "PIPELINE",
      href: "/paths/data-ml",
      techDiagram: "INGEST → SPARK → WAREHOUSE [99.9%]",
    },
    {
      num: "04",
      category: "CLOUD & DEVOPS",
      title: "Backend Engineer",
      secondaryTitle: "Cloud Architect",
      description: "High-throughput microservices, concurrency with Go, Kafka queues, and Redis caching.",
      skills: ["Go", "Distributed DB", "Kafka", "Redis", "Docker"],
      courseCount: "11 Courses",
      duration: "12 Weeks",
      difficulty: "Advanced",
      icon: <Server className="w-5 h-5 text-[#0073E6]" />,
      iconComponent: Server,
      appleVariant: "testflight-cyan",
      motif: "MICROSERVICE",
      href: "/paths/backend-engineer",
      techDiagram: "GRPC ⇄ KAFKA ⇄ REDIS [42k req/s]",
    },
    {
      num: "05",
      category: "CYBERSECURITY",
      title: "Cyber Defense Engineer",
      secondaryTitle: "Security Architect",
      description: "Defensive architectures, threat modeling, reverse engineering, and identity security.",
      skills: ["OAuth 2.1", "Threat Model", "eBPF", "Linux", "Zero-Trust"],
      courseCount: "8 Courses",
      duration: "10 Weeks",
      difficulty: "Advanced",
      icon: <ShieldCheck className="w-5 h-5 text-[#0073E6]" />,
      iconComponent: ShieldCheck,
      appleVariant: "music-rose",
      motif: "DEFENSE",
      href: "/paths/software-engineer",
      techDiagram: "AUTH → PROXY → AUDIT [Encrypted]",
    },
    {
      num: "06",
      category: "WEB3 & DISTRIBUTED SYSTEMS",
      title: "System Designer",
      secondaryTitle: "Distributed Architect",
      description: "Architect scalable distributed systems, master consensus, sharding, and fault tolerance.",
      skills: ["Scalability", "Sharding", "Consensus", "CAP", "Load Balancers"],
      courseCount: "9 Courses",
      duration: "8 Weeks",
      difficulty: "Advanced",
      icon: <Network className="w-5 h-5 text-[#0073E6]" />,
      iconComponent: Network,
      appleVariant: "safari-teal",
      motif: "CONSENSUS",
      href: "/paths/system-design",
      techDiagram: "RAFT → SHARDS ⇄ REPLICA [Quorum: 3/5]",
    },
  ]

  useGsapEffect(() => {
    if (prefersReduced) return

    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [prefersReduced])

  return (
    <section
      id="learning-paths"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B0E14] border-b border-[#E6E6E3] dark:border-[#232D3F] transition-colors overflow-hidden"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.25]" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Transition Identifier & Headline */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-[700px]">
            <SectionHeaderTag
              number="02"
              label="CAREER PATHWAYS"
              code="ASCI-TRK-001 // SYSTEM SPEC"
              accent="orange"
            />

            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#667085] dark:text-[#94A3B8]">
              <span>CURRICULUM BLUEPRINTS</span>
              <span>•</span>
              <span className="font-semibold text-[#171717] dark:text-white">What do you want to become?</span>
            </div>

            <h2 className="font-ui font-extrabold text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#171717] dark:text-white tracking-tight">
              WHAT DO YOU WANT TO BUILD?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#667085] dark:text-[#94A3B8] font-sans leading-relaxed">
              Curated end-to-end paths designed around real hiring rubrics. Master theory, solve DSA, and build production capstone systems.
            </p>
          </div>

          <Link
            href="/paths"
            className="group inline-flex items-center gap-2 text-sm font-sans font-semibold text-[#171717] dark:text-white hover:text-[#F05A00] dark:hover:text-[#F05A00] transition-colors shrink-0"
          >
            <span>Compare all 6 paths</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ============================================================ */}
        {/* SIX EDITORIAL PANELS (With Interactive Expansion)            */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {paths.map((p, idx) => {
            const isHovered = hoveredIdx === idx
            const isOtherHovered = hoveredIdx !== null && hoveredIdx !== idx

            return (
              <div
                key={p.num}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative flex flex-col justify-between p-6 rounded-2xl border transition-all duration-300 ${
                  isHovered
                    ? "bg-white dark:bg-[#141C2B] border-[#F05A00] shadow-[0_16px_36px_rgba(240,90,0,0.12)] scale-[1.02] z-20"
                    : isOtherHovered
                    ? "bg-[#FAFAF8]/70 dark:bg-[#101520]/70 border-[#E6E6E3] dark:border-[#232D3F] opacity-85"
                    : "bg-[#FAFAF8] dark:bg-[#111722] border-[#E6E6E3] dark:border-[#232D3F] hover:border-[#F05A00]/50"
                }`}
              >
                <div>
                  {/* Top: Category Number & Motif Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded transition-colors ${
                        isHovered
                          ? "bg-[#F05A00] text-white"
                          : "bg-white dark:bg-[#1A2333] text-[#667085] dark:text-[#94A3B8] border border-[#E6E6E3] dark:border-[#232D3F]"
                      }`}>
                        {p.num}
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#667085] dark:text-[#94A3B8]">
                        {p.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-xs text-[#667085] dark:text-[#94A3B8]">
                      <span>{p.duration}</span>
                      <span>•</span>
                      <span>{p.courseCount}</span>
                    </div>
                  </div>

                  {/* Apple Glassy Squircle Icon & Role Titles */}
                  <div className="flex items-start gap-3.5 mb-3">
                    <AppleGlassIcon
                      icon={p.iconComponent as any}
                      variant={p.appleVariant}
                      size="md"
                      className="shrink-0"
                    />
                    <div className="space-y-0.5 pt-0.5">
                      <h3 className={`font-ui font-extrabold tracking-tight transition-all duration-200 ${
                        isHovered
                          ? "text-2xl text-[#F05A00]"
                          : "text-xl text-[#171717] dark:text-white group-hover:text-[#F05A00]"
                      }`}>
                        {p.title}
                      </h3>
                      <div className="font-mono text-xs text-[#0073E6] font-medium">
                        {p.secondaryTitle}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#667085] dark:text-[#94A3B8] leading-relaxed line-clamp-2 mb-4">
                    {p.description}
                  </p>

                  {/* Core Technologies Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white dark:bg-[#1A2333] text-[#555555] dark:text-[#CBD5E1] border border-[#E6E6E3] dark:border-[#232D3F]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Technical Architecture Visualization (Revealed on hover) */}
                  <div className={`p-2.5 rounded-xl bg-[#090B0F] border border-[#232D3F] font-mono text-[10px] text-[#38BDF8] transition-all duration-300 ${
                    isHovered ? "opacity-100 max-h-24 mb-3" : "opacity-0 max-h-0 overflow-hidden mb-0"
                  }`}>
                    <div className="flex items-center justify-between text-[9px] text-[#64748B] mb-1">
                      <span># ARCHITECTURE SPEC</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6] animate-pulse" />
                    </div>
                    <div className="truncate">{p.techDiagram}</div>
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="pt-4 border-t border-[#E6E6E3] dark:border-[#232D3F] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#8C95A6] dark:text-[#64748B] font-medium">
                    {p.difficulty}
                  </span>

                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1.5 text-xs font-ui font-bold text-[#171717] dark:text-white group-hover:text-[#F05A00] transition-colors"
                  >
                    <span>Explore Track</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
