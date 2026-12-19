"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Terminal,
  HelpCircle,
  Lightbulb,
  Bug,
  BookOpen,
  Compass,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Code2,
  ChevronRight,
  MessageSquare,
  Zap,
} from "lucide-react"

interface SocraticScenario {
  id: string
  label: string
  studentQuestion: string
  axelBreakdown: {
    lead: string
    body: string
    visualTitle: string
    visualDiagram: string[]
    visualNote: string
    checkQuestion: string
    correctAnswer: string
    explanation: string
  }
}

const SCENARIOS: SocraticScenario[] = [
  {
    id: "bfs",
    label: "Why BFS uses a Queue?",
    studentQuestion: "I don't understand why BFS uses a queue instead of a stack.",
    axelBreakdown: {
      lead: "Think of BFS as exploring a graph layer by layer, like ripples spreading across water.",
      body: "If you used a LIFO stack, you would dive straight down the first available branch before finishing the current layer (which is DFS). A FIFO queue forces you to process every vertex at distance k before touching distance k + 1.",
      visualTitle: "Visual Layering (Distance from Root A)",
      visualDiagram: [
        "Level 0:  [ A ]             (Start)",
        "           │",
        "Level 1:  [ B ] ─── [ C ]   (1 hop away)",
        "           │         │",
        "Level 2:  [ D ]     [ E ]   (2 hops away)",
      ],
      visualNote: "Queue: [A] -> dequeue A, enqueue [B, C] -> dequeue B, enqueue [D]",
      checkQuestion: "If you replace the FIFO queue with a PriorityQueue ordered by ascending edge weights, what algorithm does BFS transform into?",
      correctAnswer: "Dijkstra's Shortest Path Algorithm!",
      explanation: "Dijkstra is simply a generalized BFS where the queue is ordered by accumulated path distance instead of uniform edge hops.",
    },
  },
  {
    id: "raft",
    label: "How Raft Elects a Leader?",
    studentQuestion: "Why do Raft election timers need randomized timeouts?",
    axelBreakdown: {
      lead: "Raft prevents split-vote deadlocks during leader failures through randomized timer intervals.",
      body: "If follower nodes used identical timeouts, they would transition to Candidate and request votes simultaneously, causing perpetual split-vote ties.",
      visualTitle: "Election Timer Desynchronization",
      visualDiagram: [
        "Node 1: [--- 162ms Timeout ---] -> Candidate (Broadcasts RequestVote)",
        "Node 2: [-------- 240ms Timeout --------] (Grants Vote to Node 1)",
        "Node 3: [----------- 290ms Timeout -----------] (Grants Vote to Node 1)",
      ],
      visualNote: "First candidate to fire claims majority quorum (2 of 3) before peers time out.",
      checkQuestion: "Can 2 isolated nodes in a 5-node cluster partition elect a leader?",
      correctAnswer: "No, because 2 nodes cannot achieve a majority quorum (3 of 5)!",
      explanation: "Raft requires a strict majority (N/2 + 1) to elect a leader, preventing dual-leader split-brain scenarios.",
    },
  },
  {
    id: "cache",
    label: "What causes Cache Stampedes?",
    studentQuestion: "What is a cache stampede and why does setting a TTL cause it?",
    axelBreakdown: {
      lead: "A cache stampede occurs when a hot key expires and hundreds of concurrent requests simultaneously miss and hammer the database.",
      body: "When key:hot-feed expires at t=0, every incoming worker sees a cache miss and executes the expensive SQL query simultaneously, overwhelming DB connections.",
      visualTitle: "Stampede Wave vs Probabilistic Early Expiration",
      visualDiagram: [
        "Cache Expiry [t=0] ──────► 5,000 Concurrent Requests",
        "  └── Database: 5,000 identical DB queries -> DB CPU 100% (Crashing)",
        "Mitigation: XFetch Probabilistic Early Refresh before TTL expiry",
      ],
      visualNote: "XFetch refreshes the cache asynchronously based on request rate and remaining TTL.",
      checkQuestion: "What lock-free caching pattern prevents duplicate background queries?",
      correctAnswer: "Singleflight (Mutex Deduplication per Key)!",
      explanation: "Singleflight coalesces all duplicate concurrent reads into a single upstream request, sharing the result across all callers.",
    },
  },
]

