"use client"

import React, { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Code2, Terminal, ShieldCheck, Check, ArrowRight } from "lucide-react"
import { SectionLabel, CornerCross } from "./primitives"

interface StageData {
  number: string
  title: string
  subtitle: string
  description: string
  deliverables: string[]
  codePreview: string
  icon: React.ElementType
}

const STAGES: StageData[] = [
  {
    number: "01",
    title: "LEARN",
    subtitle: "FIRST-PRINCIPLES FOUNDATIONS",
    description:
      "Grasp data structures, low-level memory, systems design, and AI models through interactive step-through explanations. No passive 40-hour video monologues.",
    deliverables: [
      "Memory layout & pointer arithmetic visualizers",
      "Interactive algorithm state machines",
      "Comprehensive architectural notes",
    ],
    codePreview: `// Stage 01: Core Algorithm Model
function solve(nodes: GraphNode[]): PathResult {
  const visited = new Set<string>();
  const queue = new MinPriorityQueue();
  // Trace memory footprint & complexity...
  return computeOptimalTopology(queue);
}`,
    icon: Code2,
  },
  {
    number: "02",
    title: "BUILD",
    subtitle: "REAL PRODUCTION CAPSTONES",
    description:
      "Move directly from concept to browser compiler and local development. Construct real full-stack systems, distributed microservices, and autonomous LLM agents.",
    deliverables: [
      "In-browser multi-language compilation (C++, Java, Python, Go)",
      "Production-grade capstone repositories with CI/CD",
      "Real-world edge cases and stress tests",
    ],
    codePreview: `// Stage 02: Production Agent Loop
export async function runAgentWorkflow(state: AgentState) {
  const runner = new LangGraphRunner({ maxHops: 5 });
  const decision = await runner.planNextAction(state.context);
  return await executeToolOrYield(decision);
}`,
    icon: Terminal,
  },
  {
    number: "03",
    title: "PROVE",
    subtitle: "CRYPTOGRAPHIC CREDENTIALS",
    description:
      "Demonstrate your ability with authentic evidence. Complete timed assessments, pass automated test suites, and earn cryptographically signed certificates.",
    deliverables: [
      "Cryptographically verifiable certificate on public ledger",
      "Shareable code artifacts & test coverage reports",
      "ATS-ready portfolio with documented architecture decisions",
    ],
    codePreview: `// Stage 03: Cryptographic Verification
interface ASCICertificate {
  studentId: "usr_99824";
  trackId: "ai-engineer";
  testCoverage: 98.4;
  signature: "0x7F9B...4D2E";
  status: "VERIFIED_ON_CHAIN";
}`,
    icon: ShieldCheck,
  },
]

