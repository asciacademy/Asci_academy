"use client"

import React, { useState } from "react"
import Link from "next/link"

const CODE_PREVIEWS: Record<string, string> = {
  python: `class DistributedConsensus:
    """Raft Leader Election & O(1) Heartbeat"""
    def __init__(self, node_id: str, peers: list[str]):
        self.node_id = node_id
        self.peers = peers
        self.term = 0
        self.state = "FOLLOWER"

    async def broadcast_heartbeat(self) -> bool:
        # Verified across 5 distributed cluster replicas
        return await quorum_ack(self.peers, timeout_ms=14)`,
  java: `public class MemoryAllocator {
    // Lock-free slab allocator guaranteeing zero fragmentation
    private final AtomicReference<SlabBlock> head;

    public MemoryAllocator(int poolSize) {
        this.head = new AtomicReference<>(new SlabBlock(poolSize));
    }

    public MemorySegment allocate(int bytes) {
        return head.updateAndGet(b -> b.claim(bytes)).segment();
    }
}`,
  ts: `interface AgentPipeline<T> {
  streamReasoning: (prompt: string) => AsyncIterable<T>;
  verifySocraticProof: (code: string) => Promise<DiagnosticReport>;
}

export const axelMentor: AgentPipeline<TokenStream> = {
  streamReasoning: async function* (prompt) {
    yield* executeSocraticKinematics(prompt);
  }
};`
}

