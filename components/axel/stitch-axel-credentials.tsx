"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useAxel } from "@/context/axel-context"
import { useAuth } from "@/context/auth-context"

type AxelMood = "happy" | "focus" | "bug" | "celeb"

export function StitchAxelCredentials() {
  const { user, profile } = useAuth()
  const { messages, sendMessage, isThinking } = useAxel()
  const [mood, setMood] = useState<AxelMood>("happy")
  const [viewMode, setViewMode] = useState<"mesh" | "telemetry">("mesh")
  const [inputText, setInputText] = useState("")
  const [copiedHash, setCopiedHash] = useState(false)
  const [simulationRunning, setSimulationRunning] = useState(false)

  const candidateName = profile?.displayName || (user as any)?.name || user?.user_metadata?.full_name || "Arjun Mehta"
  const candidateId = profile?.studentId || "ASCI-8921"
  const xpCount = profile?.xp || 2450

  const handleMoodSelect = (newMood: AxelMood) => {
    setMood(newMood)
  }

  const handlePromptSimulate = (promptType: "eli10" | "diff" | "arch") => {
    if (promptType === "eli10") {
      sendMessage?.("Explain how stack frames work during recursive binary tree inversion like I am 10 years old.")
    } else if (promptType === "diff") {
      sendMessage?.("Analyze this recursive binary tree inversion for stack memory overflow and generate an iterative O(1) space diff.")
    } else if (promptType === "arch") {
      sendMessage?.("Create a 30-minute high-yield study plan for CS302 OS Kernel Threading before tonight's 18:30 IST session.")
    }
  }

  const handleTriggerSimulation = () => {
    setSimulationRunning(true)
    setTimeout(() => {
      setSimulationRunning(false)
      setMood("celeb")
    }, 2000)
  }

  const handleCopyHash = () => {
    navigator.clipboard.writeText("GRV-ASCI-2026-X89F2A1B")
    setCopiedHash(true)
    setTimeout(() => setCopiedHash(false), 2500)
  }

  return (
    <div className="flex flex-col w-full pb-16 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Axel Engine v4.2 • Neural Mentor Active
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
              Specialist Tier
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-on-surface tracking-tight">
            Axel AI Studio &amp; Verifiable Credentials
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl mt-1 leading-relaxed">
            Real-time Socratic algorithmic guidance powered by Axel R4X robotics core, paired with instant on-chain verifiable engineering diplomas.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-auto flex-wrap">
          <Link
            href="/certificates"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface shadow-xs hover:bg-surface-container transition-colors text-xs font-semibold border border-outline-variant/30"
          >
            <span className="material-symbols-outlined text-[18px] text-tertiary">verified</span>
            <span>Audit Ledger</span>
          </Link>
          <button
            onClick={handleTriggerSimulation}
            disabled={simulationRunning}
            type="button"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-primary-container text-on-primary-container shadow-xs hover:bg-primary transition-all text-xs font-semibold cursor-pointer"
          >
            <span className={`material-symbols-outlined text-[18px] ${simulationRunning ? "animate-spin" : ""}`}>
              {simulationRunning ? "progress_activity" : "bolt"}
            </span>
            <span>{simulationRunning ? "Simulating Mesh..." : "Trigger Simulation"}</span>
          </button>
        </div>
      </div>

      {/* Grid: 7 Col Embodied Core + 5 Col Economy */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Embodied Core & Dialogue (7 Cols) */}
        <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-card rounded-2xl shadow-xs border border-outline-variant/30 p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none"></div>

          <div>
            {/* Core Card Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline-variant/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary shadow-xs">
                  <span className="material-symbols-outlined text-[24px]">smart_toy</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-bold text-on-surface">Axel R4X Embodied Core</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary mr-1 animate-ping"></span> Live 60fps
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant font-mono">spline://axel-r4x-armature.v3.wireframe</p>
                </div>
              </div>

              {/* View Switcher */}
              <div className="flex items-center gap-1 bg-surface-container-low dark:bg-muted p-1 rounded-full text-xs">
                <button
                  type="button"
                  onClick={() => setViewMode("mesh")}
                  className={`px-3 py-1 rounded-full font-semibold transition-all ${
                    viewMode === "mesh"
                      ? "bg-surface-container-lowest dark:bg-background text-on-surface shadow-xs"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  3D Mesh
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("telemetry")}
                  className={`px-3 py-1 rounded-full font-semibold transition-all ${
                    viewMode === "telemetry"
                      ? "bg-surface-container-lowest dark:bg-background text-on-surface shadow-xs"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Telemetry
                </button>
              </div>
            </div>

            {/* Interactive Robot Screen / Eye Matrix Canvas */}
            <div className="relative w-full h-80 rounded-2xl bg-gradient-to-b from-surface-container-low to-surface-container dark:from-muted/40 dark:to-muted/80 flex flex-col items-center justify-center overflow-hidden border border-outline-variant/30">
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: "radial-gradient(#005bb8 1px, transparent 1px)",
                  backgroundSize: "20px 20px"
                }}
              ></div>

              {/* Animated Robot Face with SVG */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="relative">
                  <div
                    className={`absolute -inset-4 rounded-full blur-xl transition-all duration-500 ${
                      mood === "happy"
                        ? "bg-secondary-container/40"
                        : mood === "focus"
                        ? "bg-primary/30"
                        : mood === "bug"
                        ? "bg-error/30"
                        : "bg-tertiary/40"
                    }`}
                  ></div>

                  <div className="relative w-36 h-36 rounded-full bg-surface-container-lowest dark:bg-card shadow-md flex items-center justify-center p-2 border border-outline-variant/20">
                    <svg
                      className={`w-24 h-24 transition-all duration-300 ${
                        mood === "happy"
                          ? "text-secondary"
                          : mood === "focus"
                          ? "text-primary"
                          : mood === "bug"
                          ? "text-error"
                          : "text-tertiary"
                      }`}
                      fill="none"
                      viewBox="0 0 100 100"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect fill="currentColor" fillOpacity="0.1" height="50" rx="16" width="70" x="15" y="25" />
                      <rect height="40" rx="12" stroke="currentColor" strokeWidth="4" width="60" x="20" y="30" />
                      
                      {/* Left Eye */}
                      {mood === "bug" ? (
                        <path d="M33 46L43 56M43 46L33 56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      ) : (
                        <circle
                          cx="38"
                          cy="50"
                          fill="currentColor"
                          r={mood === "focus" ? 5 : 7}
                          className="transition-all duration-300"
                        />
                      )}

                      {/* Right Eye */}
                      {mood === "bug" ? (
                        <path d="M57 46L67 56M67 46L57 56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      ) : (
                        <circle
                          cx="62"
                          cy="50"
                          fill="currentColor"
                          r={mood === "focus" ? 5 : 7}
                          className="transition-all duration-300"
                        />
                      )}

                      {/* Mouth */}
                      {mood === "happy" && (
                        <path d="M42 60 Q50 66 58 60" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
                      )}
                      {mood === "focus" && (
                        <line x1="44" y1="62" x2="56" y2="62" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
                      )}
                      {mood === "bug" && (
                        <path d="M42 63 Q50 57 58 63" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
                      )}
                      {mood === "celeb" && (
                        <path d="M40 58 Q50 68 60 58" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
                      )}

                      {/* Antenna */}
                      <circle cx="50" cy="18" fill="currentColor" r="4" />
                      <path d="M50 18V28" stroke="currentColor" strokeWidth="3" />
                    </svg>
                  </div>

                  {/* Mood Emoticon Badge */}
                  <span className="absolute -top-1 -right-1 text-lg bg-surface-container-lowest dark:bg-card shadow-sm rounded-full w-8 h-8 flex items-center justify-center border border-outline-variant/30">
                    {mood === "happy" ? "⚡" : mood === "focus" ? "🔍" : mood === "bug" ? "🚨" : "🎉"}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 bg-surface-container-lowest/90 dark:bg-card/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-xs border border-outline-variant/20">
                  <span className="material-symbols-outlined text-[16px] text-primary animate-spin">memory</span>
                  <span className="font-mono text-xs text-on-surface">
                    {mood === "happy" && "Kinematics: Stable • Socratic Core Synced"}
                    {mood === "focus" && "Analyzing Recursive Stack Depth (O(H))"}
                    {mood === "bug" && "Alert: Potential Null Pointer Exception Detected"}
                    {mood === "celeb" && "100% Testcases Passed • Zero Leak Verified"}
                  </span>
                </div>
              </div>

              {/* Status footer bar */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-on-surface-variant font-mono text-[11px] bg-surface-container-lowest/95 dark:bg-card/95 px-3 py-1.5 rounded-lg border border-outline-variant/20 shadow-xs">
                <span>ROT: [0.12, -0.45, 0.88]</span>
                <span className="text-tertiary font-semibold">LATENCY: 14ms</span>
                <span>MEM: 184MB</span>
              </div>
            </div>

            {/* Emotion State Emulator Controls */}
            <div className="mt-4">
              <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
                Emotion State Emulator
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => handleMoodSelect("happy")}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all ${
                    mood === "happy"
                      ? "bg-secondary-container text-on-secondary-container shadow-xs scale-[1.02]"
                      : "bg-surface-container-low dark:bg-muted text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  <span>Happy (7d)</span>
                  <span>⚡</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleMoodSelect("focus")}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all ${
                    mood === "focus"
                      ? "bg-primary-container text-on-primary-container shadow-xs scale-[1.02]"
                      : "bg-surface-container-low dark:bg-muted text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  <span>Socratic Focus</span>
                  <span>🔍</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleMoodSelect("bug")}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all ${
                    mood === "bug"
                      ? "bg-error text-white shadow-xs scale-[1.02]"
                      : "bg-surface-container-low dark:bg-muted text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  <span>Bug Alert</span>
                  <span>🚨</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleMoodSelect("celeb")}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all ${
                    mood === "celeb"
                      ? "bg-tertiary-fixed text-on-tertiary-fixed shadow-xs scale-[1.02]"
                      : "bg-surface-container-low dark:bg-muted text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  <span>Passed 100%</span>
                  <span>🎉</span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Socratic Discourse Dispatch */}
          <div className="mt-6 pt-4 bg-surface-container-low dark:bg-muted/40 rounded-xl p-4 border border-outline-variant/30">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[18px] text-primary">forum</span>
              <span className="text-sm font-bold text-on-surface">Live Socratic Discourse</span>
              <span className="text-xs text-tertiary font-semibold ml-auto flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span> RamInspector Linked
              </span>
            </div>

            <div className="p-3 rounded-lg bg-surface-container-lowest dark:bg-card text-on-surface shadow-xs text-xs sm:text-sm leading-relaxed border border-outline-variant/20">
              <p className="text-on-surface-variant mb-1 text-xs font-bold">Axel R4X Mentorship Dispatch:</p>
              <p>
                &ldquo;Hey <span className="font-semibold text-primary">{candidateName}</span>! I noticed your recursive binary tree inversion creates <code className="font-mono text-xs px-1 py-0.5 rounded bg-surface-container dark:bg-muted text-on-surface">O(H)</code> stack depth. Want to see how RamInspector handles this in heap vs stack allocation before you submit to the compiler?&rdquo;
              </p>
            </div>

            {/* Quick Action Prompt Chips */}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handlePromptSimulate("eli10")}
                className="px-3 py-1 rounded-full bg-surface-container-lowest dark:bg-card text-on-surface hover:bg-primary-fixed hover:text-on-primary-fixed text-xs font-medium transition-colors flex items-center gap-1 shadow-2xs border border-outline-variant/20 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">child_care</span>
                <span>ELI10 Mode</span>
              </button>
              <button
                type="button"
                onClick={() => handlePromptSimulate("diff")}
                className="px-3 py-1 rounded-full bg-surface-container-lowest dark:bg-card text-on-surface hover:bg-primary-fixed hover:text-on-primary-fixed text-xs font-medium transition-colors flex items-center gap-1 shadow-2xs border border-outline-variant/20 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">difference</span>
                <span>Code Diff &amp; Leaks</span>
              </button>
              <button
                type="button"
                onClick={() => handlePromptSimulate("arch")}
                className="px-3 py-1 rounded-full bg-surface-container-lowest dark:bg-card text-on-surface hover:bg-primary-fixed hover:text-on-primary-fixed text-xs font-medium transition-colors flex items-center gap-1 shadow-2xs border border-outline-variant/20 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">calendar_clock</span>
                <span>30-Min Schedule</span>
              </button>
            </div>

            {/* Interactive Live Message Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!inputText.trim() || isThinking) return
                sendMessage?.(inputText.trim())
                setInputText("")
              }}
              className="mt-3 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask Axel for algorithmic hints or system design critique..."
                className="flex-1 px-3.5 py-1.5 rounded-full bg-surface-container-lowest dark:bg-card text-xs text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary-container border border-outline-variant/30"
              />
              <button
                type="submit"
                disabled={isThinking || !inputText.trim()}
                className="px-4 py-1.5 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold disabled:opacity-50 transition-colors flex items-center gap-1"
              >
                <span>Send</span>
                <span className="material-symbols-outlined text-[14px]">send</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: XP Economy, Streaks & Scheduler (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* XP Economy & Mastery Tier Card */}
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl shadow-xs border border-outline-variant/30 p-6 relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-outline-variant/20">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">military_tech</span>
                <span className="text-sm font-bold text-on-surface">XP Economy &amp; Mastery Tier</span>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container">
                {xpCount.toLocaleString()} XP Active
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xl font-extrabold text-on-surface">Specialist</span>
                <span className="text-xs text-on-surface-variant">Next: Architect (5,000 XP)</span>
              </div>

              <div className="w-full h-3 rounded-full bg-surface-container dark:bg-muted overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full transition-all duration-700"
                  style={{ width: `${Math.min(100, Math.round((xpCount / 5000) * 100))}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-xs text-on-surface-variant">
                <span>{xpCount.toLocaleString()} XP (49%)</span>
                <span>{(5000 - xpCount > 0 ? 5000 - xpCount : 0).toLocaleString()} XP remaining</span>
              </div>

              <div className="grid grid-cols-5 gap-1 pt-2 text-center text-[10px]">
                <div className="p-1 rounded bg-surface-container-low dark:bg-muted text-on-surface-variant">Initiate</div>
                <div className="p-1 rounded bg-surface-container-low dark:bg-muted text-on-surface-variant">Operative</div>
                <div className="p-1 rounded bg-primary-container text-on-primary-container font-bold shadow-2xs">Specialist</div>
                <div className="p-1 rounded bg-surface-container-low dark:bg-muted text-on-surface-variant opacity-60">Architect</div>
                <div className="p-1 rounded bg-surface-container-low dark:bg-muted text-on-surface-variant opacity-60">Titan</div>
              </div>
            </div>

            {/* Streak Acceleration Pathway */}
            <div className="mt-5 pt-4 border-t border-outline-variant/20">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider block mb-2">
                Streak Acceleration Pathway
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                <div className="flex flex-col items-center p-2 rounded-lg bg-surface-container-low dark:bg-muted text-center">
                  <span className="text-tertiary material-symbols-outlined text-[18px]">check_circle</span>
                  <span className="text-[10px] text-on-surface mt-1 font-semibold">Day 1</span>
                  <span className="text-[9px] text-on-surface-variant">Spark</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-lg bg-surface-container-low dark:bg-muted text-center">
                  <span className="text-tertiary material-symbols-outlined text-[18px]">check_circle</span>
                  <span className="text-[10px] text-on-surface mt-1 font-semibold">Day 3</span>
                  <span className="text-[9px] text-on-surface-variant">Habit</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-lg bg-secondary-container text-on-secondary-container text-center shadow-xs">
                  <span className="text-[16px]">🔥</span>
                  <span className="text-[10px] font-bold mt-1">Day 7</span>
                  <span className="text-[9px] font-semibold">Active</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-lg bg-surface-container dark:bg-muted text-center opacity-60">
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">lock</span>
                  <span className="text-[10px] text-on-surface-variant mt-1 font-semibold">Day 14</span>
                  <span className="text-[9px] text-on-surface-variant">Titan</span>
                </div>
                <div className="flex flex-col items-center p-2 rounded-lg bg-surface-container dark:bg-muted text-center opacity-60">
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">lock</span>
                  <span className="text-[10px] text-on-surface-variant mt-1 font-semibold">Day 100</span>
                  <span className="text-[9px] text-on-surface-variant">Immortal</span>
                </div>
              </div>
            </div>

            {/* XP Audit Ledger */}
            <div className="mt-5 pt-4 border-t border-outline-variant/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                  XP Audit Ledger
                </span>
                <button
                  type="button"
                  onClick={() => alert("XP Audit ledger CSV generated for current cohort.")}
                  className="text-xs text-primary font-semibold hover:underline cursor-pointer"
                >
                  Download CSV
                </button>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low dark:bg-muted/60">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-secondary-fixed flex items-center justify-center text-[10px] font-bold text-on-secondary-fixed">
                      POTD
                    </span>
                    <span className="text-xs text-on-surface font-medium">Problem of the Day #148 Solved</span>
                  </div>
                  <span className="text-xs text-tertiary font-bold">+150 XP</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low dark:bg-muted/60">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center text-[10px] font-bold text-on-primary-fixed">
                      MOD
                    </span>
                    <span className="text-xs text-on-surface font-medium">Lesson 4: Memory Allocator</span>
                  </div>
                  <span className="text-xs text-tertiary font-bold">+100 XP</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low dark:bg-muted/60">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-secondary-fixed flex items-center justify-center text-[10px] font-bold text-on-secondary-fixed">
                      GEN
                    </span>
                    <span className="text-xs text-on-surface font-medium">GenAI Hackathon Submission</span>
                  </div>
                  <span className="text-xs text-tertiary font-bold">+500 XP</span>
                </div>
              </div>
            </div>
          </div>

          {/* University Scheduler Matrix */}
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl shadow-xs border border-outline-variant/30 p-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-[22px]">hub</span>
              <span className="text-sm font-bold text-on-surface">University Scheduler Matrix</span>
            </div>
            <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
              Synchronized with 3rd Semester B.Tech timetable. Axel auto-allocates revision intervals prior to internal exams.
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low dark:bg-muted/60 border border-outline-variant/20">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-on-surface">CS302: OS Kernel Threading</p>
                  <p className="text-[11px] text-on-surface-variant">Today @ 18:30 IST • 30 mins remaining</p>
                </div>
                <button
                  type="button"
                  onClick={() => sendMessage?.("Let's begin revision on CS302 OS Kernel Threading concepts and mutex lock mechanisms.")}
                  className="px-3 py-1 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  Begin
                </button>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low dark:bg-muted/60 border border-outline-variant/20">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-on-surface">CS304: B-Tree Indexes in Storage</p>
                  <p className="text-[11px] text-on-surface-variant">Tomorrow @ 09:00 IST</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container dark:bg-muted text-on-surface-variant text-xs font-medium">
                  Queued
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section: Dual Verifiable Credential Engine & Diploma Card */}
      <section className="bg-surface-container-lowest dark:bg-card rounded-2xl shadow-xs border border-outline-variant/30 p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-outline-variant/20">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">verified_user</span>
                <span>SHA-256 Verified Ledger</span>
              </span>
              <span className="font-mono text-xs text-on-surface-variant">
                Network: Gravit-Chain-Mainnet
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-on-surface tracking-tight">
              Dual Verifiable Credential Engine
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
              Official institutional certificate issued jointly by Gravit Systems and ASCI Academy.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => alert("Credential added to LinkedIn Profile integration queue.")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-container text-white shadow-xs hover:bg-primary transition-all text-xs font-semibold cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">share</span>
              <span>Add to LinkedIn Profile</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low dark:bg-muted text-on-surface hover:bg-surface-container transition-all text-xs font-semibold border border-outline-variant/20 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Download PDF (Print)</span>
            </button>
            <button
              type="button"
              onClick={handleCopyHash}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low dark:bg-muted text-on-surface hover:bg-surface-container transition-all text-xs font-semibold border border-outline-variant/20 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-tertiary">
                {copiedHash ? "done" : "link"}
              </span>
              <span>{copiedHash ? "Hash Copied!" : "Verify On-Chain"}</span>
            </button>
          </div>
        </div>

        {/* The Gravit x ASCI Verifiable Diploma Card */}
        <div className="bg-gradient-to-br from-surface-container-lowest to-surface-container-low dark:from-muted/40 dark:to-muted/80 rounded-2xl p-6 sm:p-8 shadow-sm border border-outline-variant/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
            {/* Left Content of Certificate */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-primary">GRAVIT</span>
                  <span className="text-sm font-semibold text-on-surface-variant">×</span>
                  <span className="text-base sm:text-lg font-bold text-on-surface tracking-tight">ASCI ACADEMY</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container dark:bg-muted text-on-surface font-mono text-[11px] font-bold">
                  ISO/IEC 17024 COMPLIANT
                </span>
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider text-on-surface-variant font-bold block mb-1">
                  Honors Certification of Engineering Rigor
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-on-surface tracking-tight leading-snug">
                  Certified Distributed Systems &amp; Algorithmic Architect
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl leading-relaxed">
                  Conferred upon demonstrated mastery of high-throughput consensus, lock-free concurrency, and O(log N) optimal algorithms.
                </p>
              </div>

              {/* 3 Meta Blocks: Candidate, Executive Authority, Immutable ID */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <span className="text-xs text-on-surface-variant block font-medium">Recipient Candidate</span>
                  <span className="text-sm sm:text-base font-bold text-on-surface">{candidateName}</span>
                  <span className="text-xs text-tertiary block font-semibold">B.Tech Honors • Roll #{candidateId}</span>
                </div>
                <div>
                  <span className="text-xs text-on-surface-variant block font-medium">Executive Authority</span>
                  <span className="text-sm sm:text-base font-bold text-on-surface">C. Mokshagna Theja</span>
                  <span className="text-xs text-on-surface-variant block font-medium">Chief Executive Officer, Gravit</span>
                </div>
                <div>
                  <span className="text-xs text-on-surface-variant block font-medium">Immutable Identifier</span>
                  <span
                    onClick={handleCopyHash}
                    className="font-mono text-xs font-bold text-primary block select-all cursor-pointer hover:underline"
                    title="Click to copy hash"
                  >
                    GRV-ASCI-2026-X89F2A1B
                  </span>
                  <span className="text-xs text-tertiary block font-semibold">Block #18,924,102 (Confirmed)</span>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold shadow-2xs">
                  <span className="material-symbols-outlined text-[14px]">check</span> Top 5% Percentile
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container dark:bg-muted text-on-surface text-xs font-bold shadow-2xs">
                  <span className="material-symbols-outlined text-[14px]">verified</span> 30-Point Rigor Verified
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-bold shadow-2xs">
                  <span className="material-symbols-outlined text-[14px]">shield</span> Gravit Institutional Seal
                </span>
              </div>
            </div>

            {/* Right: Cryptographic QR Code Verification Tile */}
            <div className="flex flex-col items-center bg-surface-container-lowest dark:bg-card p-4 rounded-xl shadow-xs border border-outline-variant/30 self-center md:self-auto min-w-[190px]">
              <div className="w-32 h-32 bg-white rounded-lg p-2 flex items-center justify-center border border-outline-variant/20 shadow-2xs">
                <svg className="w-full h-full text-slate-900" fill="none" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
                  <rect fill="white" height="120" width="120" />
                  <rect fill="currentColor" height="30" width="30" x="10" y="10" />
                  <rect fill="white" height="20" width="20" x="15" y="15" />
                  <rect fill="currentColor" height="10" width="10" x="20" y="20" />
                  <rect fill="currentColor" height="30" width="30" x="80" y="10" />
                  <rect fill="white" height="20" width="20" x="85" y="15" />
                  <rect fill="currentColor" height="10" width="10" x="90" y="20" />
                  <rect fill="currentColor" height="30" width="30" x="10" y="80" />
                  <rect fill="white" height="20" width="20" x="15" y="85" />
                  <rect fill="currentColor" height="10" width="10" x="20" y="90" />
                  <circle cx="60" cy="30" fill="currentColor" r="4" />
                  <circle cx="70" cy="40" fill="currentColor" r="4" />
                  <rect fill="#0073e6" height="20" rx="3" width="20" x="50" y="50" />
                  <path d="M57 60L59 62L64 57" stroke="white" strokeLinecap="round" strokeWidth="2" />
                  <circle cx="30" cy="60" fill="currentColor" r="4" />
                  <circle cx="80" cy="70" fill="currentColor" r="4" />
                  <circle cx="95" cy="85" fill="currentColor" r="5" />
                  <circle cx="60" cy="90" fill="currentColor" r="4" />
                </svg>
              </div>
              <span className="font-mono text-[10px] text-on-surface-variant font-bold mt-2">
                SCAN TO VERIFY LEDGER
              </span>
              <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5">
                <span className="material-symbols-outlined text-[12px]">security</span>
                <span>Gravit Proof Engine</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