export function BrutalistHowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const pinWrapperRef = useRef<HTMLDivElement>(null)
  const svgPathRef = useRef<SVGPathElement>(null)
  const [activeStageIndex, setActiveStageIndex] = useState(0)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const isTouch = window.matchMedia("(pointer: coarse)").matches
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Pinned storytelling scrub for desktop
      if (window.innerWidth >= 1024 && !isTouch && pinWrapperRef.current && containerRef.current) {
        const totalStages = STAGES.length
        
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          end: "+=1800",
          pin: pinWrapperRef.current,
          scrub: 0.8,
          onUpdate: (self) => {
            const progress = self.progress
            // Map 0 -> 1 progress to active stage index (0, 1, 2)
            const stage = Math.min(Math.floor(progress * totalStages), totalStages - 1)
            setActiveStageIndex(stage)

            // Update SVG line draw
            if (svgPathRef.current) {
              const pathLength = 600
              const offset = pathLength * (1 - progress)
              svgPathRef.current.style.strokeDashoffset = `${offset}`
            }
          },
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const currentStage = STAGES[activeStageIndex]
  const Icon = currentStage.icon

  return (
    <section
      ref={containerRef}
      className="relative w-full border-b-[1.5px] border-[#0A0A0A] bg-[#F4F3EF] min-h-screen"
    >
      <CornerCross position="top-left" />
      <CornerCross position="top-right" />
      <CornerCross position="bottom-left" />
      <CornerCross position="bottom-right" />

      {/* PIN WRAPPER */}
      <div
        ref={pinWrapperRef}
        className="w-full py-16 sm:py-24 lg:py-28 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0A0A0A]">
          <div>
            <SectionLabel index="04 / 07" label="METHODOLOGY" accent="orange" />
            <h2 className="mt-4 font-extrabold text-[clamp(32px,5.5vw,72px)] leading-[0.95] tracking-[-0.035em] uppercase text-[#0A0A0A]">
              FROM ZERO TO BUILDER.
            </h2>
          </div>
          <div className="max-w-md font-mono text-[13px] text-[#666666] leading-relaxed">
            <p>
              A continuous 3-stage loop designed for retention and verifiable capability.
              Scroll through the progression to see how theory turns into deployment.
            </p>
          </div>
        </div>

        {/* STAGE SELECTOR INDICATORS */}
        <div className="mt-8 grid grid-cols-3 border border-[#0A0A0A] bg-white text-center font-mono text-[12px] uppercase">
          {STAGES.map((stage, idx) => {
            const isActive = activeStageIndex === idx
            return (
              <button
                key={stage.number}
                onClick={() => setActiveStageIndex(idx)}
                className={`py-3.5 px-2 transition-all font-bold flex items-center justify-center gap-2 border-r last:border-r-0 border-[#0A0A0A] ${
                  isActive
                    ? "bg-[#0A0A0A] text-white"
                    : "bg-white text-[#0A0A0A] hover:bg-[#F4F3EF]"
                }`}
              >
                <span className={isActive ? "text-[#FF6B00]" : "text-[#1C49C2]"}>
                  {stage.number}
                </span>
                <span>{stage.title}</span>
              </button>
            )
          })}
        </div>

        {/* ACTIVE STAGE CONTENT & ARTIFACT DISPLAY */}
        <div className="relative mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 6 COLS: EDITORIAL CONTENT */}
          <div className="lg:col-span-6 bg-white border-2 border-[#0A0A0A] p-6 sm:p-8 shadow-[6px_6px_0px_#0A0A0A] transition-all duration-300">
            <div className="flex items-center justify-between pb-4 border-b border-[#0A0A0A]/10 font-mono text-[12px]">
              <div className="flex items-center gap-2">
                <span className="font-black text-[#1C49C2] text-lg">
                  {currentStage.number}.
                </span>
                <span className="font-semibold text-[#FF6B00]">
                  {currentStage.subtitle}
                </span>
              </div>
              <Icon className="h-5 w-5 text-[#0A0A0A]" />
            </div>

            <h3 className="mt-5 font-black text-[32px] sm:text-[40px] tracking-[-0.03em] uppercase text-[#0A0A0A] leading-tight">
              {currentStage.title}
            </h3>

            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.6] text-[#0A0A0A]/80">
              {currentStage.description}
            </p>

            {/* Deliverables Checklist */}
            <div className="mt-6 pt-6 border-t border-[#0A0A0A]/10 flex flex-col gap-2.5 font-mono text-[13px]">
              <span className="text-[11px] uppercase tracking-wider text-[#666666] font-bold">
                VERIFIABLE DELIVERABLES:
              </span>
              {currentStage.deliverables.map((item, dIdx) => (
                <div key={dIdx} className="flex items-start gap-2.5 text-[#0A0A0A]/90">
                  <Check className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT 6 COLS: RUNTIME CODE & VERIFIED SPECIFICATION */}
          <div className="lg:col-span-6 border-2 border-[#0A0A0A] bg-[#0A0A0A] text-white p-6 shadow-[6px_6px_0px_#1C49C2] transition-all duration-300">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-[11px] text-[#A1A1A1]">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
                <span>RUNTIME_SPEC // STAGE_{currentStage.number}</span>
              </span>
              <span>TS / MONOSPACE</span>
            </div>

            <pre className="mt-4 font-mono text-[12px] sm:text-[13px] leading-[1.6] text-[#E5E7EB] overflow-x-auto p-3 bg-[#0F172A] border border-white/10 min-h-[160px]">
              <code>{currentStage.codePreview}</code>
            </pre>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-[#A1A1A1]">
              <span>VERIFIED ARTIFACT</span>
              <span className="text-[#FF6B00]">100% DETERMINISTIC</span>
            </div>
          </div>
        </div>

        {/* BOTTOM TIMELINE LINE DRAW (PROGRESS INDICATOR) */}
        <div className="mt-8 flex items-center justify-between font-mono text-[11px] text-[#666666]">
          <span>SCROLL PROGRESSION: STAGE {activeStageIndex + 1} OF 3</span>
          <span className="text-[#1C49C2] font-bold">NEXT: ECOSYSTEM ARCHITECTURE →</span>
        </div>
      </div>
    </section>
  )
}
