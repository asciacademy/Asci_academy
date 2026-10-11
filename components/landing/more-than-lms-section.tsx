"use client"

import React, { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Check, Sparkles, Terminal, ShieldCheck, Briefcase, GitBranch, Box, CheckCircle2, ArrowDown, BookOpen } from "lucide-react"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { AppleGlassIcon, AppleGradientVariant } from "./primitives/apple-glass-icon"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, gsap } from "@/lib/gsap-motion"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * "MORE THAN AN LMS" — INTERACTIVE TRANSFORMATION VISUALIZATION
 * ============================================================================
 * Compares passive tutorial watching with ASCI's active engineering loop:
 * Left: PASSIVE LEARNING (Watch → Quiz → Certificate)
 * Right: ASCI (01 Learn. → 02 Practice. → 03 Build. → 04 Prove. → 05 Get opportunities.)
 * Progressive step animation on the right side communicating ASCI philosophy immediately.
 */
export function MoreThanLmsSection() {
  const [activeStep, setActiveStep] = useState<number>(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const progression = [
    {
      num: "01",
      verb: "Learn.",
      desc: "First-principles engineering theory without tutorial filler.",
      detail: "47+ deep courses covering distributed systems, AI agents, and systems.",
      tag: "THEORY",
      iconComponent: BookOpen,
      appleVariant: "xcode-blue" as AppleGradientVariant,
    },
    {
      num: "02",
      verb: "Practice.",
      desc: "Browser-based memory visualizers and 474 DSA challenges.",
      detail: "Interactive step-through sandboxes with immediate test feedback.",
      tag: "SANDBOX",
      iconComponent: Terminal,
      appleVariant: "swift-orange" as AppleGradientVariant,
    },
    {
      num: "03",
      verb: "Build.",
      desc: "Production-grade applications that solve real technical constraints.",
      detail: "Distributed CRDTs, autonomous agent swarms, and high-load caches.",
      tag: "CODE",
      iconComponent: Box,
      appleVariant: "metal-purple" as AppleGradientVariant,
    },
    {
      num: "04",
      verb: "Prove.",
      desc: "Tamper-proof cryptographic credentials and public GitHub portfolios.",
      detail: "Independently verifiable proof-of-work recognized by tech leads.",
      tag: "PROOF",
      iconComponent: ShieldCheck,
      appleVariant: "testflight-cyan" as AppleGradientVariant,
    },
    {
      num: "05",
      verb: "Get opportunities.",
      desc: "Direct employer pipelines, hackathons, and ATS resume scoring.",
      detail: "Top-tier referrals and interview readiness across 350+ openings.",
      tag: "CAREER",
      iconComponent: Briefcase,
      appleVariant: "notes-amber" as AppleGradientVariant,
    },
  ]

  // Auto-progress animation across steps
  useEffect(() => {
    if (prefersReduced) return
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % progression.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [prefersReduced])

  useGsapEffect(() => {
    if (!containerRef.current) return
    const leftCol = containerRef.current.querySelector(".editorial-left")
    const rightCol = containerRef.current.querySelector(".editorial-right")
    
    if (leftCol && rightCol) {
      gsap.fromTo(
        leftCol,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
      gsap.fromTo(
        rightCol,
        { opacity: 0, scale: 0.94, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          delay: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E6E6E3] dark:border-[#232D3F] overflow-hidden transition-colors"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.25]" coordinateLabel="SYS:PHIL-01 // TRANSFORMATION MATRIX" showCoordinates />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-12">
          <SectionHeaderTag
            number="08"
            label="PHILOSOPHY"
            code="ASCI-PHIL-001 // THE EXECUTION DIFFERENCE"
            accent="orange"
          />

          <h2 className="font-ui font-extrabold text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#171717] dark:text-white tracking-tight">
            <span>More than </span>
            <span className="text-[#0073E6]">just an LMS.</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#667085] dark:text-[#94A3B8] font-sans leading-relaxed max-w-[700px]">
            Passive video consumption creates an illusion of competence. Engineering mastery requires an active feedback loop of building, verifying, and shipping.
          </p>
        </div>

        {/* ============================================================ */}
        {/* INTERACTIVE COMPARISON: Passive Learning vs. ASCI System    */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Passive Learning Loop (4 cols) */}
          <div className="editorial-left lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-[#FAFAF8] dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] space-y-5">
            <div className="pb-3 border-b border-[#E6E6E3] dark:border-[#232D3F]">
              <span className="font-mono text-xs font-bold text-[#8C95A6] uppercase tracking-wider block">
                TRADITIONAL PLATFORMS
              </span>
              <h3 className="font-ui font-extrabold text-lg text-[#171717] dark:text-white mt-1">
                PASSIVE LEARNING
              </h3>
            </div>

            <div className="space-y-4 font-mono text-xs text-[#667085] dark:text-[#94A3B8]">
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#1A2333] border border-[#E6E6E3] dark:border-[#232D3F]">
                <div className="font-bold text-[#171717] dark:text-white">Watch</div>
                <div className="text-[11px] mt-0.5 text-[#8C95A6]">Passive lecture videos &amp; slides</div>
              </div>

              <div className="flex justify-center text-[#CBD5E1]">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-[#1A2333] border border-[#E6E6E3] dark:border-[#232D3F]">
                <div className="font-bold text-[#171717] dark:text-white">Quiz</div>
                <div className="text-[11px] mt-0.5 text-[#8C95A6]">Multiple-choice memory tests</div>
              </div>

              <div className="flex justify-center text-[#CBD5E1]">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-[#1A2333] border border-[#E6E6E3] dark:border-[#232D3F]">
                <div className="font-bold text-[#171717] dark:text-white">Certificate</div>
                <div className="text-[11px] mt-0.5 text-[#8C95A6]">PDF badge without proof-of-work</div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E6E6E3] dark:border-[#232D3F] text-[11px] font-mono text-[#8C95A6]">
              Result: Zero verifiable GitHub artifacts
            </div>
          </div>

          {/* RIGHT: ASCI 5-Stage Active Engineering Progression (8 cols) */}
          <div className="editorial-right lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0D1117] border-2 border-[#F05A00]/40 dark:border-[#F05A00]/50 shadow-md space-y-4">
            <div className="pb-3 border-b border-[#E6E6E3] dark:border-[#232D3F] flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-[#F05A00] uppercase tracking-wider block">
                  THE ASCI DIFFERENCE
                </span>
                <h3 className="font-ui font-extrabold text-xl text-[#171717] dark:text-white mt-0.5">
                  ACTIVE ENGINEERING ECOSYSTEM
                </h3>
              </div>

              <span className="font-mono text-xs text-[#0073E6] bg-[#0073E6]/10 px-3 py-1 rounded-full font-bold">
                STAGE 0{activeStep + 1} ACTIVE
              </span>
            </div>

            {/* 5 Vertical Stages */}
            <div className="space-y-3">
              {progression.map((item, idx) => {
                const isActive = activeStep === idx

                return (
                  <div
                    key={item.num}
                    onClick={() => setActiveStep(idx)}
                    className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isActive
                        ? "bg-[#FFF2EB] dark:bg-[#1A1F2C] border-[#F05A00] shadow-xs"
                        : "bg-[#FAFAF8] dark:bg-[#111722] border-[#E6E6E3] dark:border-[#232D3F] hover:border-[#D0D0CB]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs font-bold px-2 py-1 rounded ${
                        isActive ? "bg-[#F05A00] text-white" : "bg-white dark:bg-[#1E293B] text-[#667085] dark:text-[#94A3B8]"
                      }`}>
                        {item.num}
                      </span>
                      <AppleGlassIcon icon={item.iconComponent} variant={item.appleVariant} size="sm" />
                      <div>
                        <div className="font-ui font-extrabold text-base text-[#171717] dark:text-white">
                          {item.verb}
                        </div>
                        <div className="text-xs text-[#667085] dark:text-[#94A3B8]">
                          {item.desc}
                        </div>
                      </div>
                    </div>

                    <div className="font-mono text-[11px] text-[#0073E6] bg-white dark:bg-[#1E293B] px-3 py-1 rounded-lg border border-[#E6E6E3] dark:border-[#232D3F] self-start sm:self-auto shrink-0">
                      {item.tag}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="pt-3 border-t border-[#E6E6E3] dark:border-[#232D3F] flex items-center justify-between text-xs font-mono">
              <span className="text-[#667085] dark:text-[#94A3B8]">
                Proven outcome: Direct recruiter screening pass rates
              </span>
              <Link
                href="/courses"
                className="font-ui font-bold text-[#F05A00] hover:underline flex items-center gap-1"
              >
                <span>Experience ASCI</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