export function LandingAiCompanionSection() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>("bfs")
  const [studentAnswered, setStudentAnswered] = useState<boolean>(true)

  const activeScenario = SCENARIOS.find((s) => s.id === activeScenarioId) || SCENARIOS[0]

  return (
    <section className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E2E2E2] dark:border-[#232D3F] transition-colors">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* ===================================================================
            SECTION HEADER: EDITORIAL HEADLINE + PROPOSITION
            =================================================================== */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#1F1F1F] dark:text-[#0D6EFD] bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] px-2.5 py-0.5 rounded-md">
              SOCRATIC TECHNICAL MENTOR
            </span>
          </div>

          <h2 className="font-sans font-bold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
            Get unstuck without getting spoon-fed.
          </h2>

          <p className="font-sans text-[15px] sm:text-[16px] leading-relaxed text-[#383838] dark:text-[#D1D5DB] max-w-2xl">
            An AI companion that helps students understand concepts, debug problems, and practice. Axel acts as a senior technical mentor — leading to genuine comprehension rather than blind copy-paste.
          </p>
        </div>

        {/* ===================================================================
            MAIN 2-COLUMN COMPOSITION:
            Left: Interactive Socratic Dialogue (7 cols) - Compact
            Right: The 5 Supporting Capabilities (5 cols) - Compact
            =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          
          {/* =================================================================
              LEFT: REALISTIC SOCRATIC DIALOGUE (7 of 12 cols)
              ================================================================= */}
          <div className="lg:col-span-7 space-y-3">
            
            <div className="rounded-2xl bg-[#FAF7F0] dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] p-4 sm:p-5 space-y-3.5 shadow-xs">
              
              {/* Scenario Selector Chips: Compact */}
              <div className="flex flex-wrap items-center gap-1.5 pb-1">
                <span className="text-[10.5px] font-mono text-[#727272] dark:text-[#727272] mr-1">Select Dialogue:</span>
                {SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => {
                      setActiveScenarioId(sc.id)
                      setStudentAnswered(true)
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-all cursor-pointer ${
                      activeScenarioId === sc.id
                        ? "bg-[#0B0E14] text-[#0D6EFD] dark:bg-[#0D6EFD] dark:text-white font-semibold shadow-xs"
                        : "bg-white dark:bg-[#161D2B] text-[#727272] dark:text-[#727272] border border-[#E2E2E2] dark:border-[#232D3F] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF]"
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>

              {/* Chat Chrome Bar: Compact */}
              <div className="flex items-center justify-between pb-2.5 border-b border-[#E2E2E2] dark:border-[#232D3F]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-md bg-[#0B0E14] dark:bg-[#161D2B] text-[#0D6EFD] border border-[#232D3F] flex items-center justify-center font-mono text-[11px] font-bold shadow-xs">
                    AX
                  </div>
                  <div>
                    <div className="font-bold text-[12.5px] text-[#1F1F1F] dark:text-[#FFFFFF]">Axel &bull; Technical Mentor</div>
                    <div className="text-[10.5px] font-mono text-[#727272] dark:text-[#727272]">Socratic Mode &bull; Knowledge Graph</div>
                  </div>
                </div>

                <span className="px-2 py-0.2 rounded-md bg-[#F2F8FE] dark:bg-[#161D2B] font-mono text-[10.5px] font-semibold text-[#1F1F1F] dark:text-[#0D6EFD] border border-[#E2E2E2] dark:border-[#232D3F]">
                  Active Session
                </span>
              </div>

              {/* Chat Thread: Compact Spacing */}
              <div className="space-y-3 text-[13px]">
                
                {/* 1. Student Message */}
                <div className="flex flex-col items-end space-y-0.5">
                  <span className="text-[10px] font-mono text-[#727272] dark:text-[#727272] pr-1">Learner</span>
                  <div className="p-2.5 sm:p-3 rounded-xl rounded-tr-xs bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#161D2B] border border-[#232D3F] max-w-md shadow-xs font-medium text-[13px]">
                    &ldquo;{activeScenario.studentQuestion}&rdquo;
                  </div>
                </div>

                {/* 2. AI Concept Explanation */}
                <div className="flex flex-col items-start space-y-1">
                  <div className="flex items-center gap-1.5 pl-1">
                    <span className="text-[10.5px] font-mono font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">Axel</span>
                    <span className="text-[10px] font-mono text-[#727272] dark:text-[#727272]">&bull; Concept Breakdown</span>
                  </div>
                  
                  <div className="p-3.5 sm:p-4 rounded-xl rounded-tl-xs bg-white dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] text-[#1F1F1F] dark:text-[#FFFFFF] max-w-xl space-y-2.5 shadow-xs">
                    <p className="leading-relaxed font-medium">
                      {activeScenario.axelBreakdown.lead}
                    </p>
                    <p className="text-[12.5px] text-[#383838] dark:text-[#D1D5DB] leading-relaxed">
                      {activeScenario.axelBreakdown.body}
                    </p>

                    {/* 3. Visual Example: Compact */}
                    <div className="p-2.5 rounded-lg bg-[#07090E] text-[#FFFFFF] font-mono text-[11px] space-y-1.5 border border-[#232D3F]">
                      <div className="text-[9.5px] text-[#0D6EFD] uppercase font-bold tracking-wider">
                        {activeScenario.axelBreakdown.visualTitle}
                      </div>
                      <div className="leading-relaxed text-[#D1D5DB]">
                        {activeScenario.axelBreakdown.visualDiagram.map((line, idx) => (
                          <div key={idx}>{line}</div>
                        ))}
                      </div>
                      <div className="pt-0.5 text-[#0D6EFD] dark:text-[#38bdf8] text-[10px] border-t border-[#232D3F]">
                        {activeScenario.axelBreakdown.visualNote}
                      </div>
                    </div>

                    {/* 4. Socratic Practice Question: Compact */}
                    <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B]/60 border border-[#E2E2E2] dark:border-[#232D3F] space-y-1">
                      <div className="flex items-center gap-1 text-[10.5px] font-mono font-bold text-[#1F1F1F] dark:text-[#0D6EFD] uppercase">
                        <HelpCircle className="w-3 h-3" />
                        <span>Socratic Check</span>
                      </div>
                      <p className="text-[12.5px] font-medium text-[#1F1F1F] dark:text-[#FFFFFF]">
                        {activeScenario.axelBreakdown.checkQuestion}
                      </p>
                    </div>

                    {/* 5. Student Attempts Answer: Compact */}
                    <div className="pt-0.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[10.5px] font-mono text-[#727272] dark:text-[#727272]">
                        <span>Student Response</span>
                        <button
                          onClick={() => setStudentAnswered(!studentAnswered)}
                          className="text-[#1F1F1F] dark:text-[#0D6EFD] font-bold underline cursor-pointer"
                        >
                          {studentAnswered ? "Reset Attempt" : "Simulate Answer"}
                        </button>
                      </div>

                      {studentAnswered ? (
                        <div className="p-2.5 rounded-lg bg-[#F2F8FE] dark:bg-[#161D2B]/80 border border-[#0D6EFD] space-y-1">
                          <div className="flex items-center justify-between text-[12px] text-[#1F1F1F] dark:text-[#FFFFFF] font-medium">
                            <span>&ldquo;{activeScenario.axelBreakdown.correctAnswer}&rdquo;</span>
                            <span className="text-[10.5px] font-mono text-[#0D6EFD] dark:text-[#38bdf8] font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              CORRECT
                            </span>
                          </div>
                          <p className="text-[11.5px] text-[#383838] dark:text-[#D1D5DB] leading-relaxed pt-0.5 border-t border-[#0D6EFD]/20">
                            <strong className="text-[#0D6EFD] dark:text-[#38bdf8]">Axel:</strong> {activeScenario.axelBreakdown.explanation}
                          </p>
                        </div>
                      ) : (
                        <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B] border border-dashed border-[#E2E2E2] dark:border-[#232D3F] text-center text-[11.5px] text-[#727272] dark:text-[#727272]">
                          Click &ldquo;Simulate Answer&rdquo; above.
                        </div>
                      )}
                    </div>

                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* =================================================================
              RIGHT: THE 5 SUPPORTING CAPABILITIES (5 of 12 cols) - Compact
              ================================================================= */}
          <div className="lg:col-span-5 space-y-3">
            
            <div className="rounded-2xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] p-4 sm:p-5 space-y-3.5 shadow-xs">
              
              <div className="space-y-0.5 pb-2.5 border-b border-[#E2E2E2] dark:border-[#232D3F]">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1F1F1F] dark:text-[#0D6EFD]">
                  Supporting Capabilities
                </span>
                <h3 className="font-sans font-bold text-[20px] sm:text-[22px] text-[#1F1F1F] dark:text-[#FFFFFF]">
                  How Axel accelerates learning
                </h3>
              </div>

              {/* 5 Feature Cards: Compact & High Scannability */}
              <div className="space-y-2">
                
                {/* 1. Concept Explanations */}
                <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B]/40 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 transition-all space-y-0.5">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                    <BookOpen className="w-3.5 h-3.5 text-[#1F1F1F] dark:text-[#0D6EFD]" />
                    <span>Concept Explanations</span>
                  </div>
                  <p className="text-[11.5px] text-[#383838] dark:text-[#D1D5DB] leading-snug">
                    Breaks down abstract academic proofs into first-principles models with visual diagrams.
                  </p>
                </div>

                {/* 2. Hints */}
                <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B]/40 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 transition-all space-y-0.5">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                    <Lightbulb className="w-3.5 h-3.5 text-[#1F1F1F] dark:text-[#0D6EFD]" />
                    <span>Tiered Socratic Hints</span>
                  </div>
                  <p className="text-[11.5px] text-[#383838] dark:text-[#D1D5DB] leading-snug">
                    3 incremental tiers (Direction &rarr; Invariant &rarr; Edge) so you preserve the learning struggle.
                  </p>
                </div>

                {/* 3. Code Debugging */}
                <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B]/40 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 transition-all space-y-0.5">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                    <Bug className="w-3.5 h-3.5 text-[#1F1F1F] dark:text-[#0D6EFD]" />
                    <span>Invariant-Driven Debugging</span>
                  </div>
                  <p className="text-[11.5px] text-[#383838] dark:text-[#D1D5DB] leading-snug">
                    Pinpoints off-by-one errors and race conditions by highlighting broken invariants.
                  </p>
                </div>

                {/* 4. Practice Generation */}
                <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B]/40 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 transition-all space-y-0.5">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                    <Terminal className="w-3.5 h-3.5 text-[#1F1F1F] dark:text-[#0D6EFD]" />
                    <span>Targeted Practice Generation</span>
                  </div>
                  <p className="text-[11.5px] text-[#383838] dark:text-[#D1D5DB] leading-snug">
                    Synthesizes custom edge cases calibrated to strengthen your verified error patterns.
                  </p>
                </div>

                {/* 5. Learning Recommendations */}
                <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B]/40 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 transition-all space-y-0.5">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                    <Compass className="w-3.5 h-3.5 text-[#1F1F1F] dark:text-[#0D6EFD]" />
                    <span>Curated Next Steps</span>
                  </div>
                  <p className="text-[11.5px] text-[#383838] dark:text-[#D1D5DB] leading-snug">
                    Analyzes your benchmarks to suggest the optimal next lab, capstone, or open hackathon.
                  </p>
                </div>

              </div>

              {/* Design Principle Callout: Compact */}
              <div className="p-3 rounded-lg bg-gradient-to-br from-[#111722] via-[#0B0E14] to-[#07090E] text-[#FFFFFF] font-mono text-[10.5px] space-y-1 border border-[#232D3F] shadow-xs">
                <div className="text-[#0D6EFD] uppercase font-bold tracking-wider">Design Philosophy</div>
                <div className="text-[#D1D5DB] leading-relaxed font-sans text-[11.5px]">
                  Technical mentor, not a magic gimmick. Zero glowing brains, zero cartoon mascots. Pure first-principles comprehension.
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
