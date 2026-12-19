"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bot,
  Brain,
  Zap,
  Globe,
  TrendingUp,
  Cpu,
  Layers,
  Database,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
  Server,
  Activity,
  GitBranch,
} from "lucide-react"

interface HeroDomainVisualizerProps {
  domainId: string
}

export function HeroDomainVisualizer({ domainId }: HeroDomainVisualizerProps) {
  const [isSimulating, setIsSimulating] = useState(false)
  const [activeStep, setActiveStep] = useState(0)

  const triggerSimulation = () => {
    if (isSimulating) return
    setIsSimulating(true)
    setActiveStep(1)

    const timer1 = setTimeout(() => setActiveStep(2), 1200)
    const timer2 = setTimeout(() => setActiveStep(3), 2400)
    const timer3 = setTimeout(() => {
      setActiveStep(4)
      setIsSimulating(false)
    }, 3600)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }

  return (
    <div className="relative w-full h-full min-h-[300px] flex flex-col justify-between p-4 sm:p-5 rounded-[12px] bg-[#0B0E14] border border-white/10 text-white font-mono select-none overflow-hidden">
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #38BDF8 1px, transparent 0)`,
          backgroundSize: "20px 20px",
        }}
      />

      {/* Top Header with Live Status & Run Button */}
      <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0D6EFD] animate-pulse" />
          <span className="text-slate-300 font-bold uppercase tracking-wider text-[11px]">
            {domainId === "agents" && "Multi-Agent Topology Simulator"}
            {domainId === "aiml" && "Neural Tensor & RAG Pipeline"}
            {domainId === "automations" && "Event-Driven Automation Mesh"}
            {domainId === "appdev" && "Full-Stack AI Architecture"}
            {domainId === "growth" && "Programmatic SEO Engine"}
          </span>
        </div>

        <button
          onClick={triggerSimulation}
          disabled={isSimulating}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-[11px] font-semibold transition-all cursor-pointer ${
            isSimulating
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
              : "bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white shadow-xs active:scale-95"
          }`}
        >
          {isSimulating ? (
            <>
              <Activity className="w-3 h-3 animate-spin text-amber-400" />
              <span>Simulating...</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3 fill-current" />
              <span>Run Motion Sim</span>
            </>
          )}
        </button>
      </div>

      {/* Center Dynamic Visualizer Content per Domain */}
      <div className="relative z-10 my-auto py-4">
        {/* DOMAIN 1: AI AGENTS */}
        {domainId === "agents" && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
              {/* Agent Node 1: Supervisor */}
              <motion.div
                animate={{
                  borderColor: activeStep === 1 ? "#38BDF8" : "rgba(255,255,255,0.12)",
                  backgroundColor: activeStep === 1 ? "rgba(0, 115, 230, 0.15)" : "rgba(255,255,255,0.03)",
                  scale: activeStep === 1 ? 1.03 : 1,
                }}
                className="p-3 rounded-[10px] border transition-all"
              >
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-[#0D6EFD]/20 border border-[#0D6EFD]/40 flex items-center justify-center text-[#38BDF8]">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="text-[11px] font-bold text-slate-200">Planner Agent</div>
                <div className="text-[9px] text-slate-400 mt-0.5">LangGraph Core</div>
              </motion.div>

              {/* Agent Node 2: Tool Worker */}
              <motion.div
                animate={{
                  borderColor: activeStep === 2 ? "#38BDF8" : "rgba(255,255,255,0.12)",
                  backgroundColor: activeStep === 2 ? "rgba(0, 115, 230, 0.15)" : "rgba(255,255,255,0.03)",
                  scale: activeStep === 2 ? 1.03 : 1,
                }}
                className="p-3 rounded-[10px] border transition-all"
              >
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="text-[11px] font-bold text-slate-200">Tool Executor</div>
                <div className="text-[9px] text-slate-400 mt-0.5">MCP Protocol</div>
              </motion.div>

              {/* Agent Node 3: Verifier */}
              <motion.div
                animate={{
                  borderColor: activeStep >= 3 ? "#10B981" : "rgba(255,255,255,0.12)",
                  backgroundColor: activeStep >= 3 ? "rgba(16, 185, 129, 0.15)" : "rgba(255,255,255,0.03)",
                  scale: activeStep >= 3 ? 1.03 : 1,
                }}
                className="p-3 rounded-[10px] border transition-all"
              >
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="text-[11px] font-bold text-slate-200">Test Verifier</div>
                <div className="text-[9px] text-slate-400 mt-0.5">Sandbox Sandbox</div>
              </motion.div>
            </div>

            {/* Connecting Animated Energy Spline Line */}
            <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#0D6EFD] via-[#38BDF8] to-emerald-400 rounded-full"
                initial={{ width: "20%" }}
                animate={{
                  width:
                    activeStep === 0 ? "25%" : activeStep === 1 ? "45%" : activeStep === 2 ? "75%" : "100%",
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </div>
          </div>
        )}

        {/* DOMAIN 2: AI & MACHINE LEARNING */}
        {domainId === "aiml" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-center">
              <motion.div
                animate={{ scale: activeStep === 1 ? 1.05 : 1 }}
                className="flex-1 p-2.5 rounded-[10px] border border-purple-500/30 bg-purple-500/10"
              >
                <Brain className="w-4 h-4 mx-auto mb-1 text-purple-400" />
                <div className="text-[10px] font-bold">User Prompt</div>
                <div className="text-[8px] text-slate-400">Raw Input Vector</div>
              </motion.div>

              <ArrowRight className="w-3.5 h-3.5 text-purple-400/60 shrink-0" />

              <motion.div
                animate={{ scale: activeStep === 2 ? 1.05 : 1 }}
                className="flex-1 p-2.5 rounded-[10px] border border-blue-500/30 bg-blue-500/10"
              >
                <Layers className="w-4 h-4 mx-auto mb-1 text-blue-400" />
                <div className="text-[10px] font-bold">1536-D Embedding</div>
                <div className="text-[8px] text-slate-400">BGE-Large v1.5</div>
              </motion.div>

              <ArrowRight className="w-3.5 h-3.5 text-blue-400/60 shrink-0" />

              <motion.div
                animate={{ scale: activeStep >= 3 ? 1.05 : 1 }}
                className="flex-1 p-2.5 rounded-[10px] border border-emerald-500/30 bg-emerald-500/10"
              >
                <Database className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <div className="text-[10px] font-bold">Vector Search</div>
                <div className="text-[8px] text-emerald-400">Cosine 0.94 Match</div>
              </motion.div>
            </div>

            {/* Live Distance Tensor Visualization */}
            <div className="p-2.5 rounded-[8px] bg-white/[0.04] border border-white/10 flex items-center justify-between text-[10px]">
              <span className="text-slate-400">Semantic Proximity:</span>
              <span className="text-purple-300 font-bold">
                {activeStep >= 2 ? "d(query, chunk) = 0.042 (High Relevance)" : "Awaiting vectorization..."}
              </span>
            </div>
          </div>
        )}

        {/* DOMAIN 3: AI AUTOMATIONS */}
        {domainId === "automations" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="p-2.5 rounded-[8px] border border-amber-500/30 bg-amber-500/10 text-center flex-1">
                <Zap className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                <div className="text-[10px] font-bold text-amber-200">Webhook Trigger</div>
                <div className="text-[8px] text-slate-400">POST /api/leads</div>
              </div>

              <ArrowRight className="w-3.5 h-3.5 text-amber-400/60 shrink-0" />

              <div className="p-2.5 rounded-[8px] border border-sky-500/30 bg-sky-500/10 text-center flex-1">
                <Cpu className="w-4 h-4 mx-auto mb-1 text-sky-400" />
                <div className="text-[10px] font-bold text-sky-200">LLM Classifier</div>
                <div className="text-[8px] text-slate-400">GPT-4o Mini</div>
              </div>

              <ArrowRight className="w-3.5 h-3.5 text-sky-400/60 shrink-0" />

              <div className="p-2.5 rounded-[8px] border border-emerald-500/30 bg-emerald-500/10 text-center flex-1">
                <CheckCircle2 className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <div className="text-[10px] font-bold text-emerald-200">Multi-Dispatch</div>
                <div className="text-[8px] text-emerald-400">Slack + CRM Sync</div>
              </div>
            </div>

            <div className="p-2 rounded-[8px] bg-white/[0.04] border border-white/10 flex items-center justify-between text-[10px]">
              <span className="text-slate-400">Execution Runtime:</span>
              <span className="text-emerald-400 font-bold">240ms • 0 Manual Steps</span>
            </div>
          </div>
        )}

        {/* DOMAIN 4: WEB & APP DEV WITH AI */}
        {domainId === "appdev" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-[8px] border border-emerald-500/30 bg-emerald-500/10">
                <Globe className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <div className="text-[10px] font-bold">Next.js 15</div>
                <div className="text-[8px] text-slate-400">Server Components</div>
              </div>

              <div className="p-2.5 rounded-[8px] border border-blue-500/30 bg-blue-500/10">
                <Server className="w-4 h-4 mx-auto mb-1 text-blue-400" />
                <div className="text-[10px] font-bold">FastAPI / Node</div>
                <div className="text-[8px] text-slate-400">Async Microservice</div>
              </div>

              <div className="p-2.5 rounded-[8px] border border-purple-500/30 bg-purple-500/10">
                <Database className="w-4 h-4 mx-auto mb-1 text-purple-400" />
                <div className="text-[10px] font-bold">PostgreSQL</div>
                <div className="text-[8px] text-slate-400">Prisma / Drizzle</div>
              </div>
            </div>

            <div className="p-2 rounded-[8px] bg-white/[0.04] border border-white/10 flex items-center justify-between text-[10px]">
              <span className="text-slate-400">AI Tooling:</span>
              <span className="text-cyan-300 font-bold">Claude 3.7 + Cursor Workflows</span>
            </div>
          </div>
        )}

        {/* DOMAIN 5: AI DIGITAL MARKETING & GROWTH */}
        {domainId === "growth" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 text-center">
              <div className="flex-1 p-2 rounded-[8px] border border-rose-500/30 bg-rose-500/10">
                <TrendingUp className="w-4 h-4 mx-auto mb-1 text-rose-400" />
                <div className="text-[10px] font-bold">Geo Data</div>
                <div className="text-[8px] text-slate-400">500+ Target Cities</div>
              </div>

              <ArrowRight className="w-3.5 h-3.5 text-rose-400/60 shrink-0" />

              <div className="flex-1 p-2 rounded-[8px] border border-amber-500/30 bg-amber-500/10">
                <Sparkles className="w-4 h-4 mx-auto mb-1 text-amber-400" />
                <div className="text-[10px] font-bold">AI Synthesizer</div>
                <div className="text-[8px] text-slate-400">Dynamic Meta Tags</div>
              </div>

              <ArrowRight className="w-3.5 h-3.5 text-amber-400/60 shrink-0" />

              <div className="flex-1 p-2 rounded-[8px] border border-emerald-500/30 bg-emerald-500/10">
                <Globe className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                <div className="text-[10px] font-bold">Ranked Pages</div>
                <div className="text-[8px] text-emerald-300">Top 3 SERP</div>
              </div>
            </div>

            <div className="p-2 rounded-[8px] bg-white/[0.04] border border-white/10 flex items-center justify-between text-[10px]">
              <span className="text-slate-400">Programmatic Scale:</span>
              <span className="text-rose-400 font-bold">500 Pages in &lt; 2 Minutes</span>
            </div>
          </div>
        )}
      </div>

      {/* Live Simulation Step Logs */}
      <div className="relative z-10 pt-2.5 border-t border-white/10 text-[10px] flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-400 truncate mr-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-slate-300 truncate">
            {activeStep === 0 && "Ready. Click 'Run Motion Sim' to execute pipeline."}
            {activeStep === 1 && "Step 1/3: Dispatched payload to planner engine..."}
            {activeStep === 2 && "Step 2/3: Executing parallel vector retrieval..."}
            {activeStep === 3 && "Step 3/3: Validating assertions in secure sandbox..."}
            {activeStep === 4 && "Execution verified ✓ 100% test suite passing."}
          </span>
        </div>

        <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300 shrink-0 font-mono">
          Interactive
        </span>
      </div>
    </div>
  )
}
