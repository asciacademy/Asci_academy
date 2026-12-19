"use client"

import React from "react"
import Link from "next/link"
import {
  LandingContainer,
  LandingSection,
  LandingSectionHeader,
  LandingButton,
  LandingCard,
  LandingBadge,
  LandingPill,
  LandingLogo,
  LandingNavItem,
  LandingSearch,
  LandingProgress,
  LandingAvatar,
  LandingOpportunityCard,
  LandingCourseCard,
  LandingPathCard,
} from "./primitives"
import {
  Code2,
  Terminal,
  Trophy,
  Briefcase,
  Users,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  BookOpen,
  Cpu,
  Clock,
  Compass,
} from "lucide-react"

/**
 * Phase 1 — ASCI Landing Page Visual Skeleton & Layout Architecture
 *
 * Defines the strict 17-section order and layout composition rules.
 * Every section contains:
 * 1. Eyebrow
 * 2. Headline
 * 3. Supporting Text
 * 4. Primary Action
 * 5. Main Content (with distinct visual composition for each section)
 */

export function LandingArchitectureSkeleton() {
  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#0F172A] font-sans antialiased selection:bg-[#0D6EFD] selection:text-white">

      {/* ==================================================
          01 NAVBAR (Sticky, 12-Col Responsive Alignment)
          ================================================== */}
      <header className="sticky top-0 z-50 bg-[#FAF8FF]/90 backdrop-blur-md border-b border-[#E2E8F0]">
        <LandingContainer className="h-16 flex items-center justify-between">
          <LandingLogo />

          <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-white border border-[#E2E8F0] shadow-2xs">
            <LandingNavItem label="Learn" href="#learning-paths" />
            <LandingNavItem label="Practice" href="#practice" />
            <LandingNavItem label="Projects" href="#projects" />
            <LandingNavItem label="Axel AI" href="#axel" />
            <LandingNavItem label="Opportunities" href="#opportunities" />
            <LandingNavItem label="Community" href="#community" />
          </nav>

          <div className="flex items-center gap-2.5">
            <LandingButton variant="ghost" href="/login">
              Sign In
            </LandingButton>
            <LandingButton variant="primary" href="/signup">
              <span>Start Free</span>
              <ArrowRight className="w-4 h-4" />
            </LandingButton>
          </div>
        </LandingContainer>
      </header>

      <main>
        {/* ==================================================
            02 HERO (Asymmetric Split: 7 Cols Value + 5 Cols Command Center)
            ================================================== */}
        <LandingSection className="pt-16 pb-20 sm:pt-24 sm:pb-28">
          <LandingContainer asGrid>
            {/* Left Column (7 cols on lg) */}
            <div className="col-span-4 md:col-span-8 lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] text-[#1C49C2] text-xs font-mono font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#0D6EFD] animate-pulse" />
                <span>ACADEMY OF SOFTWARE CRAFT &amp; INTELLIGENCE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.12] text-[#0F172A]">
                Where aspiring engineers become industry-ready craftspeople.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl font-normal">
                Master software engineering, systems architecture, and AI through sandboxed learning environments, production capstones, algorithmic challenges, and verified career placement.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <LandingButton variant="primary" href="/signup">
                  <span>Start Learning Free</span>
                  <ArrowRight className="w-4 h-4" />
                </LandingButton>
                <LandingButton variant="secondary" href="#learning-paths">
                  <span>Explore Curriculum</span>
                </LandingButton>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-mono text-[#64748B]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6EFD]" />
                  <span>474+ Striver DSA Problems</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6EFD]" />
                  <span>Verified ISO Credentials</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6EFD]" />
                  <span>Top 5% Talent Pass</span>
                </div>
              </div>
            </div>

            {/* Right Column: Floating Command Center Skeleton (5 cols on lg) */}
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <LandingCard variant="terminal" className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-primary/80" />
                    <span className="ml-2 text-xs text-slate-400">arena-session.rs</span>
                  </div>
                  <LandingBadge variant="status">Live Sandbox</LandingBadge>
                </div>

                <div className="space-y-1 text-xs text-slate-300 font-mono">
                  <p className="text-slate-500">{"//"} Algorithmic Invariant &amp; Concurrency Check</p>
                  <p><span className="text-[#0D6EFD]">pub fn</span> <span className="text-amber-300">solve_partition</span>(nums: &amp;mut [i32]) -&gt; bool &#123;</p>
                  <p className="pl-4">let mut low = 0; let mut high = nums.len() - 1;</p>
                  <p className="pl-4"><span className="text-sky-400">{"//"} Invariant: zero-copy in-place pointer swap</span></p>
                  <p className="pl-4">nums.swap(low, high);</p>
                  <p>&#125;</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Latency: 0.18ms</span>
                  <span className="text-[#0D6EFD] font-bold">100% Tests Passed (14/14)</span>
                </div>
              </LandingCard>
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            03 GOAL SELECTOR (Interactive Persona Deck)
            ================================================== */}
        <LandingSection compact bgWhite id="goals">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="TARGETED ONBOARDING"
              headline="Select your primary career objective."
              supportingText="ASCI tailors your curriculum, sandboxes, and recruiter diagnostics around what you want to achieve next."
              action={{ label: "View All Tracks", href: "/courses" }}
              align="split"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Campus Placements 2025/26", desc: "Core CS, Striver A2Z sheet, and ATS resume calibration for Tier-1 engineering firms.", tag: "Tier-1 SWE" },
                { title: "Systems & Cloud Backend", desc: "Distributed consensus (Raft), zero-copy sockets, Go & Rust microservices.", tag: "Infra & Systems" },
                { title: "Autonomous AI & Agents", desc: "Build tool-augmented agent workflows, vector search, and MCP multi-agent supervisors.", tag: "AI Engineer" },
                { title: "Competitive Algorithmic Master", desc: "Master DP bitmasking, graph network flows, and speed contest benchmarks.", tag: "Contest Ready" },
              ].map((goal, idx) => (
                <LandingCard key={idx} className="space-y-3 cursor-pointer hover:border-[#1C49C2] transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#1C49C2]">0{idx + 1}</span>
                    <LandingBadge variant="eyebrow">{goal.tag}</LandingBadge>
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A]">{goal.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{goal.desc}</p>
                </LandingCard>
              ))}
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            04 PRODUCT PREVIEW (Full-Bleed Realistic Sandboxed IDE)
            ================================================== */}
        <LandingSection id="preview">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="ZERO-SETUP CODE RUNTIME"
              headline="Every concept is paired with a live compiler sandbox."
              supportingText="No local environment debugging or broken dependencies. Write code, trigger stress benchmarks, and inspect memory allocation directly in isolated WebAssembly runtimes."
              align="center"
            />

            <LandingCard variant="terminal" className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0D6EFD] flex items-center justify-center text-white font-mono font-bold text-xs">
                    IDE
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-white block">lock_free_queue.rs</span>
                    <span className="text-[11px] text-slate-400 font-mono">Rust 1.78 • Zero-Lock Ring Buffer</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <LandingButton variant="secondary" className="text-xs py-1.5 px-3 bg-slate-800 text-white border-slate-700">
                    Reset State
                  </LandingButton>
                  <LandingButton variant="primary" className="text-xs py-1.5 px-4 bg-[#0D6EFD]">
                    Execute Benchmark
                  </LandingButton>
                </div>
              </div>

              {/* Code Mock */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
                <div className="lg:col-span-8 space-y-1 text-slate-300">
                  <p><span className="text-[#0D6EFD]">impl</span>&lt;T&gt; LockFreeQueue&lt;T&gt; &#123;</p>
                  <p className="pl-4"><span className="text-[#0D6EFD]">pub fn</span> <span className="text-amber-300">push</span>(&amp;self, item: T) -&gt; bool &#123;</p>
                  <p className="pl-8">let current_tail = self.tail.load(Ordering::Acquire);</p>
                  <p className="pl-8">let next_tail = (current_tail + 1) &amp; (self.capacity - 1);</p>
                  <p className="pl-8 text-sky-400">{"//"} Invariant: bitwise capacity mask eliminates modulo overhead</p>
                  <p className="pl-8">self.tail.store(next_tail, Ordering::Release);</p>
                  <p className="pl-8">true</p>
                  <p className="pl-4">&#125;</p>
                  <p>&#125;</p>
                </div>

                <div className="lg:col-span-4 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-bold">Throughput Telemetry</span>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Operations/sec:</span>
                      <span className="text-white font-bold">4.2M ops/s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Lock Contention:</span>
                      <span className="text-sky-400 font-bold">0.00%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Memory Allocation:</span>
                      <span className="text-[#0D6EFD] font-bold">Zero Heap</span>
                    </div>
                  </div>
                </div>
              </div>
            </LandingCard>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            05 QUICK ACTIONS (Horizontal Utility Strip)
            ================================================== */}
        <LandingSection compact bgWhite id="quick-actions">
          <LandingContainer>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "DSA Arena", count: "474 Problems", href: "/dsa", icon: Terminal },
                { title: "Curriculum", count: "47 Syllabi", href: "/courses", icon: BookOpen },
                { title: "National Contest", count: "₹15L Live Pool", href: "/competitions", icon: Trophy },
                { title: "Talent Pass", count: "Top 5% Diagnostic", href: "/career", icon: Briefcase },
              ].map((action, idx) => {
                const Icon = action.icon
                return (
                  <Link
                    key={idx}
                    href={action.href}
                    className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E2E8F0] hover:border-[#0D6EFD] transition-all flex items-center gap-3.5 group shadow-2xs"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F2F3FF] group-hover:bg-[#1C49C2] group-hover:text-white text-[#1C49C2] transition-colors flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">{action.title}</h3>
                      <span className="text-xs font-mono text-[#64748B] block mt-0.5">{action.count}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            06 LEARNING PATHS (3-Column Asymmetric Roadmap Grid)
            ================================================== */}
        <LandingSection id="learning-paths">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="STRUCTURED CURRICULA"
              headline="Linear engineering roadmaps with verifiable milestones."
              supportingText="No wandering across disconnected tutorials. Each path is a complete, industry-vetted progression ending in a production capstone and ISO credential."
              action={{ label: "Explore All Roadmaps", href: "/courses" }}
              align="split"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <LandingPathCard
                number="01"
                title="Distributed Systems & Storage Engines"
                targetRole="Core Infrastructure SWE"
                timeline="14 Weeks"
                milestones={[
                  "Zero-copy socket programming in Go & Rust",
                  "Raft leader election and snapshot compaction",
                  "Log-structured merge (LSM) key-value engine",
                  "Defense before Gravit Systems Staff Engineers",
                ]}
              />
              <LandingPathCard
                number="02"
                title="Full-Stack Production Architecture"
                targetRole="High-Velocity Product Engineer"
                timeline="12 Weeks"
                milestones={[
                  "Next.js 16 Server Components & Turbopack",
                  "Distributed Postgres connection pooling",
                  "Event-driven webhooks with idempotency keys",
                  "Automated GitHub Actions CI/CD to AWS/Cloudflare",
                ]}
              />
              <LandingPathCard
                number="03"
                title="Autonomous AI & Agent Systems"
                targetRole="AI Platform Engineer"
                timeline="10 Weeks"
                milestones={[
                  "Model Context Protocol (MCP) server architecture",
                  "Hybrid BM25 + Vector embedding reranking",
                  "Multi-agent supervisor topologies & tool safety",
                  "Self-correcting code generation pipelines",
                ]}
              />
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            07 FEATURED LEARNING (Spotlight Showcase Layout)
            ================================================== */}
        <LandingSection bgWhite id="featured-learning">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="FLAGSHIP TRACK"
              headline="Deep dive into modern Java 21 LTS & Concurrency."
              supportingText="From Virtual Threads (Project Loom) to memory layouts and Garbage Collection tuning. Built specifically for high-throughput enterprise systems."
              align="left"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <LandingCard className="space-y-4 p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <LandingBadge variant="eyebrow">Enterprise Tier Track</LandingBadge>
                    <span className="text-xs font-mono font-bold text-[#0D6EFD]">100% Free Open Access</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                    Java 21 LTS: High-Concurrency Virtual Thread Architecture
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    Traditional thread-per-request architectures crumble under 100,000 concurrent sockets. Learn how virtual threads schedule carrier threads, prevent carrier thread pinning with synchronized blocks, and eliminate blocking I/O bottlenecks.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E2E8F0]">
                      <span className="text-[10px] text-[#64748B] block">Duration</span>
                      <span className="font-bold text-[#0F172A]">8 Weeks</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E2E8F0]">
                      <span className="text-[10px] text-[#64748B] block">Micro-Lessons</span>
                      <span className="font-bold text-[#0F172A]">48 Interactive</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E2E8F0]">
                      <span className="text-[10px] text-[#64748B] block">Capstone</span>
                      <span className="font-bold text-[#0D6EFD]">Sharded KV Store</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0]">
                    <LandingButton variant="primary" href="/courses">
                      <span>Start Java 21 Track Free</span>
                      <ArrowRight className="w-4 h-4" />
                    </LandingButton>
                  </div>
                </LandingCard>
              </div>

              {/* 5-Col Code Preview */}
              <div className="lg:col-span-5">
                <LandingCard variant="terminal" className="space-y-3">
                  <div className="flex justify-between items-center text-xs text-slate-400 pb-2 border-b border-slate-800">
                    <span>VirtualThreadExecutor.java</span>
                    <span className="text-sky-400">JDK 21</span>
                  </div>
                  <pre className="text-xs text-slate-300 font-mono leading-relaxed overflow-x-auto">
{`try (var executor = Executors
    .newVirtualThreadPerTaskExecutor()) {
  IntStream.range(0, 100_000)
    .forEach(i -> executor.submit(() -> {
      Thread.sleep(Duration.ofMillis(10));
      return i;
    }));
} // Automatically awaits completion`}
                  </pre>
                </LandingCard>
              </div>
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            08 PRACTICE (12-Col Algorithmic Dashboard Skeleton)
            ================================================== */}
        <LandingSection id="practice">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="STAGE 02 — PRACTICE / ALGORITHMIC ARENA"
              headline="474+ curated problems. Automated Big-O profiling."
              supportingText="Master the complete Striver A2Z and Blind 75 sheets. Get real-time testcase execution, call-stack telemetry, and space-time complexity enforcement on every submit."
              action={{ label: "Open Full DSA Arena", href: "/dsa" }}
              align="split"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left 4 Cols: Problem Selector Skeleton */}
              <div className="lg:col-span-4 space-y-3">
                {[
                  { name: "Trapping Rain Water", diff: "Hard", tag: "Two Pointers", time: "O(N)" },
                  { name: "LRU Cache Architecture", diff: "Medium", tag: "Design & Doubly Linked", time: "O(1)" },
                  { name: "Longest Substring Without Repeats", diff: "Medium", tag: "Sliding Window", time: "O(N)" },
                  { name: "Median of Two Sorted Arrays", diff: "Hard", tag: "Binary Search", time: "O(log(min(M,N)))" },
                ].map((p, i) => (
                  <LandingCard key={i} className="p-4 space-y-2 cursor-pointer hover:border-[#1C49C2] transition-colors">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className={`px-2 py-0.5 rounded-full font-bold ${p.diff === "Hard" ? "bg-rose-50 text-rose-600 border border-rose-200" : "bg-amber-50 text-amber-600 border border-amber-200"}`}>
                        {p.diff}
                      </span>
                      <span className="text-[#64748B]">{p.time}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0F172A]">{p.name}</h3>
                    <span className="text-[11px] font-mono text-[#0D6EFD]">{p.tag}</span>
                  </LandingCard>
                ))}
              </div>

              {/* Right 8 Cols: Interactive Compiler Skeleton */}
              <div className="lg:col-span-8">
                <LandingCard variant="terminal" className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-xs text-slate-300 font-bold">Solution.cpp — Two Pointer Invariant</span>
                    <LandingButton variant="primary" className="text-xs py-1.5 px-3 bg-[#0D6EFD] hover:bg-[#0D6EFD]">
                      Compile &amp; Test (5/5)
                    </LandingButton>
                  </div>
                  <pre className="text-xs text-slate-300 font-mono leading-relaxed">
{`int trap(vector<int>& height) {
    int left = 0, right = height.size() - 1;
    int left_max = 0, right_max = 0, trapped = 0;
    while (left <= right) {
        if (height[left] <= height[right]) {
            if (height[left] >= left_max) left_max = height[left];
            else trapped += left_max - height[left];
            left++;
        } else {
            if (height[right] >= right_max) right_max = height[right];
            else trapped += right_max - height[right];
            right--;
        }
    }
    return trapped;
}`}
                  </pre>
                </LandingCard>
              </div>
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            09 PROJECTS (Production Proof Bento Grid)
            ================================================== */}
        <LandingSection bgWhite id="projects">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="STAGE 03 — BUILD / PRODUCTION PROOF"
              headline="Ship proof-of-work capstones with verifiable repository diffs."
              supportingText="No generic to-do apps or weather widgets. ASCI capstones are high-concurrency systems evaluated by automated peer review and corporate engineering partner criteria."
              action={{ label: "View Capstone Registry", href: "/courses" }}
              align="split"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Raft Distributed Key-Value Store", stack: "Go • Raft • Docker", desc: "Leader election, snapshot compaction, and split-brain network partition tolerance." },
                { title: "Sub-Millisecond Order Matching Engine", stack: "C++20 • Lock-Free • WebSockets", desc: "Double-auction limit order book handling 250,000 orders/sec with zero heap allocation." },
                { title: "Autonomous MCP Agent Pipeline", stack: "TypeScript • Vector RAG • Tool Use", desc: "Deterministic tool-augmented multi-agent supervisor with self-correcting AST code diffs." },
              ].map((proj, idx) => (
                <LandingCard key={idx} className="flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <LandingBadge variant="status">Verified Repo</LandingBadge>
                      <span className="text-[#64748B]">Capstone {idx + 1}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A]">{proj.title}</h3>
                    <p className="text-xs text-[#475569] leading-relaxed">{proj.desc}</p>
                    <span className="text-[11px] font-mono text-[#0D6EFD] block">{proj.stack}</span>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono">
                    <span className="text-[#0D6EFD]">SHA-256 Confirmed</span>
                    <span className="text-[#1C49C2] font-bold">Inspect Spec →</span>
                  </div>
                </LandingCard>
              ))}
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            10 AXEL (Socratic AI Companion Frame)
            ================================================== */}
        <LandingSection id="axel">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="SOCRATIC REASONING COMPANION"
              headline="An AI mentor that teaches instead of spoon-feeding code."
              supportingText="Generic LLMs give you copy-paste answers that stunt your problem-solving reflexes. Axel acts like a senior staff engineer: asking probing questions and guiding you to master invariants."
              align="center"
            />

            <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#7C3AED] flex items-center justify-center text-white font-mono font-bold text-sm shadow-2xs">
                    AX
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0F172A]">Axel Socratic Tutor</h3>
                    <span className="text-xs text-[#64748B]">Guided Invariant Reasoning Session</span>
                  </div>
                </div>
                <LandingBadge variant="violet">Socratic Mode Active</LandingBadge>
              </div>

              {/* Chat Thread */}
              <div className="space-y-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E2E8F0] space-y-1">
                  <span className="text-[#64748B] block">Student:</span>
                  <p className="text-[#0F172A] font-sans">
                    &ldquo;My subarray sum equals K solution works on small inputs, but gets Time Limit Exceeded (TLE) on 10^5 elements. How do I optimize it?&rdquo;
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F2F3FF] border border-[#DEEDFC] space-y-2">
                  <div className="flex items-center gap-2 text-[#7C3AED] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Axel Socratic Guidance:</span>
                  </div>
                  <p className="text-[#0F172A] font-sans leading-relaxed">
                    &ldquo;Consider this: If prefix sum up to index J is `sumJ`, and prefix sum up to index I is `sumI`, what is the sum of the subarray between them? If that difference equals `k`, what relationship exists between `sumI` and `sumJ - k`?&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            11 OPPORTUNITIES (2-Column Talent Pass & Jobs Grid)
            ================================================== */}
        <LandingSection bgWhite id="opportunities">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="STAGE 06 — DISCOVER OPPORTUNITIES"
              headline="Direct hiring pipelines to teams that evaluate proof."
              supportingText="Bypass cold resume portals. Top engineering teams actively scout ASCI graduates based on verified Striver DSA percentiles, Raft capstones, and the Top 5% Talent Pass."
              action={{ label: "Explore All Opportunities", href: "/career" }}
              align="split"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <LandingOpportunityCard
                company="Gravit Systems"
                role="Distributed Storage Engine SWE"
                packageBand="₹32L - ₹48L CTC"
                location="Bengaluru / Hybrid"
                skills={["Raft", "Go", "eBPF", "LSM-Trees"]}
              />
              <LandingOpportunityCard
                company="Google India"
                role="Associate Software Engineer (L3)"
                packageBand="₹38L - ₹45L CTC"
                location="Hyderabad / Bengaluru"
                skills={["Algorithms", "C++", "Virtual Threads", "System Design"]}
              />
              <LandingOpportunityCard
                company="Razorpay"
                role="Platform Infrastructure Engineer"
                packageBand="₹26L - ₹36L CTC"
                location="Bengaluru / Remote"
                skills={["Next.js", "Kafka", "Postgres", "High Concurrency"]}
              />
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            12 CAREER JOURNEY (6-Stage Milestone Pipeline Ribbon)
            ================================================== */}
        <LandingSection id="career-journey">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="CAREER PIPELINE"
              headline="A transparent path from your first lesson to offer letter."
              supportingText="Track your progress with calibrated career readiness telemetry, eliminating guesswork."
              align="center"
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { step: "01", name: "Learn", desc: "Modular Syllabi" },
                { step: "02", name: "Practice", desc: "474 DSA Sheet" },
                { step: "03", name: "Build", desc: "Production Capstones" },
                { step: "04", name: "Compete", desc: "National HackSprint" },
                { step: "05", name: "Prove", desc: "ISO/IEC 17024" },
                { step: "06", name: "Hired", desc: "Top 5% Placement" },
              ].map((p, idx) => (
                <LandingCard key={idx} className="p-4 space-y-1 text-center">
                  <span className="text-xs font-mono font-bold text-[#1C49C2] block">STEP {p.step}</span>
                  <h4 className="text-sm font-bold text-[#0F172A]">{p.name}</h4>
                  <span className="text-[11px] text-[#64748B] block">{p.desc}</span>
                </LandingCard>
              ))}
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            13 CREDENTIALS (ISO/IEC 17024 Verification Card)
            ================================================== */}
        <LandingSection bgWhite id="credentials">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="STAGE 05 — PROVE / VERIFIABLE CREDENTIALS"
              headline="Credentials that prove what you actually know."
              supportingText="Every ASCI credential is bound to an immutable cryptographic hash, verified repository diffs, and an exact proctored benchmark score."
              align="center"
            />

            <LandingCard className="max-w-3xl mx-auto p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1C49C2] flex items-center justify-center text-white font-mono font-bold text-base">
                    A
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0F172A] font-mono">ASCI ACADEMY OF SOFTWARE CRAFT</h3>
                    <span className="text-xs text-[#64748B]">ISO/IEC 17024 Standardized Technical Verification</span>
                  </div>
                </div>
                <LandingBadge variant="status">Cryptographically Confirmed</LandingBadge>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-[#64748B] uppercase">Certified Recipient</span>
                <h4 className="text-xl font-bold text-[#0F172A]">Arjun Mehta — IIT Madras &apos;25</h4>
                <p className="text-xs text-[#475569]">Advanced Distributed Systems &amp; Consensus Architecture (Track CS-409)</p>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs font-mono">
                <span className="text-[#64748B]">SHA-256: 0x8a92f01cd582b99480112d7830b2eeea671049281a9f</span>
                <span className="text-[#0D6EFD] font-bold">Instant Public Hash</span>
              </div>
            </LandingCard>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            14 COMMUNITY (Collegiate Chapter Guild Grid)
            ================================================== */}
        <LandingSection id="community">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="ENGINEERING PEER GUILD"
              headline="Learn with people building the same future."
              supportingText="High-growth engineering is a team sport. Join collegiate study pods, form hackathon squads across top Indian universities, and get your PRs reviewed."
              action={{ label: "Join ASCI Discord", href: "/community" }}
              align="split"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Striver SDE Sheet Sprint", college: "BITS Pilani Chapter", members: "142 Active Members", tag: "Daily 8 PM IST" },
                { title: "Rust Backend HackSquad", college: "IIT Bombay Chapter", members: "3/4 Squad Filled", tag: "₹15L Target" },
                { title: "Zero-Allocation Ring Buffer", college: "NIT Surathkal Chapter", members: "18 Peer Reviews", tag: "Code Review" },
                { title: "Cracking L4 Systems Interviews", college: "Ex-Google SWE AMA", members: "480 Registered", tag: "This Saturday" },
              ].map((comm, idx) => (
                <LandingCard key={idx} className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-[#0D6EFD] font-bold">{comm.tag}</span>
                    <LandingBadge variant="eyebrow">Guild</LandingBadge>
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A]">{comm.title}</h3>
                  <div className="pt-3 border-t border-[#E2E8F0] flex justify-between text-xs text-[#64748B] font-mono">
                    <span>{comm.college}</span>
                    <span className="text-[#0D6EFD] font-bold">Join →</span>
                  </div>
                </LandingCard>
              ))}
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            15 TRUST / PROOF (Placement Outcomes & Metrics)
            ================================================== */}
        <LandingSection bgWhite id="trust">
          <LandingContainer>
            <LandingSectionHeader
              eyebrow="VERIFIED PLACEMENT OUTCOMES"
              headline="Built for the way modern collegiate engineers break in."
              supportingText="Hear from collegiate engineers who converted deep computer science fundamentals, hackathon proof-of-work, and verified diagnostic benchmarks into roles at leading engineering organizations."
              align="left"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Arjun Mehta", role: "Software Engineer", company: "Google India", ctc: "₹48 LPA", quote: "Axel made me trace memory limits, cache misses, and concurrency races. That rigor directly cleared my Google L3 systems design round." },
                { name: "Pooja Krishnan", role: "Backend Engineer", company: "Gravit Systems", ctc: "₹36 LPA", quote: "The Striver DSA arena and Raft capstone meant recruiters just inspected my verifiable on-chain commit ledger." },
                { name: "Devanshu Sharma", role: "Platform Engineer", company: "Razorpay", ctc: "₹32 LPA", quote: "The ATS Resume Diagnostic gave me mathematical feedback on my distributed systems bullets. 3 offers in 40 days." },
              ].map((t, idx) => (
                <LandingCard key={idx} className="flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono font-bold text-[#64748B]">{t.company}</span>
                      <LandingBadge variant="status">{t.ctc}</LandingBadge>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed font-normal">&ldquo;{t.quote}&rdquo;</p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] flex items-center gap-3">
                    <LandingAvatar text={t.name.split(" ").map(n => n[0]).join("")} />
                    <div>
                      <h4 className="text-xs font-bold text-[#0F172A]">{t.name}</h4>
                      <span className="text-[11px] text-[#0D6EFD] font-mono">{t.role}</span>
                    </div>
                  </div>
                </LandingCard>
              ))}
            </div>
          </LandingContainer>
        </LandingSection>

        {/* ==================================================
            16 FINAL CTA (Centered High-Focus Shell)
            ================================================== */}
        <LandingSection id="final-cta" className="py-24 sm:py-32">
          <LandingContainer>
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-xs font-mono font-bold text-[#1C49C2] shadow-2xs">
                <span>START YOUR PATHWAY TODAY</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A]">
                Your engineering journey starts here.
              </h2>

              <p className="text-base text-[#475569] leading-relaxed">
                Learn the skills. Build the proof. Discover the opportunity.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <LandingButton variant="primary" href="/signup">
                  <span>Start Learning Free</span>
                  <ArrowRight className="w-4 h-4" />
                </LandingButton>
                <LandingButton variant="secondary" href="/courses">
                  <span>Explore Curriculum</span>
                </LandingButton>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs font-mono text-[#64748B]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6EFD]" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6EFD]" />
                  <span>474+ free problems</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6EFD]" />
                  <span>Instant sandboxes</span>
                </div>
              </div>
            </div>
          </LandingContainer>
        </LandingSection>
      </main>

      {/* ==================================================
          17 FOOTER (6-Column Hierarchical Directory)
          ================================================== */}
      <footer className="bg-white border-t border-[#E2E8F0] py-16 text-xs text-[#64748B]">
        <LandingContainer asGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-4 space-y-3">
            <LandingLogo />
            <p className="text-xs text-[#475569] leading-relaxed max-w-sm">
              The unified engineering talent platform. Learn core computer science, practice algorithmic problem solving, build verified capstones, and unlock direct hiring opportunities.
            </p>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-2 space-y-2 font-mono">
            <h4 className="font-bold text-[#0F172A] uppercase text-[11px]">Learn</h4>
            <ul className="space-y-1.5">
              <li><Link href="/courses" className="hover:text-[#0D6EFD]">Java 21 LTS</Link></li>
              <li><Link href="/courses" className="hover:text-[#0D6EFD]">Distributed Systems</Link></li>
              <li><Link href="/courses" className="hover:text-[#0D6EFD]">Next.js 16</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-2 space-y-2 font-mono">
            <h4 className="font-bold text-[#0F172A] uppercase text-[11px]">Practice</h4>
            <ul className="space-y-1.5">
              <li><Link href="/dsa" className="hover:text-[#0D6EFD]">Striver A2Z 474</Link></li>
              <li><Link href="/dsa" className="hover:text-[#0D6EFD]">Blind 75 Sheet</Link></li>
              <li><Link href="/competitions" className="hover:text-[#0D6EFD]">National HackSprint</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-2 space-y-2 font-mono">
            <h4 className="font-bold text-[#0F172A] uppercase text-[11px]">Career</h4>
            <ul className="space-y-1.5">
              <li><Link href="/career" className="hover:text-[#0D6EFD]">Top 5% Talent Pass</Link></li>
              <li><Link href="/career" className="hover:text-[#0D6EFD]">ATS Diagnostic</Link></li>
              <li><Link href="/certificates" className="hover:text-[#0D6EFD]">ISO/IEC 17024</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-2 space-y-2 font-mono">
            <h4 className="font-bold text-[#0F172A] uppercase text-[11px]">Trust</h4>
            <ul className="space-y-1.5">
              <li><Link href="/privacy" className="hover:text-[#0D6EFD]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#0D6EFD]">Terms of Service</Link></li>
              <li><span className="text-[#0D6EFD]">• Operational</span></li>
            </ul>
          </div>
        </LandingContainer>
      </footer>
    </div>
  )
}
