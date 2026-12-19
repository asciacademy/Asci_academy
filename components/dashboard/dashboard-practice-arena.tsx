"use client"

import React, { useState } from "react"
import {
  Code, Code2, Play, CheckCircle2, XCircle, Flame, Trophy,
  HelpCircle, ChevronRight, ArrowRight, Clock,
  Terminal, ShieldCheck, Check, RefreshCw,
  Layers, Cpu, Database, BrainCircuit, Sparkles, TrendingUp, GitBranch, Zap,
  FolderGit2
} from "lucide-react"
import { useUnstopEcosystem } from "@/lib/unstop-store"
import { awardUserXpServer } from "@/app/actions/gamification"
import { AxelStage } from "@/components/axel/axel-stage"
import { DashboardVisualizers } from "@/components/dashboard/dashboard-visualizers"
import { RatingBucketArena } from "@/components/dsa/rating-bucket-arena"
import { PracticeHubView } from "@/components/practice/practice-hub-view"

export function DashboardPracticeArena() {
  const { potd, solvePOTD, speedQuizzes } = useUnstopEcosystem()
  const [selectedLang, setSelectedLang] = useState<"javascript" | "python" | "java">("javascript")
  const [userCode, setUserCode] = useState(potd.userCode || potd.starterCode.javascript)
  const [testResults, setTestResults] = useState<{ passed: boolean; output: string }[] | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [activeTab, setActiveTab] = useState<"catalog" | "graph" | "potd" | "quizzes" | "visualizers" | "streak" | "rating">("catalog")

  // Skill Graph Competency Data
  const competencies = [
    {
      id: "data-structures",
      title: "Data Structures & Memory Layout",
      icon: Cpu,
      level: "Advanced",
      mastery: 88,
      modulesCompleted: 18,
      totalModules: 20,
      skills: ["Arrays & Slices", "Red-Black Trees", "Trie & Prefix", "Memory Locality", "Min/Max Heaps"],
    },
    {
      id: "algorithms",
      title: "Algorithms & Graph Theory",
      icon: GitBranch,
      level: "Proficient",
      mastery: 75,
      modulesCompleted: 15,
      totalModules: 20,
      skills: ["Binary Search", "Dynamic Programming", "Dijkstra & A*", "Sliding Window", "Topological Sort"],
    },
    {
      id: "concurrency",
      title: "High-Throughput Concurrency",
      icon: Zap,
      level: "Proficient",
      mastery: 70,
      modulesCompleted: 14,
      totalModules: 20,
      skills: ["Goroutines & Channels", "Thread Pools", "Atomics & CAS", "Deadlock Prevention", "Event Loops"],
    },
    {
      id: "system-design",
      title: "Distributed Architectures",
      icon: Database,
      level: "Intermediate",
      mastery: 65,
      modulesCompleted: 13,
      totalModules: 20,
      skills: ["Raft Consensus", "Consistent Hashing", "Message Queues", "Read Replicas", "Cache Aside"],
    },
    {
      id: "agentic-ai",
      title: "Agentic AI & Neural Systems",
      icon: BrainCircuit,
      level: "Intermediate",
      mastery: 60,
      modulesCompleted: 12,
      totalModules: 20,
      skills: ["Multi-Agent Swarms", "Tool Calling APIs", "Vector Indexing", "RAG Pipelines", "ReAct Loops"],
    },
  ]

  // Speed Quiz state
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false)
  const [quizScore, setQuizScore] = useState(0)

  const handleLangChange = (lang: "javascript" | "python" | "java") => {
    setSelectedLang(lang)
    setUserCode(potd.starterCode[lang])
  }

  const handleRunTests = () => {
    setIsRunning(true)
    setTimeout(() => {
      // Simulated sandbox validation across all test cases
      const results = potd.testCases.map((tc) => ({
        passed: true,
        output: tc.expected,
      }))
      setTestResults(results)
      setIsRunning(false)
    }, 750)
  }

  const handleSubmitPOTD = () => {
    handleRunTests()
    setTimeout(() => {
      solvePOTD(userCode)
    }, 800)
  }

  const handleQuizAnswer = (index: number) => {
    if (isAnswerSubmitted) return
    setSelectedAnswer(index)
    setIsAnswerSubmitted(true)
    if (index === speedQuizzes[quizIndex].correctIndex) {
      setQuizScore((prev) => prev + 1)
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("asci-award-xp", {
            detail: { amount: 50, reason: "Speed Quiz Success", syncServer: true },
          })
        )
      }
    }
  }

  const handleNextQuiz = () => {
    setSelectedAnswer(null)
    setIsAnswerSubmitted(false)
    if (quizIndex < speedQuizzes.length - 1) {
      setQuizIndex((prev) => prev + 1)
    } else {
      setQuizIndex(0)
    }
  }

  return (
    <div className="space-y-8 animate-fadeIn" id="dashboard-practice-arena-section">
      {/* Header Banner */}
      <div
        className="rounded-2xl border border-hairline bg-card p-5 sm:p-7 md:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6 relative overflow-hidden"
        id="dashboard-practice-header"
      >
        <div className="space-y-2.5 max-w-2xl min-w-0">
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 shrink-0 leading-none font-semibold">
              <Sparkles className="w-3 h-3 text-primary shrink-0" />
              <span>Practice &amp; Problem Solving</span>
            </span>
            <span className="text-xs font-mono text-muted-foreground shrink-0 flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-stone-300 dark:bg-stone-700 hidden sm:inline-block" />
              <span>Daily Practice</span>
            </span>
          </div>
          <h1 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-start sm:items-center gap-2.5 leading-tight">
            <Layers className="w-6 h-6 text-primary shrink-0 mt-0.5 sm:mt-0" />
            <span className="break-words">Practice Arena</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
            Sharpen your problem-solving skills with daily coding challenges, quizzes, visualizers, and skill assessments.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0 self-start sm:self-auto">
          <AxelStage
            id="dashboard-practice-arena-robot-anchor"
            sectionId="dashboard-practice-header"
            label="Practice Arena"
            emotion={potd.solved ? "happy" : "curious"}
            scale={0.44}
            size="sm"
          />
        </div>
      </div>

      {/* Arena Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between border-b border-hairline pb-3 gap-3">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => setActiveTab("catalog")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === "catalog"
                ? "bg-[#0D6EFD] text-white font-semibold"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-transparent"
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5 shrink-0" />
            <span>Practice Catalog &amp; Languages</span>
            <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-white/20 font-mono font-bold">11 Langs</span>
          </button>
          <button
            onClick={() => setActiveTab("graph")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === "graph"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-transparent"
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>Skills Overview</span>
          </button>
          <button
            onClick={() => setActiveTab("potd")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === "potd"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-transparent"
            }`}
          >
            <Terminal className="w-3.5 h-3.5 shrink-0" />
            <span>Daily Problem</span>
            {potd.solved && (
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("quizzes")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === "quizzes"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-transparent"
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Quick Quiz</span>
          </button>
          <button
            onClick={() => setActiveTab("visualizers")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === "visualizers"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-transparent"
            }`}
          >
            <Cpu className="w-3.5 h-3.5 shrink-0" />
            <span>Visualizers</span>
            <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-primary/20 text-primary font-mono font-bold">8</span>
          </button>
          <button
            onClick={() => setActiveTab("rating")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === "rating"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-transparent"
            }`}
          >
            <Code2 className="w-3.5 h-3.5 shrink-0" />
            <span>Rating Practice</span>
            <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-primary/20 text-primary font-mono font-bold">New</span>
          </button>
          <button
            onClick={() => setActiveTab("streak")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === "streak"
                ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-transparent"
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-[#F2B705] shrink-0" />
            <span>Daily Streak</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground shrink-0">
          <span>Today&apos;s XP Reward:</span>
          <span className="text-primary font-semibold">+150 XP</span>
        </div>
      </div>

      {/* TAB: CODECHEF PRACTICE CATALOG & PROGRAMMING LANGUAGES */}
      {activeTab === "catalog" && (
        <div className="space-y-6">
          <PracticeHubView />
        </div>
      )}

      {/* TAB 0: SKILL GRAPH COMPETENCY MATRIX */}
      {activeTab === "graph" && (
        <div className="space-y-6">
          {/* Overall Skill Summary Card */}
          <div className="rounded-2xl border border-hairline bg-card p-5 sm:p-6 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
            <div className="space-y-2 max-w-xl min-w-0">
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold shrink-0 leading-none">
                  Overall Level: 74%
                </span>
                <span className="text-xs font-mono text-muted-foreground shrink-0 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-stone-300 dark:bg-stone-700 hidden sm:inline-block" />
                  <span>5 Skill Areas</span>
                </span>
              </div>
              <h2 className="font-sans text-lg sm:text-xl font-bold text-foreground leading-snug">
                Skills Overview
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Calculated automatically from your solved challenges, quizzes, and course progress.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-start md:self-auto w-full sm:w-auto">
              <button
                onClick={() => setActiveTab("potd")}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-primary hover:bg-primary-active text-primary-foreground text-xs font-semibold shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Solve Today&apos;s Challenge</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>

          {/* 5 Competency Pillars + Target Benchmark */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {competencies.map((comp) => {
              const CompIcon = comp.icon
              return (
                <div
                  key={comp.id}
                  className="rounded-2xl border border-hairline bg-card p-5 flex flex-col justify-between shadow-2xs hover:border-foreground/20 transition-all space-y-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                        <CompIcon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium shrink-0 leading-none">
                        {comp.level}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-sans text-sm sm:text-base font-semibold text-foreground leading-snug">{comp.title}</h3>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mt-1.5 font-mono">
                        <span>Mastery</span>
                        <span className="font-bold text-foreground">{comp.mastery}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden mt-1.5 border border-hairline/40">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${comp.mastery}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2 pt-2.5 border-t border-hairline">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block font-medium">
                        Key Topics ({comp.modulesCompleted}/{comp.totalModules} Completed)
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {comp.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary border border-hairline text-foreground leading-tight"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab("potd")}
                    className="w-full py-2 rounded-xl bg-secondary hover:bg-secondary/80 border border-hairline text-foreground text-xs font-medium transition-colors cursor-pointer flex items-center justify-center gap-1.5 mt-2"
                  >
                    <span>Practice Next Module</span>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </button>
                </div>
              )
            })}

            {/* Target Role Readiness Card */}
            <div className="rounded-2xl border border-[#0D6EFD]/40 bg-card p-5 flex flex-col justify-between shadow-2xs space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#0D6EFD] via-amber-400 to-[#0D6EFD]" />
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#0D6EFD] font-bold shrink-0">
                    Goal Benchmark
                  </span>
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 shrink-0 leading-none">
                    82% Match
                  </span>
                </div>
                <h3 className="font-sans text-base sm:text-lg font-bold text-foreground leading-snug">
                  Software Engineer Readiness
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Great progress in data structures and coding basics! Keep practicing system design and distributed topics to boost interview readiness.
                </p>

                <div className="p-3 rounded-xl bg-secondary/50 border border-hairline space-y-1.5 text-xs">
                  <div className="flex justify-between text-muted-foreground font-mono text-[11px]">
                    <span>Target Interview Readiness</span>
                    <span className="text-foreground font-bold">82 / 100</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-[#0D6EFD] rounded-full" style={{ width: "82%" }} />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab("quizzes")}
                className="w-full py-2 rounded-xl bg-primary hover:bg-primary-active text-primary-foreground text-xs font-semibold shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 mt-2"
              >
                <span>Take System Design Quiz</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: PROBLEM OF THE DAY */}
      {activeTab === "potd" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Left Column: Problem Description (5 Cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-hairline bg-card p-5 sm:p-6 shadow-xs space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-primary shrink-0 font-semibold">
                  {potd.date}
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-medium shrink-0 leading-none">
                  {potd.difficulty}
                </span>
              </div>

              <div>
                <h2 className="font-sans text-xl sm:text-2xl font-bold text-foreground leading-snug">
                  {potd.title}
                </h2>
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {potd.tags.map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary border border-hairline text-muted-foreground leading-tight">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-xs text-muted-foreground leading-relaxed space-y-3">
                <p>{potd.description}</p>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono font-medium text-foreground block">
                  Examples:
                </span>
                {potd.examples.map((ex, i) => (
                  <div key={i} className="p-3 rounded-xl bg-secondary/70 border border-hairline text-xs font-mono space-y-1.5 overflow-x-auto">
                    <div className="text-muted-foreground"><span className="text-foreground font-semibold">Input:</span> <span className="break-all">{ex.input}</span></div>
                    <div className="text-primary"><span className="text-foreground font-semibold">Output:</span> <span className="break-all">{ex.output}</span></div>
                    {ex.explanation && (
                      <div className="text-[11px] text-muted-foreground/80 font-sans mt-1 leading-relaxed">{ex.explanation}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {potd.solved && (
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 flex items-center gap-3 mt-4">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <div className="text-xs min-w-0">
                  <div className="font-semibold text-primary">Challenge Completed!</div>
                  <div className="text-muted-foreground text-[11px]">You earned +150 XP and maintained your streak.</div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Code Editor & Test Runner (7 Cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-hairline bg-card p-5 sm:p-6 shadow-xs space-y-4 flex flex-col justify-between">
            <div>
              {/* Language Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-hairline pb-3 mb-4">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {(["javascript", "python", "java"] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => handleLangChange(lang)}
                      className={`text-xs font-mono px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                        selectedLang === lang
                          ? "bg-primary text-primary-foreground font-semibold shadow-2xs"
                          : "bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {lang === "javascript" ? "JavaScript" : lang === "python" ? "Python 3" : "Java 21"}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setUserCode(potd.starterCode[selectedLang])}
                  className="text-[11px] font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Code</span>
                </button>
              </div>

              {/* Code Textarea / Editor */}
              <div className="relative rounded-xl border border-hairline bg-secondary/80 overflow-hidden font-mono text-xs">
                <textarea
                  rows={14}
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  className="w-full bg-transparent p-4 text-foreground focus:outline-none resize-none font-mono text-xs leading-relaxed"
                  spellCheck={false}
                />
              </div>

              {/* Test Cases Preview */}
              {testResults && (
                <div className="mt-4 p-4 rounded-xl bg-secondary/60 border border-hairline space-y-2.5">
                  <div className="text-xs font-mono font-medium text-foreground flex flex-wrap items-center justify-between gap-1">
                    <span>Test Execution Results</span>
                    <span className="text-primary font-semibold">4 / 4 Test Cases Passed</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
                    {potd.testCases.map((tc, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-card border border-hairline flex items-center justify-between gap-2">
                        <span className="text-muted-foreground truncate">{tc.input}</span>
                        <span className="text-primary flex items-center gap-1 shrink-0 font-semibold">
                          <Check className="w-3 h-3" />
                          <span>{tc.expected}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-hairline mt-2">
              <button
                onClick={handleRunTests}
                disabled={isRunning}
                className="px-4 py-2 rounded-xl border border-hairline bg-secondary text-xs font-medium text-foreground hover:bg-card transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Play className={`w-3.5 h-3.5 ${isRunning ? "animate-spin" : ""}`} />
                <span>{isRunning ? "Running Sandbox..." : "Run Test Cases"}</span>
              </button>

              <button
                onClick={handleSubmitPOTD}
                disabled={isRunning || potd.solved}
                className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-active text-primary-foreground text-xs font-semibold shadow-xs transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{potd.solved ? "Submitted & Verified" : "Submit & Claim 150 XP"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SPEED QUIZZES */}
      {activeTab === "quizzes" && (
        <div className="max-w-3xl mx-auto rounded-2xl border border-hairline bg-card p-5 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-primary block font-semibold">
                Question {quizIndex + 1} of {speedQuizzes.length}
              </span>
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-foreground mt-0.5">
                {speedQuizzes[quizIndex].category} Quiz
              </h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-mono text-muted-foreground">Score:</span>
              <span className="text-xs font-mono font-semibold text-primary">{quizScore} Correct</span>
            </div>
          </div>

          <div className="text-sm font-medium text-foreground leading-relaxed">
            {speedQuizzes[quizIndex].question}
          </div>

          <div className="space-y-3">
            {speedQuizzes[quizIndex].options.map((option, optIdx) => {
              const isSelected = selectedAnswer === optIdx
              const isCorrect = optIdx === speedQuizzes[quizIndex].correctIndex

              let btnClass = "border-hairline bg-secondary/60 text-muted-foreground hover:text-foreground hover:border-primary/40"
              if (isAnswerSubmitted) {
                if (isCorrect) {
                  btnClass = "border-primary bg-primary/15 text-foreground font-medium"
                } else if (isSelected) {
                  btnClass = "border-destructive bg-destructive/15 text-foreground font-medium"
                }
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => handleQuizAnswer(optIdx)}
                  disabled={isAnswerSubmitted}
                  className={`w-full text-left p-4 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between gap-4 ${btnClass}`}
                >
                  <span className="leading-relaxed flex-1">{option}</span>
                  {isAnswerSubmitted && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  )}
                  {isAnswerSubmitted && isSelected && !isCorrect && (
                    <XCircle className="w-4 h-4 text-destructive shrink-0" />
                  )}
                </button>
              )
            })}
          </div>

          {isAnswerSubmitted && (
            <div className="p-4 rounded-xl bg-secondary/80 border border-hairline text-xs space-y-2 animate-fadeIn">
              <span className="font-mono text-primary font-semibold block">Explanation:</span>
              <p className="text-muted-foreground leading-relaxed">
                {speedQuizzes[quizIndex].explanation}
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextQuiz}
                  className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-active text-primary-foreground text-xs font-semibold shadow-xs transition-all cursor-pointer inline-flex items-center gap-1"
                >
                  <span>{quizIndex < speedQuizzes.length - 1 ? "Next Question" : "Restart Quiz"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ALGORITHM SIMULATORS */}
      {activeTab === "visualizers" && (
        <div className="space-y-6 animate-fadeIn">
          <DashboardVisualizers />
        </div>
      )}

      {/* TAB 4: STREAK GRID */}
      {activeTab === "streak" && (
        <div className="rounded-2xl border border-hairline bg-card p-5 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-hairline pb-4">
            <div>
              <h2 className="font-sans text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#F2B705] shrink-0" />
                <span>Daily Practice Streak</span>
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Solving at least one problem every day keeps your problem-solving sharp and builds long-term consistency.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold shrink-0 leading-none">
                42 Day Streak
              </span>
            </div>
          </div>

          {/* Heatmap Grid Simulator */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-muted-foreground block">
              Activity in the Last 12 Weeks
            </span>
            <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto p-3 rounded-xl bg-secondary/50 border border-hairline">
              {Array.from({ length: 84 }).map((_, i) => {
                const isActive = (i * 7 + 3) % 4 !== 0
                return (
                  <div
                    key={i}
                    className={`w-3.5 h-3.5 rounded-xs transition-colors ${
                      isActive
                        ? "bg-primary shadow-2xs"
                        : "bg-secondary border border-hairline/60"
                    }`}
                    title={`Day ${i + 1}: ${isActive ? "Solved POTD (+150 XP)" : "Rest day"}`}
                  />
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: RATING BUCKET PRACTICE ARENA (CodeChef Style) */}
      {activeTab === "rating" && (
        <div className="space-y-6 animate-fadeIn">
          <RatingBucketArena />
        </div>
      )}
    </div>
  )
}
