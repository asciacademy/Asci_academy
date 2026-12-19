"use client"

import React from "react"
import Link from "next/link"
import { Trophy, Award, FolderGit2, Globe, Linkedin, Github, CheckCircle2, ShieldCheck, Sparkles, ExternalLink } from "lucide-react"

export function CareerProfileIdentity() {
  return (
    <section className="py-14 px-4 sm:px-6 bg-white dark:bg-[#0B0E14] border-t border-gray-200 dark:border-gray-800" data-purpose="career-identity-section">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-[11px] font-mono font-bold tracking-widest text-[#1C49C2] dark:text-[#0D6EFD] uppercase block mb-1">
            VERIFIED PROOF OF WORK
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            The ASCI Career Identity Profile
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1.5">
            Not a static resume. A verifiable engineering ledger demonstrating real skills, shipped code, hackathon wins, and production systems.
          </p>
        </div>

        {/* Profile Card Shell matching Section 8 spec */}
        <div className="rounded-3xl bg-gray-50/70 dark:bg-[#121620] border-2 border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-sm relative overflow-hidden">
          {/* Top Identity Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#1C49C2] to-[#0D6EFD] text-white flex items-center justify-center font-black text-2xl shadow-md">
                T
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                    THEJA
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <ShieldCheck className="w-3 h-3" />
                    VERIFIED
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#1C49C2] dark:text-[#0D6EFD] uppercase tracking-wider block mt-0.5">
                  AI / ML ENGINEER
                </span>
              </div>
            </div>

            {/* Portfolio Links */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-[#1A202C] border border-gray-200 dark:border-gray-700 hover:border-gray-400 text-gray-700 dark:text-gray-300"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-[#1A202C] border border-gray-200 dark:border-gray-700 hover:border-gray-400 text-gray-700 dark:text-gray-300"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://theja.dev"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white dark:bg-[#1A202C] border border-gray-200 dark:border-gray-700 hover:border-gray-400 text-gray-700 dark:text-gray-300"
                title="Personal Portfolio"
              >
                <Globe className="w-4 h-4" />
              </a>
              <Link
                href="/profile"
                className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#0D6EFD] dark:hover:bg-[#D44F00] text-white shadow-sm"
              >
                <span>Edit Profile</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Section 1: SKILLS */}
          <div className="py-6 border-b border-gray-200 dark:border-gray-800">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gray-400 block mb-3">
              VERIFIED SKILLS
            </span>
            <div className="flex flex-wrap gap-2">
              {["Python", "Machine Learning", "LLMs & RAG", "React", "FastAPI", "Vector Databases", "Docker", "Model Context Protocol"].map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#1A202C] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200"
                >
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Section 2: LEARNING PROGRESS */}
          <div className="py-6 border-b border-gray-200 dark:border-gray-800">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gray-400 block mb-3">
              ACTIVE LEARNING CURRICULUM
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white dark:bg-[#1A202C] border border-gray-200/80 dark:border-gray-700 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-900 dark:text-white">ML Engineering Track</span>
                  <span className="font-mono text-[#1C49C2] dark:text-[#0D6EFD]">72%</span>
                </div>
                <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1C49C2] dark:bg-[#0D6EFD] rounded-full w-[72%]" />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-[#1A202C] border border-gray-200/80 dark:border-gray-700 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-900 dark:text-white">LLM &amp; Agents Engineering</span>
                  <span className="font-mono text-[#1C49C2] dark:text-[#0D6EFD]">45%</span>
                </div>
                <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full w-[45%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: PROJECTS & ACHIEVEMENTS in 2 columns */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* PROJECTS */}
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gray-400 block mb-3">
                SHIPPED PROJECTS
              </span>
              <div className="space-y-2.5">
                {[
                  { name: "RAG Knowledge System", desc: "Enterprise hybrid vector search with reciprocal rank fusion", lang: "Python • Pinecone" },
                  { name: "AI Agent Platform", desc: "Autonomous multi-agent planning loops using Model Context Protocol", lang: "TypeScript • Anthropic" },
                  { name: "ML Prediction API", desc: "Real-time streaming inference microservice with FastAPI & Redis", lang: "FastAPI • Docker" },
                ].map((p) => (
                  <div
                    key={p.name}
                    className="p-3.5 rounded-xl bg-white dark:bg-[#1A202C] border border-gray-200/80 dark:border-gray-700"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-900 dark:text-white">● {p.name}</span>
                      <span className="text-[10px] font-mono text-gray-400">{p.lang}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-1">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ACHIEVEMENTS */}
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-gray-400 block mb-3">
                VERIFIED ACHIEVEMENTS
              </span>
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center gap-3">
                  <Trophy className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-gray-900 dark:text-white block">
                      🏆 Hackathon Winner
                    </span>
                    <span className="text-[11px] text-gray-500">1st Place in National Agentic Buildathon 2025</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
                  <Award className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-gray-900 dark:text-white block">
                      🥇 DSA Challenge Champion
                    </span>
                    <span className="text-[11px] text-gray-500">Solved 474+ Curated Interview Problems (100% Deterministic)</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#1C49C2] dark:text-blue-400 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-gray-900 dark:text-white block">
                      🎓 ML Engineering Credential
                    </span>
                    <span className="text-[11px] text-gray-500">ASCI Verified Credential ID #ASCI-2026-ML892</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
