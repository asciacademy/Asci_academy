"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Compass, ArrowRight, CheckCircle2, Star, Users, BookOpen, Layers, Terminal } from "lucide-react"

interface RoadmapTrack {
  id: string
  title: string
  subtitle: string
  tag: string
  rating: string
  learners: string
  problemCount: string
  coursesCount: string
  stages: {
    name: string
    topics: string
  }[]
  capstone: string
  href: string
}

const ROADMAPS: RoadmapTrack[] = [
  {
    id: "dsa-cp",
    title: "Competitive Programming: Zero to 5-Star",
    subtitle: "Master algorithmic problem solving, contest time management, and complex mathematical techniques.",
    tag: "Most Popular",
    rating: "4.8",
    learners: "28.4k",
    problemCount: "474 Problems",
    coursesCount: "8 Milestones",
    stages: [
      { name: "Stage 1: Complexity & Basic DS", topics: "Pointers, Hash Tables, Sorting, Binary Search" },
      { name: "Stage 2: Trees & Graphs", topics: "DFS/BFS, Dijkstra, Minimum Spanning Trees, Disjoint Set" },
      { name: "Stage 3: Advanced DP & Heaps", topics: "Bitmask DP, Segment Trees, Trie, Fenwick Trees" },
      { name: "Stage 4: Contest Strategy", topics: "ICPC Speed Sprints, Div 1/2 Problem Solving" },
    ],
    capstone: "Participate in 10 Rated Contests & Achieve 1800+ Rating",
    href: "/dsa",
  },
  {
    id: "fullstack",
    title: "Full-Stack Software Architecture",
    subtitle: "From TypeScript and Next.js 15 to scalable microservices, relational databases, and Docker pipelines.",
    tag: "High Hiring Demand",
    rating: "4.9",
    learners: "34.1k",
    problemCount: "18 Projects",
    coursesCount: "12 Milestones",
    stages: [
      { name: "Stage 1: Modern Frontend", topics: "React 19, Next.js App Router, Tailwind CSS, TypeScript" },
      { name: "Stage 2: Backend & Database", topics: "Node.js, PostgreSQL, Prisma, Redis Caching, REST & GraphQL" },
      { name: "Stage 3: System Resilience", topics: "Authentication, Rate Limiting, BullMQ Workers, WebSockets" },
      { name: "Stage 4: Cloud & Deployment", topics: "Docker, Kubernetes Basics, CI/CD, AWS Architecture" },
    ],
    capstone: "Full-Stack Distributed E-Commerce with Real-Time Inventory Locks",
    href: "/courses",
  },
  {
    id: "ai-systems",
    title: "AI & Intelligent Systems Engineer",
    subtitle: "Build beyond toy wrappers. Master vector search, embeddings, agentic orchestration, and LLM evaluation.",
    tag: "Next-Gen Engineering",
    rating: "4.9",
    learners: "19.5k",
    problemCount: "14 Guided Labs",
    coursesCount: "6 Milestones",
    stages: [
      { name: "Stage 1: Python for Engineers", topics: "FastAPI, Concurrency, Pydantic, NumPy & Data Structures" },
      { name: "Stage 2: Vector DBs & RAG", topics: "Embedding Strategy, Hybrid Retrieval, Re-Ranking, Chunking" },
      { name: "Stage 3: Agentic Orchestration", topics: "Tool Calling, Multi-Agent Protocols, State Graphs" },
      { name: "Stage 4: Evals & Observability", topics: "Synthetic Data, Hallucination Guards, Langfuse Tracing" },
    ],
    capstone: "Production Autonomous Coding Agent with Test Verification Loop",
    href: "/courses",
  },
]

