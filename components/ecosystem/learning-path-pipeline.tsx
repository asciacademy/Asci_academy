"use client"

import React, { useState } from "react"
import Link from "next/link"
import { CheckCircle2, Clock, BarChart2, FolderGit2, ShieldCheck, Award, ArrowRight, Sparkles } from "lucide-react"

export type RoleTrackId = "ai" | "ml" | "swe" | "data" | "backend"

interface PipelineStep {
  step: string
  title: string
  progress: number
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  estimatedTime: string
  projects: string
  prerequisites: string
}

const ROLE_TRACKS: Record<
  RoleTrackId,
  {
    roleTitle: string
    tagline: string
    targetSalary: string
    pipeline: PipelineStep[]
  }
> = {
  ai: {
    roleTitle: "AI ENGINEER",
    tagline: "Build production generative systems, vector RAG pipelines, and autonomous agent loops.",
    targetSalary: "₹18 - 28 LPA",
    pipeline: [
      { step: "01", title: "Python for Engineers", progress: 100, difficulty: "Beginner", estimatedTime: "12 hrs", projects: "CLI Task Runner", prerequisites: "None" },
      { step: "02", title: "Applied Mathematics", progress: 100, difficulty: "Beginner", estimatedTime: "10 hrs", projects: "Matrix Eigen Solver", prerequisites: "Python" },
      { step: "03", title: "Machine Learning Foundations", progress: 90, difficulty: "Intermediate", estimatedTime: "24 hrs", projects: "Predictive Churn Engine", prerequisites: "Math & Python" },
      { step: "04", title: "Deep Learning & PyTorch", progress: 80, difficulty: "Intermediate", estimatedTime: "28 hrs", projects: "Vision Classifier", prerequisites: "ML" },
      { step: "05", title: "LLM Mechanics & Embeddings", progress: 65, difficulty: "Advanced", estimatedTime: "20 hrs", projects: "Semantic Tokenizer", prerequisites: "Deep Learning" },
      { step: "06", title: "Production RAG Pipelines", progress: 40, difficulty: "Advanced", estimatedTime: "18 hrs", projects: "Enterprise Docs Search", prerequisites: "LLMs & Vector DB" },
      { step: "07", title: "Autonomous AI Agents & MCP", progress: 10, difficulty: "Advanced", estimatedTime: "22 hrs", projects: "Multi-Agent SWE Swarm", prerequisites: "RAG" },
      { step: "08", title: "Inference & Deployment", progress: 0, difficulty: "Advanced", estimatedTime: "16 hrs", projects: "FastAPI + vLLM Docker Cluster", prerequisites: "AI Agents" },
      { step: "09", title: "Production Capstone System", progress: 0, difficulty: "Advanced", estimatedTime: "30 hrs", projects: "Live Autonomous Sentry Agent", prerequisites: "All Modules" },
    ],
  },
  ml: {
    roleTitle: "ML ENGINEER",
    tagline: "Master feature stores, distributed training, model registry, and production ML pipelines.",
    targetSalary: "₹16 - 25 LPA",
    pipeline: [
      { step: "01", title: "Scientific Python (NumPy/Pandas)", progress: 100, difficulty: "Beginner", estimatedTime: "14 hrs", projects: "Data Wrangling Suite", prerequisites: "None" },
      { step: "02", title: "Linear Algebra & Calculus", progress: 95, difficulty: "Beginner", estimatedTime: "12 hrs", projects: "Gradient Descent Simulator", prerequisites: "Python" },
      { step: "03", title: "Supervised & Unsupervised ML", progress: 85, difficulty: "Intermediate", estimatedTime: "26 hrs", projects: "Customer Segmenter", prerequisites: "Math" },
      { step: "04", title: "Feature Engineering & Feast", progress: 50, difficulty: "Intermediate", estimatedTime: "16 hrs", projects: "Real-time Feature Store", prerequisites: "ML" },
      { step: "05", title: "Distributed Training with Ray", progress: 20, difficulty: "Advanced", estimatedTime: "22 hrs", projects: "Multi-GPU Distributed Trainer", prerequisites: "PyTorch" },
      { step: "06", title: "Model Monitoring & Drift Detection", progress: 0, difficulty: "Advanced", estimatedTime: "18 hrs", projects: "EvidentlyAI Drift Dashboard", prerequisites: "MLOps" },
      { step: "07", title: "Production ML Capstone", progress: 0, difficulty: "Advanced", estimatedTime: "32 hrs", projects: "Automated ML Pipeline", prerequisites: "All Modules" },
    ],
  },
  swe: {
    roleTitle: "SOFTWARE ENGINEER",
    tagline: "Design resilient systems, master complex DSA algorithms, and architect full-stack applications.",
    targetSalary: "₹15 - 24 LPA",
    pipeline: [
      { step: "01", title: "C++ & Modern Algorithms", progress: 100, difficulty: "Beginner", estimatedTime: "20 hrs", projects: "Memory Allocator", prerequisites: "None" },
      { step: "02", title: "Data Structures (A2Z DSA)", progress: 90, difficulty: "Intermediate", estimatedTime: "45 hrs", projects: "B-Tree Database Index", prerequisites: "C++" },
      { step: "03", title: "Object-Oriented Design & SOLID", progress: 80, difficulty: "Intermediate", estimatedTime: "16 hrs", projects: "Parking Lot & Chess Engine", prerequisites: "DSA" },
      { step: "04", title: "High-Performance Concurrency", progress: 45, difficulty: "Advanced", estimatedTime: "20 hrs", projects: "Lock-Free Threadpool", prerequisites: "OS / Threads" },
      { step: "05", title: "Full-Stack Architecture (Next.js)", progress: 30, difficulty: "Advanced", estimatedTime: "24 hrs", projects: "Collaborative Canvas App", prerequisites: "TypeScript" },
      { step: "06", title: "Distributed Systems Capstone", progress: 0, difficulty: "Advanced", estimatedTime: "35 hrs", projects: "Distributed Raft Consensus Log", prerequisites: "All Modules" },
    ],
  },
  data: {
    roleTitle: "DATA ENGINEER",
    tagline: "Stream millions of events, architect analytical warehouses, and manage robust pipelines.",
    targetSalary: "₹16 - 26 LPA",
    pipeline: [
      { step: "01", title: "SQL & Query Optimization", progress: 100, difficulty: "Beginner", estimatedTime: "15 hrs", projects: "Postgres Index Optimizer", prerequisites: "None" },
      { step: "02", title: "Data Modeling & Normalization", progress: 90, difficulty: "Beginner", estimatedTime: "12 hrs", projects: "Star Schema Warehouse", prerequisites: "SQL" },
      { step: "03", title: "Apache Spark & PySpark", progress: 60, difficulty: "Intermediate", estimatedTime: "28 hrs", projects: "Batch Processing Pipeline", prerequisites: "Python" },
      { step: "04", title: "Streaming with Apache Kafka", progress: 30, difficulty: "Advanced", estimatedTime: "22 hrs", projects: "Real-time Telemetry Consumer", prerequisites: "Distributed" },
      { step: "05", title: "Orchestration with Airflow", progress: 10, difficulty: "Advanced", estimatedTime: "18 hrs", projects: "Automated DAG ETL Engine", prerequisites: "Spark" },
      { step: "06", title: "Enterprise Data Lakehouse Capstone", progress: 0, difficulty: "Advanced", estimatedTime: "30 hrs", projects: "Delta Lake Medallion Engine", prerequisites: "All Modules" },
    ],
  },
  backend: {
    roleTitle: "BACKEND ENGINEER",
    tagline: "Build high-throughput REST & gRPC microservices, transactional databases, and scalable caches.",
    targetSalary: "₹16 - 25 LPA",
    pipeline: [
      { step: "01", title: "Go / Node.js Runtime Internals", progress: 100, difficulty: "Beginner", estimatedTime: "18 hrs", projects: "Custom HTTP/1.1 Server", prerequisites: "None" },
      { step: "02", title: "Relational DBs & ACID Isolation", progress: 85, difficulty: "Intermediate", estimatedTime: "16 hrs", projects: "Double-Entry Ledger Service", prerequisites: "SQL" },
      { step: "03", title: "gRPC & Protocol Buffers", progress: 70, difficulty: "Intermediate", estimatedTime: "14 hrs", projects: "Low-Latency Microservice RPC", prerequisites: "Go/Node" },
      { step: "04", title: "Caching Strategies & Redis", progress: 40, difficulty: "Advanced", estimatedTime: "12 hrs", projects: "Distributed Rate Limiter", prerequisites: "Databases" },
      { step: "05", title: "Event Sourcing & Message Queues", progress: 15, difficulty: "Advanced", estimatedTime: "20 hrs", projects: "Reliable Webhook Deliverer", prerequisites: "Microservices" },
      { step: "06", title: "High-Load Backend Capstone", progress: 0, difficulty: "Advanced", estimatedTime: "30 hrs", projects: "Flash Sale Ticket Engine", prerequisites: "All Modules" },
    ],
  },
}

