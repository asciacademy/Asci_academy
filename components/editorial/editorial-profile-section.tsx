"use client"

import React from "react"
import Link from "next/link"
import { Trophy, Award, Github, Linkedin, Globe, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react"
import { SparkStar, EditorialStamp } from "./doodle-library"

export function EditorialProfileSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#161C26] border-b border-[#E2E8F0] dark:border-white/10" data-purpose="editorial-profile-section">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EditorialStamp>05 / IDENTITY</EditorialStamp>
              <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
                {"//"} PROOF-OF-WORK LEDGER
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black text-[#111827] dark:text-white tracking-tight uppercase leading-[0.95]">
              VERIFIED CAREER <br />
              <span className="text-[#0D6EFD]">IDENTITY.</span>
            </h2>

            <div className="flex items-center gap-2 mt-3">
              <p className="font-mono text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300">
                More than an avatar. A living, recruiter-recognized engineering credential ledger.
              </p>
              <SparkStar className="w-4 h-4 text-[#FACC15]" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold bg-[#111827] dark:bg-white text-white dark:text-gray-950 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 uppercase tracking-wider"
            >
              <span>VIEW YOUR PROFILE</span>
            </Link>
          </div>
        </div>

        {/* Identity Card Poster matching Section 19 */}
        <div className="rounded-3xl bg-[#F5F9FF] dark:bg-[#111827] border border-[#E2E8F0] dark:border-white/10 p-8 sm:p-10 font-mono">
          {/* Top Row: Name, Role, Links */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#1C49C2] text-white flex items-center justify-center font-black text-2xl">
                T
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                    THEJA
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    VERIFIED_ENGINEER
                  </span>
                </div>
                <span className="text-xs font-bold text-[#1C49C2] dark:text-[#F97316] uppercase">
                  ROLE TARGET: AI / ML ENGINEER
                </span>
              </div>
            </div>

            {/* Social / Portfolio */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#161C26] border border-gray-900/10 text-gray-800 dark:text-gray-200 hover:border-gray-900"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#161C26] border border-gray-900/10 text-gray-800 dark:text-gray-200 hover:border-gray-900"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://theja.dev"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#161C26] border border-gray-900/10 text-gray-800 dark:text-gray-200 hover:border-gray-900"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Section 1: Skills */}
          <div className="py-6 border-b border-gray-900/10 dark:border-white/10">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-3">
              VERIFIED SKILLS
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              {["Python", "Machine Learning", "LLMs & RAG", "React", "FastAPI", "Vector DBs", "Docker", "Model Context Protocol"].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-lg bg-white dark:bg-[#161C26] border border-gray-900/10 text-gray-900 dark:text-gray-200 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{s}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Section 2: Progress & Achievements in 2 columns */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
            {/* Shipped Projects */}
            <div>
              <span className="font-bold text-gray-400 uppercase tracking-widest block mb-3">
                SHIPPED PROJECTS
              </span>
              <div className="space-y-2">
                {[
                  { name: "RAG Knowledge System", desc: "FastAPI + Pinecone hybrid retrieval", stars: "340 stars" },
                  { name: "AI Agent Platform", desc: "Autonomous MCP tool coordination", stars: "512 stars" },
                  { name: "ML Prediction API", desc: "Streaming low-latency microservice", stars: "190 stars" },
                ].map((p) => (
                  <div key={p.name} className="p-3 bg-white dark:bg-[#161C26] rounded-xl border border-gray-900/10">
                    <div className="flex justify-between font-bold">
                      <span className="text-gray-900 dark:text-white">● {p.name}</span>
                      <span className="text-gray-400">{p.stars}</span>
                    </div>
                    <span className="text-[11px] text-gray-500 block mt-0.5">{p.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <span className="font-bold text-gray-400 uppercase tracking-widest block mb-3">
                ACHIEVEMENTS &amp; CREDENTIALS
              </span>
              <div className="space-y-2">
                <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center gap-2.5">
                  <Trophy className="w-4 h-4 text-purple-600" />
                  <div>
                    <span className="font-bold text-gray-900 dark:text-white block">🏆 Hackathon Winner</span>
                    <span className="text-[11px] text-gray-500">1st Place in National Agentic Buildathon</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-amber-600" />
                  <div>
                    <span className="font-bold text-gray-900 dark:text-white block">🥇 DSA Challenge Champion</span>
                    <span className="text-[11px] text-gray-500">Solved 474+ Curated Interview Challenges</span>
                  </div>
                </div>

                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#1C49C2]" />
                  <div>
                    <span className="font-bold text-gray-900 dark:text-white block">🎓 ML Engineering Credential</span>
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
