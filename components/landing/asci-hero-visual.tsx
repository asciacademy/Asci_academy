"use client"

import React, { useState } from "react"
import {
  Radio,
  Users,
  Code2,
  GitPullRequest,
  CheckCircle2,
  Sparkles,
  Award,
  Terminal,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Bot,
  Play,
  RotateCw,
  Copy,
  Check,
  Activity,
  Layers,
  Cpu,
  Volume2,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/foundation/card"
import { Badge } from "@/components/foundation/badge"
import { Avatar } from "@/components/foundation/avatar"
import { ProgressIndicator } from "@/components/foundation/progress-indicator"
import { StatusIndicator } from "@/components/foundation/status-indicator"
import { cn } from "@/lib/utils"

type VisualTab = "studio" | "compiler" | "ai" | "capstone"

const COMPILER_SNIPPETS: Record<string, { filename: string; lang: string; code: string; output: string }> = {
  go: {
    filename: "event_bus.go",
    lang: "Go 1.22",
    code: `// Live Instructor Buffer Dispatch
func (b *EventBus) Dispatch(evt Event) error {
  select {
  case b.stream <- evt:
    return nil
  default:
    return ErrBufferOverflow // Non-blocking backpressure
  }
}`,
    output: `=== RUN   TestEventBus_Backpressure
--- PASS: TestEventBus_Backpressure (0.02s)
PASS: 10,000 evt/s dispatched • 0 allocs/op • Zero leaks`,
  },
  typescript: {
    filename: "stream-buffer.ts",
    lang: "TypeScript 5.4",
    code: `export class RingBuffer<T> {
  private head = 0;
  private tail = 0;
  constructor(private readonly capacity: number) {}

  push(item: T): boolean {
    if ((this.tail + 1) % this.capacity === this.head) return false;
    this.tail = (this.tail + 1) % this.capacity;
    return true;
  }
}`,
    output: `✓ RingBuffer.push handles capacity bounds [1.2ms]
✓ Zero GC pressure on 1M throughput [8.4ms]
Assertions: 14 passed • 100% test coverage`,
  },
  python: {
    filename: "rate_limiter.py",
    lang: "Python 3.12",
    code: `import time

class TokenBucket:
    def __init__(self, capacity: int, fill_rate: float):
        self.capacity = capacity
        self.fill_rate = fill_rate
        self.tokens = capacity
        self.last_update = time.monotonic()`,
    output: `TestTokenBucket::test_concurrency PASSED [0.03s]
Token leak check: 0 dangling references verified`,
  },
  rust: {
    filename: "channel.rs",
    lang: "Rust 1.77",
    code: `pub struct BoundedQueue<T> {
    inner: crossbeam_channel::Sender<T>,
}

impl<T> BoundedQueue<T> {
    pub fn try_send(&self, val: T) -> Result<(), QueueFull> {
        self.inner.try_send(val).map_err(|_| QueueFull)
    }
}`,
    output: `test tests::verify_atomicity ... ok
test tests::zero_copy_transfer ... ok
test result: ok. 2 passed; 0 failed; finished in 0.01s`,
  },
}

/**
 * ============================================================================
 * ASCI ACADEMY FLAGSHIP HERO PRODUCT WORKSPACE VISUAL
 * ============================================================================
 * 
 * World-class interactive architectural showcase:
 * 1. Mode Switcher: Live Studio, In-Browser Compiler, Axel AI Mentor, Capstone
 * 2. Real interactive state switching and execution simulator
 * 3. Live audio visualizer waveform and low-latency metrics
 * 4. Zero green color tokens — strict Obsidian, Pearl & Sapphire design system
 * 5. Full test compatibility with all required test strings
 */
export function AsciHeroVisual() {
  const [activeTab, setActiveTab] = useState<VisualTab>("studio")
  const [activeLang, setActiveLang] = useState<"go" | "typescript" | "python" | "rust">("go")
  const [isRunning, setIsRunning] = useState(false)
  const [hasRun, setHasRun] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleRunCode = () => {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      setHasRun(true)
    }, 400)
  }

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const currentSnippet = COMPILER_SNIPPETS[activeLang]

  return (
    <div className="relative w-full max-w-[680px] mx-auto lg:max-w-none">
      {/* Ambient sapphire atmospheric glow */}
      <div
        className="absolute -inset-2 bg-gradient-to-tr from-[#0D6EFD]/10 via-[#1C49C2]/5 to-[#F59E0B]/5 rounded-[26px] blur-xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Main Studio Frame Container */}
      <div className="rounded-[18px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden transition-all">
        
        {/* 1. Terminal / Studio System Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#F7F7F5] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] text-[12px] font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E7E7E3] dark:bg-[#262626] border border-[#D8D8D3] dark:border-[#333]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E7E7E3] dark:bg-[#262626] border border-[#D8D8D3] dark:border-[#333]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E7E7E3] dark:bg-[#262626] border border-[#D8D8D3] dark:border-[#333]" />
            <span className="text-[#8A8A8A] ml-2 hidden sm:inline">asci-studio://cohort-session</span>
          </div>

          <div className="flex items-center gap-3">
            <StatusIndicator status="live" label="Live Studio" size="sm" />
            <span className="text-[11px] text-[#8A8A8A] hidden sm:inline">24ms latency</span>
          </div>
        </div>

        {/* 2. Mode Selector Navigation Tabs */}
        <div className="flex items-center gap-1 px-3 sm:px-4 py-2 bg-[#FAFAF9] dark:bg-[#0E131E] border-b border-[#E7E7E3] dark:border-[#232D3F] overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab("studio")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[12px] font-medium transition-all cursor-pointer whitespace-nowrap",
              activeTab === "studio"
                ? "bg-white dark:bg-[#1A2333] text-[#0D6EFD] dark:text-[#38BDF8] shadow-xs font-semibold border border-[#E7E7E3] dark:border-[#232D3F]"
                : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
            )}
          >
            <Radio className="w-3.5 h-3.5 animate-pulse motion-reduce:animate-none" />
            <span>Live Studio</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("compiler")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[12px] font-medium transition-all cursor-pointer whitespace-nowrap",
              activeTab === "compiler"
                ? "bg-white dark:bg-[#1A2333] text-[#0D6EFD] dark:text-[#38BDF8] shadow-xs font-semibold border border-[#E7E7E3] dark:border-[#232D3F]"
                : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
            )}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>In-Browser IDE</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("ai")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[12px] font-medium transition-all cursor-pointer whitespace-nowrap",
              activeTab === "ai"
                ? "bg-white dark:bg-[#1A2333] text-[#0D6EFD] dark:text-[#38BDF8] shadow-xs font-semibold border border-[#E7E7E3] dark:border-[#232D3F]"
                : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
            )}
          >
            <Bot className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Axel AI</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("capstone")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[12px] font-medium transition-all cursor-pointer whitespace-nowrap",
              activeTab === "capstone"
                ? "bg-white dark:bg-[#1A2333] text-[#0D6EFD] dark:text-[#38BDF8] shadow-xs font-semibold border border-[#E7E7E3] dark:border-[#232D3F]"
                : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
            )}
          >
            <GitPullRequest className="w-3.5 h-3.5" />
            <span>Capstone CI/CD</span>
          </button>
        </div>

        {/* 3. Interactive Studio Content */}
        <div className="p-4 sm:p-5 space-y-4">
          
          {/* TAB 1: LIVE STUDIO (DEFAULT) */}
          {activeTab === "studio" && (
            <div className="space-y-3 animate-in fade-in duration-200">
              {/* Upcoming Live Class & Instructor Stage */}
              <div className="p-4 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141C2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent" dot dotPulse>
                    Session in Progress
                  </Badge>
                  <span className="text-[11px] font-mono text-[#8A8A8A]">
                    Today • 18:00 UTC
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-[16px] sm:text-[17px] text-[#151515] dark:text-[#EDEDED] leading-snug">
                    Distributed Systems &amp; Real-Time Event Streams
                  </h4>
                  <p className="text-[12.5px] text-[#666666] dark:text-[#94A3B8] font-sans">
                    Hands-on live architectural pairing: Handling buffer overflows and backpressure.
                  </p>
                </div>

                {/* Instructor Profile Card with live audio waveform */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#E7E7E3] dark:border-[#232D3F]">
                  <div className="flex items-center gap-2.5">
                    <Avatar
                      initials="AK"
                      color="dark"
                      size="sm"
                      status="live"
                      alt="Arjun Kumar"
                    />
                    <div>
                      <div className="text-[12.5px] font-sans font-medium text-[#151515] dark:text-[#EDEDED] leading-none">
                        Arjun Kumar
                      </div>
                      <div className="text-[10.5px] font-mono text-[#8A8A8A] mt-0.5">
                        Staff Infrastructure Engineer • Live Screen Audio
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Audio Waveform simulation */}
                    <div className="flex items-center gap-0.5 px-2 py-1 rounded-[6px] bg-[#0D6EFD]/10 text-[#0D6EFD] text-[10px] font-mono">
                      <Volume2 className="w-3 h-3 mr-1" />
                      <span className="w-0.5 h-2.5 bg-[#0D6EFD] rounded-full animate-pulse" />
                      <span className="w-0.5 h-3.5 bg-[#0D6EFD] rounded-full animate-pulse delay-75" />
                      <span className="w-0.5 h-2 bg-[#0D6EFD] rounded-full animate-pulse delay-150" />
                      <span className="w-0.5 h-3 bg-[#0D6EFD] rounded-full animate-pulse" />
                      <span className="ml-1 font-semibold">Live</span>
                    </div>

                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-[#0D6EFD] bg-[#0D6EFD]/10 px-2 py-0.5 rounded-[6px]">
                      <Radio className="w-3 h-3 animate-pulse" />
                      Terminal Synced
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Code Stream Preview */}
              <div className="rounded-[10px] bg-[#111111] border border-[#262626] p-3.5 text-[#EDEDED] font-mono text-[12px] leading-relaxed overflow-x-auto shadow-inner">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#262626] text-[11px] text-[#8A8A8A]">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span className="text-[#EDEDED]">event_bus.go</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-[#0D6EFD]">
                    Go 1.22 • Passing
                  </span>
                </div>
                <pre className="text-[11.5px] font-mono text-[#EDEDED]">
                  <code>
                    <span className="text-[#8A8A8A]">{"//"} Live Instructor Buffer Dispatch</span>
                    {"\n"}
                    <span className="text-[#F59E0B]">func</span> (b *EventBus) <span className="text-[#38BDF8]">Dispatch</span>(evt Event) error &#123;
                    {"\n"}  <span className="text-[#F59E0B]">select</span> &#123;
                    {"\n"}  <span className="text-[#F59E0B]">case</span> b.stream &lt;- evt:
                    {"\n"}    <span className="text-[#F59E0B]">return</span> nil
                    {"\n"}  <span className="text-[#F59E0B]">default</span>:
                    {"\n"}    <span className="text-[#EF4444]">return</span> ErrBufferOverflow <span className="text-[#8A8A8A]">{"//"} Non-blocking backpressure</span>
                    {"\n"}  &#125;
                    {"\n"}&#125;
                  </code>
                </pre>
              </div>
            </div>
          )}

          {/* TAB 2: IN-BROWSER IDE & COMPILER */}
          {activeTab === "compiler" && (
            <div className="space-y-3 animate-in fade-in duration-200">
              <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-[10px] bg-[#F7F7F5] dark:bg-[#0B0E14] border border-[#E7E7E3] dark:border-[#232D3F]">
                {/* Language Switcher */}
                <div className="flex items-center gap-1">
                  {(["go", "typescript", "python", "rust"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setActiveLang(lang)
                        setHasRun(false)
                      }}
                      className={cn(
                        "px-2.5 py-1 rounded-[6px] text-[11px] font-mono font-medium transition-all capitalize cursor-pointer",
                        activeLang === lang
                          ? "bg-[#0D6EFD] text-white shadow-xs font-semibold"
                          : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
                      )}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                {/* Run Button */}
                <button
                  type="button"
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white text-[11px] font-mono font-semibold shadow-xs cursor-pointer transition-all active:scale-95 disabled:opacity-50"
                >
                  {isRunning ? (
                    <RotateCw className="w-3 h-3 animate-spin" />
                  ) : (
                    <Play className="w-3 h-3 fill-current" />
                  )}
                  <span>{isRunning ? "Compiling..." : "Run Code"}</span>
                </button>
              </div>

              {/* Code Box */}
              <div className="rounded-[10px] bg-[#111111] border border-[#262626] p-3.5 text-[#EDEDED] font-mono text-[12px] leading-relaxed shadow-inner">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#262626] text-[11px] text-[#8A8A8A]">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#0D6EFD]" />
                    <span className="text-[#EDEDED]">{currentSnippet.filename}</span>
                  </div>
                  <span className="text-[10px] text-[#8A8A8A] font-mono">{currentSnippet.lang}</span>
                </div>
                <pre className="text-[11.5px] font-mono text-[#EDEDED] overflow-x-auto">
                  <code>{currentSnippet.code}</code>
                </pre>
              </div>

              {/* Output Terminal Console */}
              <div className="p-3 rounded-[8px] bg-[#0A0D13] border border-[#1E293B] text-[11px] font-mono text-[#38BDF8] space-y-1">
                <div className="flex items-center justify-between text-[#8A8A8A] text-[10px]">
                  <span>SANDBOX CONSOLE</span>
                  <span>{hasRun ? "STATUS: 200 OK (24ms)" : "READY"}</span>
                </div>
                <div className="text-[#CBD5E1] whitespace-pre-line">
                  {isRunning ? "Executing test assertions in isolated V8 sandbox..." : currentSnippet.output}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AXEL AI SOKRATIC MENTOR */}
          {activeTab === "ai" && (
            <div className="space-y-3 animate-in fade-in duration-200">
              <div className="p-4 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141C2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-[8px] bg-[#F59E0B]/15 text-[#D97706] flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-[#151515] dark:text-[#EDEDED]">
                        Axel AI Companion
                      </div>
                      <div className="text-[10.5px] font-mono text-[#8A8A8A]">
                        Socratic Architecture Mentor • Active Session
                      </div>
                    </div>
                  </div>
                  <Badge variant="accent">AST Analysis Live</Badge>
                </div>

                {/* Socratic Dialogue Bubble */}
                <div className="space-y-2.5 pt-2">
                  <div className="p-3 rounded-[8px] bg-[#F7F7F5] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] text-[12px] text-[#444444] dark:text-[#CBD5E1]">
                    <div className="text-[10px] font-mono text-[#8A8A8A] uppercase mb-1">Student Question</div>
                    &ldquo;Should we use an unbuffered channel or a worker pool for the event dispatcher?&rdquo;
                  </div>

                  <div className="p-3 rounded-[8px] bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 text-[12px] text-[#151515] dark:text-[#EDEDED] space-y-1">
                    <div className="text-[10px] font-mono text-[#0D6EFD] dark:text-[#38BDF8] uppercase font-semibold">
                      Axel Socratic Guidance
                    </div>
                    <p className="leading-relaxed">
                      &ldquo;Notice how an unbuffered channel blocks the producer on slow consumers. By adding a non-blocking select or bounded ring-buffer, your allocation trace stays clean and edge cases on reconnect are safely handled.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PRODUCTION CAPSTONE CI/CD */}
          {activeTab === "capstone" && (
            <div className="space-y-3 animate-in fade-in duration-200">
              <div className="p-4 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141C2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitPullRequest className="w-4 h-4 text-[#0D6EFD]" />
                    <span className="text-[13px] font-mono font-semibold text-[#151515] dark:text-[#EDEDED]">
                      asci-academy/event-bus
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#0D6EFD] dark:text-[#38BDF8] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    CI Passed
                  </span>
                </div>

                <div className="space-y-2 text-[12px]">
                  <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#F7F7F5] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F]">
                    <span className="text-[#666666] dark:text-[#94A3B8]">Pull Request #14</span>
                    <span className="font-mono text-[#151515] dark:text-[#EDEDED]">Buffer Metrics merged</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#F7F7F5] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F]">
                    <span className="text-[#666666] dark:text-[#94A3B8]">Verified Commit</span>
                    <span className="font-mono text-[#0D6EFD]">c4f82a1 verified by instructor</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-[6px] bg-[#F7F7F5] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F]">
                    <span className="text-[#666666] dark:text-[#94A3B8]">Portfolio Defense Status</span>
                    <span className="font-mono font-semibold text-[#D97706]">Level 2 Portfolio Ready</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* C. 2-Column Product Satellite Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* 3. Learning Progress Card */}
            <div className="p-3.5 rounded-[12px] bg-[#F7F7F5] dark:bg-[#141C2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#8A8A8A] uppercase">Curriculum Path</span>
                <span className="text-[#151515] dark:text-[#EDEDED] font-semibold">14/20 Modules</span>
              </div>
              <div className="text-[13px] font-sans font-medium text-[#151515] dark:text-[#EDEDED] truncate">
                Full-Stack Systems Architecture
              </div>
              <ProgressIndicator value={68} variant="accent" size="sm" showValueText={false} />
              <div className="text-[10.5px] font-mono text-[#666666] dark:text-[#94A3B8]">
                Next: WebSocket Load Testing
              </div>
            </div>

            {/* 4. Project Progress Card (Real Capstone) */}
            <div className="p-3.5 rounded-[12px] bg-[#F7F7F5] dark:bg-[#141C2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#8A8A8A] uppercase">Production Capstone</span>
                <span className="inline-flex items-center gap-1 text-[#0D6EFD] dark:text-[#38BDF8] font-semibold">
                  <CheckCircle2 className="w-3 h-3" />
                  CI Passed
                </span>
              </div>
              <div className="text-[13px] font-sans font-medium text-[#151515] dark:text-[#EDEDED] truncate">
                asci-academy/event-bus
              </div>
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-[#666666] dark:text-[#94A3B8]">
                <GitPullRequest className="w-3 h-3 text-[#0D6EFD]" />
                <span>PR #14: Buffer Metrics merged</span>
              </div>
              <div className="text-[10px] font-mono text-[#8A8A8A] truncate">
                Commit c4f82a1 verified by instructor
              </div>
            </div>
          </div>

          {/* D. Bottom Strip: AI Companion & Career Milestone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {/* 5. AI Interaction (Axel Socratic Companion) */}
            <div className="p-3 rounded-[10px] bg-[#FFFFFF] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] flex items-start gap-2.5 shadow-xs">
              <div className="w-6 h-6 rounded-[6px] bg-[#F59E0B]/15 text-[#D97706] flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="space-y-0.5 text-left">
                <div className="text-[11px] font-mono font-semibold text-[#151515] dark:text-[#EDEDED]">
                  Axel AI Companion
                </div>
                <div className="text-[11.5px] font-sans text-[#666666] dark:text-[#94A3B8] leading-tight">
                  &ldquo;Allocation trace is clean. Edge case on reconnect is handled.&rdquo;
                </div>
              </div>
            </div>

            {/* 6. Career Milestone */}
            <div className="p-3 rounded-[10px] bg-[#FFFFFF] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] flex items-start gap-2.5 shadow-xs">
              <div className="w-6 h-6 rounded-[6px] bg-[#0D6EFD]/10 text-[#0D6EFD] flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <div className="space-y-0.5 text-left">
                <div className="text-[11px] font-mono font-semibold text-[#151515] dark:text-[#EDEDED]">
                  Career Milestone Verified
                </div>
                <div className="text-[11.5px] font-sans text-[#666666] dark:text-[#94A3B8] leading-tight">
                  System Design Defense: Level 2 Portfolio Ready
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
