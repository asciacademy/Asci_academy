"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Video,
  Mic,
  MicOff,
  Monitor,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Code2,
  Users,
  Play,
  RotateCcw,
  Lightbulb,
  Terminal,
} from "lucide-react"

export function LiveMentorStageVisual() {
  const [isAudioActive, setIsAudioActive] = useState(true)
  const [activeStep, setActiveStep] = useState(1)
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev % 3) + 1)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-[16px] border border-border/80 dark:border-white/10 bg-[#0B0E14] text-slate-100 shadow-2xl overflow-hidden font-mono text-xs">
      {/* Top Stage Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-white/[0.04] border-b border-white/10 text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-bold text-slate-200">Live 1-on-1 Studio • Active Pair Programming Room</span>
        </div>

        <div className="flex items-center gap-2 text-[10px]">
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>HD Low-Latency Stream</span>
          </span>
          <span className="text-slate-400">Room #ASCI-8492</span>
        </div>
      </div>

      {/* Main Split Stage: Video & Live Synced Code Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        {/* Left: Video Room Simulation (5 cols) */}
        <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col justify-between space-y-4 bg-gradient-to-b from-[#0F141E] to-[#0B0E14]">
          {/* Mentor Stream Box */}
          <div className="relative rounded-[12px] border border-white/10 bg-white/[0.03] p-3.5 space-y-3 overflow-hidden shadow-inner">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0D6EFD] to-[#38BDF8] text-white font-bold flex items-center justify-center text-xs shadow-md">
                    AV
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0B0E14]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>Arjun Verma</span>
                    <span className="px-1.5 py-0.2 rounded text-[9px] bg-[#0D6EFD]/20 text-[#38BDF8] border border-[#0D6EFD]/40 font-semibold">
                      Mentor
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400">Senior AI Architect (Ex-Razorpay)</div>
                </div>
              </div>

              {/* Animated Audio Waveform */}
              <div className="flex items-center gap-1 h-5 px-2 py-1 rounded bg-black/40 border border-white/5">
                {[12, 18, 8, 22, 14, 19, 10].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{
                      height: isAudioActive ? [h * 0.4, h, h * 0.5] : 3,
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8 + i * 0.15,
                      ease: "easeInOut",
                    }}
                    className="w-1 bg-[#38BDF8] rounded-full"
                    style={{ height: h }}
                  />
                ))}
              </div>
            </div>

            {/* Mentor Speech Subtitle Pill */}
            <div className="p-2.5 rounded-[8px] bg-white/[0.05] border border-white/10 text-[10px] text-slate-300 leading-relaxed">
              <span className="text-[#38BDF8] font-bold">Arjun: </span>
              {activeStep === 1 &&
                "Notice how we define the StateGraph reducer here. It prevents parallel tool calls from overwriting state."}
              {activeStep === 2 &&
                "Now watch line 18: when we inject the MCP tool schema, the LLM will ground its citations with 0 hallucination."}
              {activeStep === 3 &&
                "Brilliant! Run the test suite now. Look at that sub-40ms execution response."}
            </div>
          </div>

          {/* Student Screen Box */}
          <div className="relative rounded-[12px] border border-white/10 bg-white/[0.02] p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-[10px]">
                  AC
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200">Alex Chen (You)</div>
                  <div className="text-[9px] text-slate-400">B.Tech 3rd Year • Cohort 12</div>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                <Monitor className="w-3.5 h-3.5" />
                <span>Screen Sharing</span>
              </div>
            </div>
          </div>

          {/* Interactive Action Controls */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              onClick={() => setIsAudioActive(!isAudioActive)}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                isAudioActive
                  ? "bg-white/10 border-white/20 text-white hover:bg-white/20"
                  : "bg-rose-500/20 border-rose-500/40 text-rose-300"
              }`}
              title={isAudioActive ? "Mute Mentor Voice" : "Unmute Mentor Voice"}
            >
              {isAudioActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setActiveStep((prev) => (prev % 3) + 1)}
              className="px-3 py-1.5 rounded-full bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white text-[11px] font-semibold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next Review Point</span>
            </button>
          </div>
        </div>

        {/* Right: Live Synchronized Code Editor with Mentor Annotations (7 cols) */}
        <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col justify-between space-y-3 bg-[#0B0E14]">
          {/* File Tab */}
          <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[10px] text-slate-400">
            <div className="flex items-center gap-2">
              <Code2 className="w-3.5 h-3.5 text-[#0D6EFD]" />
              <span className="text-slate-300 font-bold">src/agents/state_reducer.py</span>
              <span className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20">
                Synced (0ms delay)
              </span>
            </div>
            <span className="text-slate-500 font-mono">Python 3.12</span>
          </div>

          {/* Code Body with Synchronized Highlights */}
          <div className="space-y-1 text-[11px] leading-relaxed font-mono">
            <div className="text-slate-500">1  # Collaborative Pair Programming Session</div>
            <div className="text-slate-500">2  from typing import Annotated, TypedDict</div>
            <div className="text-slate-500">3  from langgraph.graph import StateGraph, START, END</div>
            <div className="text-slate-500">4  </div>
            <div className="text-slate-300">5  class <span className="text-purple-400">ResearchState</span>(TypedDict):</div>
            <div className="text-slate-300">6      query: str</div>
            <div className="text-slate-300">7      documents: Annotated[list[str], append_reducer]</div>
            <div className="text-slate-500">8  </div>

            {/* Line with Mentor Callout Bubble */}
            <motion.div
              animate={{
                backgroundColor: activeStep === 1 ? "rgba(0, 115, 230, 0.18)" : "transparent",
              }}
              className="p-1 rounded transition-colors"
            >
              <div className="text-sky-300">9      test_passes: bool</div>
              {activeStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1.5 ml-4 p-2 rounded-[6px] bg-[#0D6EFD]/25 border border-[#0D6EFD]/60 text-white text-[10px] flex items-start gap-1.5 shadow-md"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#38BDF8]">Mentor Annotation: </span>
                    <span>Use boolean gate assertions here so the verifier node halts rogue agent loops.</span>
                  </div>
                </motion.div>
              )}
            </motion.div>

            <div className="text-slate-300">10 </div>
            <div className="text-slate-300">11 def <span className="text-blue-400">synthesize_insights</span>(state: ResearchState):</div>

            <motion.div
              animate={{
                backgroundColor: activeStep === 2 ? "rgba(168, 85, 247, 0.18)" : "transparent",
              }}
              className="p-1 rounded transition-colors"
            >
              <div className="text-purple-300">12     rag_hits = vector_db.hybrid_search(state[&quot;query&quot;])</div>
              {activeStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1.5 ml-4 p-2 rounded-[6px] bg-purple-500/25 border border-purple-500/60 text-white text-[10px] flex items-start gap-1.5 shadow-md"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-purple-300">Code Optimization: </span>
                    <span>Hybrid search (Dense + BM25) boosted retrieval precision from 71% to 94.6%.</span>
                  </div>
                </motion.div>
              )}
            </motion.div>

            <motion.div
              animate={{
                backgroundColor: activeStep === 3 ? "rgba(16, 185, 129, 0.18)" : "transparent",
              }}
              className="p-1 rounded transition-colors"
            >
              <div className="text-emerald-300">{"13     return {'documents': [hit.text for hit in rag_hits]}"}</div>
              {activeStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1.5 ml-4 p-2 rounded-[6px] bg-emerald-500/25 border border-emerald-500/60 text-white text-[10px] flex items-start gap-1.5 shadow-md"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-emerald-300">Mentor Approved: </span>
                    <span>Ready for production deployment. Clean, non-blocking asynchronous generator.</span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Bottom Live Feedback Bar */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Mentor Cursor: Line 13, Col 48</span>
            </span>

            <span className="text-slate-400 font-mono">
              Live Mentorship Session • Interactive Demo
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
