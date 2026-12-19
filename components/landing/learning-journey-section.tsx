"use client"

import React, { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useReducedMotion } from "framer-motion"
import { BookOpen, Terminal, FolderGit2, ShieldCheck, Briefcase, ArrowRight, ArrowUpRight, Sparkles, Activity } from "lucide-react"
import { AsciBadge } from "./primitives/asci-primitives"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, useGsap3DTilt, gsap } from "@/lib/gsap-motion"
import { AppleGlassIcon, AppleGradientVariant } from "./primitives/apple-glass-icon"

/**
 * ============================================================================
 * ASCI LEARNING JOURNEY — SIGNATURE TECHNICAL TRAJECTORY
 * ============================================================================
 * Headline: "From Curious to Career Ready."
 * Signature sequence:
 * LEARN → PRACTICE → BUILD → PROVE → GET HIRED
 * Large horizontal technical trajectory with SVG path, moving orange signal,
 * sapphire system indicators, technical micro-annotations, and progressive scroll activation.
 */

export function LearningJourneySection() {
  const [activeStage, setActiveStage] = useState<number>(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const nodeButtonsRef = useRef<HTMLDivElement>(null)
  const detailCardRef = useRef<HTMLDivElement>(null)
  const capsuleRef = useGsap3DTilt<HTMLDivElement>(4, 1000)
  const prefersReduced = useReducedMotion()

  const stages: {
    step: string
    name: string
    title: string
    subtitle: string
    description: string
    deliverable: string
    iconComponent: any
    appleVariant: AppleGradientVariant
    icon: React.ReactNode
    color: string
    tag: string
    token: string
    annotation: string
  }[] = [
    {
      step: "01",
      name: "LEARN",
      title: "Structured Courses",
      subtitle: "First-principles engineering fundamentals",
      description: "Master computer science theory, systems architecture, algorithms, and AI through rigorous, high-signal modules written by senior tech practitioners.",
      deliverable: "47+ Comprehensive Courses",
      iconComponent: BookOpen,
      appleVariant: "swift-orange",
      icon: <BookOpen className="w-5 h-5 text-[#0D6EFD]" />,
      color: "#0D6EFD",
      tag: "THEORY & FOUNDATIONS",
      token: "{ }",
      annotation: "PHASE 01: INGESTION",
    },
    {
      step: "02",
      name: "PRACTICE",
      title: "DSA + Simulators",
      subtitle: "Interactive algorithmic sandboxes",
      description: "Step through data structures visually in memory. Solve 474 problems from arrays to dynamic programming with instant compiler test feedback.",
      deliverable: "474 Curated Challenges",
      iconComponent: Terminal,
      appleVariant: "xcode-blue",
      icon: <Terminal className="w-5 h-5 text-[#0D6EFD]" />,
      color: "#0D6EFD",
      tag: "PROBLEM SOLVING",
      token: "●—●",
      annotation: "PHASE 02: RUNTIME SYNTHESIS",
    },
    {
      step: "03",
      name: "BUILD",
      title: "Real-World Projects",
      subtitle: "Production-grade distributed systems",
      description: "Stop building counter apps. Build distributed task queues, AI agent orchestrators, search engines, and real-time multiplayer protocols.",
      deliverable: "Production Deployments",
      iconComponent: FolderGit2,
      appleVariant: "safari-teal",
      icon: <FolderGit2 className="w-5 h-5 text-[#0D6EFD]" />,
      color: "#0D6EFD",
      tag: "PORTFOLIO CODE",
      token: "</>",
      annotation: "PHASE 03: DISTRIBUTED REPOS",
    },
    {
      step: "04",
      name: "PROVE",
      title: "Certificates + Portfolio",
      subtitle: "Verifiable proof-of-work",
      description: "Earn tamper-proof cryptographic credentials and build an automated GitHub showcase that hiring managers and tech leads can independently verify.",
      deliverable: "Cryptographic Credentials",
      iconComponent: ShieldCheck,
      appleVariant: "metal-purple",
      icon: <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      color: "#8B5CF6",
      tag: "PROOF OF WORK",
      token: "✓",
      annotation: "PHASE 04: CRYPTO PROOF",
    },
    {
      step: "05",
      name: "GET HIRED",
      title: "Jobs + Internships",
      subtitle: "Direct employer placement pipeline",
      description: "Pass technical ATS screening with our resume intelligence engine. Connect directly with hiring partners looking for verified project ability.",
      deliverable: "Career Placement",
      iconComponent: Briefcase,
      appleVariant: "testflight-cyan",
      icon: <Briefcase className="w-5 h-5 text-[#0F172A] dark:text-white" />,
      color: "#0F172A",
      tag: "PLACEMENT",
      token: "↗",
      annotation: "PHASE 05: PLACEMENT OUTCOMES",
    },
  ]

  // GSAP ScrollTrigger path scrub and node buttons stagger
  useGsapEffect(() => {
    if (prefersReduced || !sectionRef.current) return

    // Scrub the connector SVG path on scroll
    if (pathRef.current) {
      const path = pathRef.current
      const length = path.getTotalLength()

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      })

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "center center",
          scrub: 1.2,
        },
      })
    }

    // Stagger the 5 stage nodes
    if (nodeButtonsRef.current) {
      gsap.fromTo(
        nodeButtonsRef.current.children,
        { y: 25, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: nodeButtonsRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [prefersReduced])

  // GSAP crossfade on active stage change
  useEffect(() => {
    if (!detailCardRef.current || prefersReduced) return
    gsap.fromTo(
      detailCardRef.current,
      { opacity: 0.5, y: 10, scale: 0.99 },
      { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" }
    )
  }, [activeStage, prefersReduced])

  const cur = stages[activeStage]

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 sm:py-20 lg:py-24 bg-[#F5F9FF] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors overflow-hidden"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.3]" coordinateLabel="SYS:JOURNEY-01 // TRAJECTORY ENGINE" showCoordinates />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-[680px]">
            <SectionHeaderTag
              number="03"
              label="METHODOLOGY"
              code="ASCI-JOURNEY-001 // SIGNATURE TRAJECTORY"
              accent="orange"
            />

            <h2 className="font-ui font-extrabold text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#0F172A] dark:text-white tracking-tight">
              <span>From Curious </span>
              <span className="text-[#0D6EFD]">to Career Ready.</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#667085] dark:text-[#94A3B8] font-sans leading-relaxed">
              Real engineering expertise is never built by passive video watching. ASCI connects five continuous developmental stages into a proven trajectory.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-full bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] shadow-3xs text-[#667085] dark:text-[#94A3B8]">
            <Activity className="w-3.5 h-3.5 text-[#0D6EFD]" />
            <span>PROGRESSIVE TRAJECTORY ACTIVATION</span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* LARGE HORIZONTAL TECHNICAL TRAJECTORY (SVG Path + Nodes)    */}
        {/* ============================================================ */}
        <div className="relative mb-12">
          {/* Background Connecting Trajectory Line with Travelling Orange Pulse */}
          <div className="relative w-full h-12 hidden md:block">
            <svg
              className="absolute inset-0 w-full h-full overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Neutral baseline track */}
              <line
                x1="4%"
                y1="50%"
                x2="96%"
                y2="50%"
                stroke="#E2E8F0"
                strokeWidth="2"
                strokeDasharray="4 6"
              />

              {/* Animated drawing path */}
              <path
                ref={pathRef}
                d="M 40 24 L 1180 24"
                stroke="#0D6EFD"
                strokeWidth="2.5"
                fill="none"
              />

              {/* Traveling Photon Pulse on Path */}
              {!prefersReduced && (
                <circle r="4" fill="#0D6EFD" stroke="#FFFFFF" strokeWidth="1.5">
                  <animateMotion
                    dur="5s"
                    repeatCount="indefinite"
                    path="M 40 24 L 1180 24"
                  />
                </circle>
              )}
            </svg>
          </div>

          {/* 5 Trajectory Nodes */}
          <div
            ref={nodeButtonsRef}
            className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 relative z-10"
          >
            {stages.map((st, idx) => {
              const isActive = activeStage === idx

              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`group relative text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white dark:bg-[#141C2B] border-[#0D6EFD] shadow-[0_12px_28px_rgba(240,90,0,0.12)] scale-[1.02] ring-2 ring-[#0D6EFD]/15"
                      : "bg-white dark:bg-[#111722] border-[#E2E8F0] dark:border-[#232D3F] hover:border-[#CBD5E1] hover:bg-[#F5F9FF]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <AppleGlassIcon icon={st.iconComponent} variant={st.appleVariant} size="sm" />
                    <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                      isActive
                        ? "bg-[#0D6EFD] text-white"
                        : "bg-[#F4F4F0] dark:bg-[#1A2333] text-[#667085] dark:text-[#94A3B8]"
                    }`}>
                      {st.step}
                    </span>
                  </div>

                  <div className={`font-ui font-bold text-sm sm:text-base tracking-tight mb-1 ${
                    isActive ? "text-[#0D6EFD]" : "text-[#0F172A] dark:text-white group-hover:text-[#0D6EFD]"
                  }`}>
                    {st.name}
                  </div>

                  <div className="font-mono text-[11px] text-[#667085] dark:text-[#94A3B8] truncate">
                    {st.title}
                  </div>

                  {/* Micro-annotation */}
                  <div className="mt-2 text-[9.5px] font-mono text-[#98A2B3] dark:text-[#64748B] uppercase tracking-wider truncate">
                    {st.annotation}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* ACTIVE STAGE DEEP-DIVE CARD                                  */}
        {/* ============================================================ */}
        <div
          ref={detailCardRef}
          className="bg-white dark:bg-[#111722] rounded-3xl border border-[#E2E8F0] dark:border-[#232D3F] p-6 sm:p-8 lg:p-10 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <AppleGlassIcon icon={cur.iconComponent} variant={cur.appleVariant} size="md" />
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#0D6EFD] bg-[#EFF6FF] dark:bg-[#0D6EFD]/20 px-2.5 py-0.5 rounded-md">
                      STAGE {cur.step} {"//"} {cur.name}
                    </span>
                    <span className="font-mono text-xs text-[#667085] dark:text-[#94A3B8]">
                      • {cur.tag}
                    </span>
                  </div>
                  <h3 className="font-ui font-extrabold text-2xl sm:text-3xl text-[#0F172A] dark:text-white tracking-tight mt-1">
                    {cur.title}
                  </h3>
                </div>
              </div>

              <p className="font-mono text-xs sm:text-sm text-[#0D6EFD] font-medium">
                {cur.subtitle}
              </p>

              <p className="font-ui text-sm sm:text-base text-[#667085] dark:text-[#94A3B8] leading-relaxed">
                {cur.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <div className="font-mono text-xs bg-[#F5F9FF] dark:bg-[#1A2333] border border-[#E2E8F0] dark:border-[#232D3F] px-3.5 py-2 rounded-xl text-[#0F172A] dark:text-white">
                  <span className="text-[#8C95A6] block text-[10px] uppercase">DELIVERABLE</span>
                  <strong>{cur.deliverable}</strong>
                </div>

                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] font-ui font-bold text-xs hover:bg-[#0D6EFD] dark:hover:bg-[#0D6EFD] dark:hover:text-white transition-colors"
                >
                  <span>Explore Stage {cur.step}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Telemetry Capsule (5 cols) */}
            <div
              ref={capsuleRef}
              className="lg:col-span-5 bg-[#090B0F] rounded-2xl border border-[#232D3F] p-6 text-white font-mono text-xs space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#1E293B] text-[10.5px] text-[#94A3B8]">
                <span className="text-[#0D6EFD] font-bold">STAGE TELEMETRY</span>
                <span>STATUS: VERIFIED</span>
              </div>

              <div className="space-y-1.5 text-[11px] text-[#CBD5E1]">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">PHASE:</span>
                  <span className="text-[#0D6EFD] font-bold">{cur.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">DELIVERABLE:</span>
                  <span>{cur.deliverable}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">EVALUATION:</span>
                  <span className="text-[#38BDF8]">AUTOMATED &amp; PEER-REVIEWED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">OUTCOME TARGET:</span>
                  <span className="text-white font-semibold">PLACEMENT READY</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#1E293B] flex items-center justify-between text-[10px] text-[#64748B]">
                <span>HASH: 0x9f4a...21e</span>
                <span className="text-[#0D6EFD] font-semibold">STAGE INVARIANT PASS</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
