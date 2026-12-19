"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Play, Code2, FolderGit2, Check, ArrowRight, Github, Terminal, Sparkles, ExternalLink } from "lucide-react"
import {
  HandDrawnArrow,
  SquiggleUnderline,
  SparkStar,
  EditorialStamp,
} from "./doodle-library"

export function EditorialBuildSection() {
  const [activeCodeLang, setActiveCodeLang] = useState<"cpp" | "python" | "typescript">("python")
  const [isRunning, setIsRunning] = useState(false)
  const [outputReady, setOutputReady] = useState(true)

  const handleSimulate = () => {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      setOutputReady(true)
    }, 350)
  }

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#161C26] border-b border-[#E2E8F0] dark:border-white/10" data-purpose="editorial-build-section">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header matching Section 15 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EditorialStamp>02 / BUILD</EditorialStamp>
              <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
                {"//"} PROJECT-FIRST ENGINE
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black text-[#111827] dark:text-white tracking-tight uppercase leading-[0.95]">
              DON&apos;T JUST LEARN IT. <br />
              <span className="text-[#F97316]">BUILD IT.</span>
            </h2>

            <div className="flex items-center gap-2 mt-3">
              <p className="font-mono text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300">
                Shipped code beats passive certificates. Connect your GitHub and compile live.
              </p>
              <SparkStar className="w-4 h-4 text-[#FACC15]" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold bg-[#111827] dark:bg-white text-white dark:text-gray-950 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 uppercase tracking-wider"
            >
              <span>EXPLORE ALL PROJECTS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 2-Column Layout: Real Capstones on Left, Interactive Simulator on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Shipped Capstone Artifacts (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {[
              {
                title: "ENTERPRISE RAG KNOWLEDGE SYSTEM",
                category: "AI & MACHINE LEARNING",
                desc: "An intelligent search assistant that reads private documents, answers questions accurately, and cites its sources.",
                stack: ["Python", "FastAPI", "Vector Search", "AI Models"],
                stars: "340 stars",
                repo: "asci-academy/enterprise-rag",
              },
              {
                title: "AUTONOMOUS SWE AGENT WITH MCP",
                category: "SMART TOOLS & AGENTS",
                desc: "An AI coding partner that analyzes code, runs automated tests, and creates clean GitHub pull requests.",
                stack: ["TypeScript", "Next.js", "Docker", "Node.js"],
                stars: "512 stars",
                repo: "asci-academy/swe-agent-mcp",
              },
              {
                title: "DISTRIBUTED RAFT CONSENSUS LOG",
                category: "BACKEND & SERVERS",
                desc: "A fast, crash-resilient distributed storage service that safely synchronizes data across multiple machines.",
                stack: ["Go", "APIs", "PostgreSQL", "Docker"],
                stars: "280 stars",
                repo: "asci-academy/distributed-raft",
              },
            ].map((proj) => (
              <div
                key={proj.title}
                className="group p-6 rounded-3xl bg-[#F5F9FF] dark:bg-[#111827] border-2 border-gray-900/15 dark:border-white/15 hover:border-[#1C49C2] dark:hover:border-[#F97316] transition-all transform hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between pb-3 border-b border-gray-900/10 dark:border-white/10 font-mono text-xs">
                  <span className="font-bold text-[#1C49C2] dark:text-[#F97316] uppercase">
                    {proj.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <Github className="w-3.5 h-3.5" />
                    <span>{proj.stars}</span>
                  </div>
                </div>

                <h4 className="text-xl font-black text-[#111827] dark:text-white mt-3 uppercase tracking-tight group-hover:text-[#1C49C2] dark:group-hover:text-[#F97316] transition-colors">
                  {proj.title}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                  {proj.desc}
                </p>

                <div className="mt-4 pt-3 border-t border-gray-900/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded text-[10px] font-bold bg-white dark:bg-[#1A202C] border border-gray-900/10 text-gray-800 dark:text-gray-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`https://github.com/${proj.repo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#111827] dark:text-white hover:underline"
                  >
                    <span>View Repository</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Live Interactive Code Simulator (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-[#111827] text-white p-6 sm:p-7 border-2 border-gray-900/20 dark:border-white/20 flex flex-col justify-between font-mono">
            <div>
              {/* Simulator Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="ml-2 font-bold text-gray-300">ASCI_SIMULATOR // v2.6</span>
                </div>

                <button
                  onClick={handleSimulate}
                  disabled={isRunning}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F97316] hover:bg-[#ea580c] text-white font-bold text-xs cursor-pointer transition-transform active:scale-95"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{isRunning ? "RUNNING..." : "RUN TEST"}</span>
                </button>
              </div>

              {/* Language Selector Pills */}
              <div className="flex items-center gap-2 my-4">
                {(["python", "cpp", "typescript"] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setActiveCodeLang(lang)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase transition-all cursor-pointer ${
                      activeCodeLang === lang
                        ? "bg-white text-gray-950 font-black"
                        : "bg-white/10 text-gray-400 hover:text-white"
                    }`}
                  >
                    {lang === "python" ? "Python 3.12" : lang === "cpp" ? "C++20" : "TypeScript"}
                  </button>
                ))}
              </div>

              {/* Code Pre Block */}
              <div className="p-3.5 rounded-xl bg-[#090D14] border border-white/10 text-xs leading-relaxed overflow-x-auto text-gray-200">
                <code>
                  {activeCodeLang === "python" && (
                    <>
                      <span className="text-purple-400">def</span>{" "}
                      <span className="text-blue-400">vector_hybrid_search</span>(query_vec, top_k=5):
                      <br />
                      {"    "}scores = cosine_similarity(query_vec, doc_embeddings)
                      <br />
                      {"    "}rrf_rank = reciprocal_rank_fusion(dense=scores, sparse=bm25)
                      <br />
                      {"    "}<span className="text-purple-400">return</span> rrf_rank[:top_k]{" "}
                      <span className="text-gray-500"># 100% Deterministic</span>
                    </>
                  )}
                  {activeCodeLang === "cpp" && (
                    <>
                      <span className="text-purple-400">int</span>{" "}
                      <span className="text-blue-400">findMaxSubarray</span>(
                      <span className="text-purple-400">const</span> std::vector&lt;
                      <span className="text-purple-400">int</span>&gt;&amp; nums) &#123;
                      <br />
                      {"    "}int maxSoFar = nums[0], curr = nums[0];
                      <br />
                      {"    "}for (size_t i = 1; i &lt; nums.size(); ++i) &#123;
                      <br />
                      {"        "}curr = std::max(nums[i], curr + nums[i]);
                      <br />
                      {"        "}maxSoFar = std::max(maxSoFar, curr);
                      <br />
                      {"    "}&#125;
                      <br />
                      {"    "}<span className="text-purple-400">return</span> maxSoFar;
                      <br />
                      &#125;
                    </>
                  )}
                  {activeCodeLang === "typescript" && (
                    <>
                      <span className="text-purple-400">export async function</span>{" "}
                      <span className="text-blue-400">executeAgentStep</span>(agent: Agent) &#123;
                      <br />
                      {"    "}const toolCall = await agent.plan(prompt);
                      <br />
                      {"    "}const result = await mcpClient.callTool(toolCall);
                      <br />
                      {"    "}<span className="text-purple-400">return</span> agent.reflect(result);
                      <br />
                      &#125;
                    </>
                  )}
                </code>
              </div>

              {/* Execution Telemetry Status */}
              <div className="mt-4 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs">
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    <span>✓ 42/42 TEST SUITES PASSED</span>
                  </span>
                  <span>1.2ms LATENCY</span>
                </div>
                <span className="block text-[10px] text-emerald-300/70 mt-1">
                  Memory: 14.8MB • Verified by ASCI Automated Test Harness
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
              <span>Ready to practice on live LeetCode/DSA problems?</span>
              <Link href="/dsa" className="font-bold text-[#F97316] hover:underline">
                DSA Arena →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