export function LearningPathPipeline() {
  const [selectedRole, setSelectedRole] = useState<RoleTrackId>("ai")
  const currentTrack = ROLE_TRACKS[selectedRole]

  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-gray-50/50 dark:bg-[#0B0E14] border-t border-gray-200 dark:border-gray-800" data-purpose="learning-path-section">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Question */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] font-mono font-bold tracking-widest text-[#1C49C2] dark:text-[#0D6EFD] uppercase block mb-1">
            CAREER-FIRST DISCOVERY
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            What do you want to become?
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2">
            Select your target engineering profile. ASCI recommends an end-to-step verifiable curriculum pipeline directly calibrated with hiring partners.
          </p>
        </div>

        {/* Role Selector Buttons matching Section 6 */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {(["ai", "ml", "swe", "data", "backend"] as const).map((roleId) => {
            const track = ROLE_TRACKS[roleId]
            const isSelected = selectedRole === roleId

            return (
              <button
                key={roleId}
                onClick={() => setSelectedRole(roleId)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-bold tracking-wider transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#1C49C2] text-white shadow-md dark:bg-[#0D6EFD]"
                    : "bg-white dark:bg-[#151A24] text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700/80 hover:border-[#1C49C2] dark:hover:border-[#0D6EFD]"
                }`}
              >
                [ {track.roleTitle} ]
              </button>
            )
          })}
        </div>

        {/* Selected Role Overview Banner */}
        <div className="bg-white dark:bg-[#121620] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 sm:p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#1C49C2] dark:text-[#0D6EFD] uppercase">
                TARGET TRACK:
              </span>
              <span className="text-base sm:text-lg font-black text-gray-900 dark:text-white">
                {currentTrack.roleTitle}
              </span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 max-w-xl">
              {currentTrack.tagline}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-left md:text-right">
              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                VERIFIED PAY RANGE
              </span>
              <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                {currentTrack.targetSalary}
              </span>
            </div>

            <Link
              href={`/paths/${selectedRole === "ai" ? "ai-engineer" : "full-stack-developer"}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#0D6EFD] dark:hover:bg-[#D44F00] text-white transition-all shadow-sm"
            >
              <span>Enroll Full Track</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Step-by-Step Engineering Pipeline matching Section 7 */}
        <div className="relative">
          <div className="space-y-3">
            {currentTrack.pipeline.map((step, index) => (
              <div
                key={step.step}
                className="group relative flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 rounded-xl bg-white dark:bg-[#121620] border border-gray-200/90 dark:border-gray-800 hover:border-[#1C49C2] dark:hover:border-[#0D6EFD] transition-all"
              >
                {/* Step Number & Title */}
                <div className="flex items-center gap-3 min-w-[280px]">
                  <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    {step.step}
                  </span>
                  <div>
                    <h4 className="text-sm font-extrabold text-gray-900 dark:text-white group-hover:text-[#1C49C2] dark:group-hover:text-[#0D6EFD] transition-colors">
                      {step.title}
                    </h4>
                    <span className="text-[11px] text-gray-500 dark:text-gray-400">
                      Prerequisites: {step.prerequisites}
                    </span>
                  </div>
                </div>

                {/* Progress Bar & Telemetry */}
                <div className="flex-1 max-w-xs space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-gray-500">
                    <span>Progress</span>
                    <span className="font-mono text-gray-800 dark:text-gray-200">{step.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        step.progress === 100
                          ? "bg-emerald-500"
                          : step.progress > 0
                          ? "bg-[#1C49C2] dark:bg-[#0D6EFD]"
                          : "bg-transparent"
                      }`}
                      style={{ width: `${step.progress}%` }}
                    />
                  </div>
                </div>

                {/* Metadata Pills */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 dark:text-gray-300">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>{step.estimatedTime}</span>
                  </span>

                  <span className="flex items-center gap-1 font-medium">
                    <BarChart2 className="w-3.5 h-3.5 text-gray-400" />
                    <span
                      className={
                        step.difficulty === "Beginner"
                          ? "text-emerald-600"
                          : step.difficulty === "Intermediate"
                          ? "text-amber-600"
                          : "text-purple-600"
                      }
                    >
                      {step.difficulty}
                    </span>
                  </span>

                  <span className="flex items-center gap-1 font-medium bg-gray-100 dark:bg-gray-800/80 px-2 py-0.5 rounded text-[11px]">
                    <FolderGit2 className="w-3.5 h-3.5 text-gray-500" />
                    <span className="truncate max-w-[150px]">{step.projects}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Final Credential Milestone */}
          <div className="mt-4 p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-blue-500/10 border-2 border-dashed border-amber-500/40 dark:border-amber-400/30 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider block">
                  CAPSTONE COMPLETION PROOF
                </span>
                <h4 className="text-base font-extrabold text-gray-900 dark:text-white">
                  🏆 Verified ASCI {currentTrack.roleTitle} Credential
                </h4>
              </div>
            </div>

            <Link
              href="/certificates"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-gray-950 shadow-sm transition-all shrink-0"
            >
              View Credential Spec →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