export function CuratedRoadmaps() {
  const [selectedTrack, setSelectedTrack] = useState<RoadmapTrack>(ROADMAPS[0])

  return (
    <section aria-labelledby="roadmaps-heading" className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0073E6] uppercase tracking-wider mb-1">
            <Compass className="w-3.5 h-3.5" />
            <span>CURATED LEARNING PATHWAYS</span>
          </div>
          <h2
            id="roadmaps-heading"
            className="text-2xl sm:text-[32px] font-bold font-sans text-[#112C4D] dark:text-white tracking-tight"
          >
            Structured engineering roadmaps. Tested by top tech recruiters.
          </h2>
        </div>
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0073E6] hover:underline"
        >
          <span>View All Roadmaps</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Track Selection Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {ROADMAPS.map((track) => {
          const isSelected = selectedTrack.id === track.id
          return (
            <button
              key={track.id}
              onClick={() => setSelectedTrack(track)}
              className={`p-4 rounded-[12px] text-left border transition-all cursor-pointer shadow-card hover:shadow-card-hover ${
                isSelected
                  ? "border-[#0073E6] bg-white dark:bg-[#111722]"
                  : "border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] hover:border-[#0073E6]/40"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                <span className="text-[#0073E6] font-semibold">{track.tag}</span>
                <div className="flex items-center gap-1 text-[#64748B]">
                  <Star className="w-3 h-3 fill-[#FFC700] text-[#FFC700]" />
                  <span className="text-[#1C1C1C] dark:text-white font-bold">{track.rating}</span>
                </div>
              </div>
              <h3 className="font-bold text-sm text-[#1C1C1C] dark:text-white font-sans">
                {track.title}
              </h3>
              <p className="text-xs text-[#555555] dark:text-[#94A3B8] mt-1 line-clamp-2">
                {track.subtitle}
              </p>
            </button>
          )
        })}
      </div>

      {/* Detailed Selected Track Milestone Showcase */}
      <div className="rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] p-6 sm:p-7 shadow-card">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Details */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#F2F8FE] text-[#0073E6] font-bold uppercase tracking-wider border border-[#DEEDFC]">
                ACTIVE ROADMAP BREAKDOWN
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1C1C1C] dark:text-white font-sans">
                {selectedTrack.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] dark:text-[#94A3B8] leading-relaxed">
                {selectedTrack.subtitle}
              </p>
            </div>

            {/* Stages Timeline */}
            <div className="space-y-3 font-mono text-xs">
              {selectedTrack.stages.map((stage, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-[8px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B]">
                  <div className="w-6 h-6 rounded-full bg-[#F2F8FE] dark:bg-[#0073E6]/20 border border-[#DEEDFC] dark:border-[#0073E6]/40 text-[#0073E6] flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1C1C1C] dark:text-white">
                      {stage.name}
                    </h4>
                    <p className="text-[#64748B] dark:text-[#94A3B8] text-[11px] mt-0.5 font-sans">
                      {stage.topics}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Capstone Project Proof */}
            <div className="p-3.5 rounded-[8px] bg-[#F2F8FE] dark:bg-[#0073E6]/10 border border-[#DEEDFC] dark:border-[#0073E6]/25 flex items-center gap-3">
              <Terminal className="w-5 h-5 text-[#0073E6] shrink-0" />
              <div className="text-xs">
                <span className="font-mono font-bold text-[#0073E6]">
                  Capstone Milestone:{" "}
                </span>
                <span className="text-[#1C1C1C] dark:text-white font-medium">
                  {selectedTrack.capstone}
                </span>
              </div>
            </div>
          </div>

          {/* Right Metrics & Quick Enroll */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-[12px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C1C1C] dark:text-white">
                Roadmap Telemetry
              </h4>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                  <span className="text-[#64748B]">Active Learners</span>
                  <span className="text-[#1C1C1C] dark:text-white font-bold">{selectedTrack.learners} engineers</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                  <span className="text-[#64748B]">Hands-On Problems</span>
                  <span className="text-[#1C1C1C] dark:text-white font-bold">{selectedTrack.problemCount}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                  <span className="text-[#64748B]">Structured Modules</span>
                  <span className="text-[#1C1C1C] dark:text-white font-bold">{selectedTrack.coursesCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#64748B]">Certificate of Mastery</span>
                  <span className="text-[#05C165] font-bold">Included ✓</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <Link
                href={selectedTrack.href}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[9px] bg-[#0073E6] hover:bg-[#005CB8] text-white font-semibold text-xs sm:text-sm transition-all shadow-card cursor-pointer"
              >
                <span>Enroll in Roadmap Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="text-center text-[11px] font-mono text-[#64748B]">
                Self-paced · Integrated In-Browser Compiler
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