export function StitchLandingHero() {
  const [selectedLang, setSelectedLang] = useState<"python" | "java" | "ts">("python")
  const [runStatus, setRunStatus] = useState<"idle" | "running" | "done">("idle")
  const [activeDomain, setActiveDomain] = useState("Distributed Systems")

  const handleRunDiagnostic = () => {
    setRunStatus("running")
    setTimeout(() => {
      setRunStatus("done")
    }, 1200)
  }

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      {/* Background Radial Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/10 dark:bg-primary/20 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-secondary-container/20 dark:bg-secondary-container/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-tertiary/10 dark:bg-tertiary/15 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            {/* Superbadge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container-lowest dark:bg-card border border-outline-variant/30 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-bold text-on-surface">ASCI Talent &amp; Learning Operating System</span>
              <span className="px-2 py-0.2 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-extrabold font-mono">
                2026 EDITION
              </span>
            </div>

            {/* Massive Editorial Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-on-surface tracking-tight leading-[1.1] sm:leading-[1.1]">
              Where Algorithmic Rigor Meets{" "}
              <span className="bg-gradient-to-r from-primary via-primary-container to-surface-tint bg-clip-text text-transparent">
                Direct Industry Placement.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Master enterprise computer science foundations, solve algorithmic challenges in real-time sandboxes with Axel AI, compete in national hackathons, and graduate with on-chain verifiable diplomas.
            </p>

            {/* Domain Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-on-surface-variant">Core Disciplines:</span>
              {[
                "Distributed Systems",
                "Autonomous AI Agents",
                "DSA & High-Throughput",
                "Cloud & Edge Infra",
                "Next.js Full-Stack",
              ].map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setActiveDomain(domain)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeDomain === domain
                      ? "bg-primary text-white shadow-xs"
                      : "bg-surface-container-low dark:bg-muted text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                href="/courses"
                className="px-7 py-3 rounded-full bg-primary-container hover:bg-primary text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Explore 47+ Curricula Free</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>

              <Link
                href="/axel"
                className="px-6 py-3 rounded-full bg-surface-container-lowest dark:bg-card hover:bg-surface-container text-on-surface text-xs sm:text-sm font-bold transition-all shadow-xs border border-outline-variant/30 flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px] text-primary">smart_toy</span>
                <span>Launch Axel AI Demo</span>
              </Link>
            </div>

            {/* Social Proof & Trust Badges */}
            <div className="flex items-center gap-6 pt-4 border-t border-outline-variant/20 flex-wrap text-xs text-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-tertiary">verified</span>
                <span className="font-semibold text-on-surface">ISO/IEC 17024 Accredited</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-secondary">stars</span>
                <span className="font-semibold text-on-surface">28,450+ Active Students</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary">school</span>
                <span className="font-semibold text-on-surface">IITs, BITS &amp; Global Cohorts</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Sandbox Terminal Mockup (5 cols) */}
          <div className="lg:col-span-5 relative">
            {/* Floating Glassmorphic Pill 1: Top 5% Percentile */}
            <div className="absolute -top-4 -left-4 z-20 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/90 dark:bg-card/90 backdrop-blur-xl shadow-lg border border-outline-variant/30 flex items-center gap-2 animate-bounce duration-1000">
              <span className="material-symbols-outlined text-[18px] text-tertiary">check_circle</span>
              <span className="text-xs font-bold text-on-surface">Verified Top 5% Talent Badge</span>
              <span className="text-[10px] px-2 py-0.2 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-bold">
                FAST-TRACK
              </span>
            </div>

            {/* Floating Glassmorphic Pill 2: On-Chain Hash */}
            <div className="absolute -bottom-4 -right-4 z-20 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/90 dark:bg-card/90 backdrop-blur-xl shadow-lg border border-outline-variant/30 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-primary">security</span>
              <span className="font-mono text-[11px] text-on-surface font-bold">
                GRV-ASCI-2026-X89F2A1B
              </span>
              <span className="w-2 h-2 rounded-full bg-tertiary"></span>
            </div>

            {/* Sandbox Container Card */}
            <div className="bg-surface-container-lowest dark:bg-card rounded-2xl shadow-xl border border-outline-variant/40 p-5 overflow-hidden flex flex-col gap-3">
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-error/70"></div>
                  <div className="w-3 h-3 rounded-full bg-secondary-container"></div>
                  <div className="w-3 h-3 rounded-full bg-tertiary-fixed"></div>
                  <span className="font-mono text-xs text-on-surface-variant ml-2 font-medium">
                    diagnostic_runner.sh
                  </span>
                </div>

                {/* Language Switcher */}
                <div className="flex items-center gap-1 bg-surface-container-low dark:bg-muted p-0.5 rounded-full text-[11px]">
                  {(["python", "java", "ts"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLang(lang)}
                      className={`px-2.5 py-0.5 rounded-full font-bold uppercase transition-all ${
                        selectedLang === lang
                          ? "bg-surface-container-lowest dark:bg-background text-on-surface shadow-2xs"
                          : "text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Code Editor Window */}
              <div className="relative font-mono text-xs p-3.5 rounded-xl bg-surface-container-low dark:bg-muted/60 text-on-surface overflow-x-auto min-h-[210px] leading-relaxed">
                <pre className="text-[12px] font-medium leading-relaxed">
                  <code>{CODE_PREVIEWS[selectedLang]}</code>
                </pre>
              </div>

              {/* Diagnostic Terminal Output / Action Bar */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-tertiary">terminal</span>
                  <span className="font-mono text-[11px] text-on-surface-variant">
                    {runStatus === "idle" && "Ready for sandboxed verification"}
                    {runStatus === "running" && "Compiling and running 3 test suites..."}
                    {runStatus === "done" && "Passed 3/3 Testcases • Latency: 14ms"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleRunDiagnostic}
                  disabled={runStatus === "running"}
                  className="px-4 py-1.5 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <span className={`material-symbols-outlined text-[15px] ${runStatus === "running" ? "animate-spin" : ""}`}>
                    {runStatus === "running" ? "progress_activity" : "play_arrow"}
                  </span>
                  <span>{runStatus === "running" ? "Testing..." : "Run Testcases"}</span>
                </button>
              </div>

              {/* Performance Telemetry Strip */}
              {runStatus === "done" && (
                <div className="p-2.5 rounded-xl bg-tertiary-fixed/30 border border-tertiary/20 flex items-center justify-between text-xs animate-in fade-in duration-300">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-tertiary font-bold">bolt</span>
                    <span className="font-bold text-on-surface">Time: O(log N) • Memory: O(1)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-tertiary text-white font-mono text-[10px] font-bold">
                    +150 XP AWARDED
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
