"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Trophy,
  Calendar,
  Users,
  Briefcase,
  ArrowRight,
  MapPin,
  CheckCircle2,
  Clock,
  Sparkles,
  Award,
  Terminal,
  Code,
  Gauge,
  Network,
  BrainCircuit,
  Blocks,
  Server,
  Microscope,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { LandingContainer, SectionHeader, AsciBadge } from "./shared"
import { cn } from "@/lib/utils"

export function ChallengesAndCompetitions() {
  const challenges = [
    {
      title: "Algorithmic Sprint #42: Graph Traversal & Dynamic Programming",
      host: "ASCI Academy",
      status: "Live Now",
      statusVariant: "gold" as const,
      deadline: "2 Days Left",
      difficulty: "Intermediate",
      participants: 418,
      tags: ["Graphs", "Dynamic Programming", "Dijkstra"],
      href: "/competitions",
      icon: Terminal,
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    },
    {
      title: "National Student Hackathon: Autonomous Agent Systems",
      host: "ASCI Sponsored",
      status: "Registration Open",
      statusVariant: "sapphire" as const,
      deadline: "5 Days Left",
      difficulty: "Advanced",
      prize: "₹10,00,000 Prize Pool",
      participants: 1240,
      tags: ["Agentic Loops", "Function Calling", "Evals"],
      href: "/competitions",
      icon: Code,
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    },
    {
      title: "Core Systems Optimization: Zero-Allocation Web Engine",
      host: "ASCI Pro",
      status: "Ranked",
      statusVariant: "sapphire" as const,
      deadline: "Starts in 4 Days",
      difficulty: "Hard",
      prize: "Fast-track Interviews",
      participants: 580,
      tags: ["Rust / C++", "Memory Allocation", "Network I/O"],
      href: "/competitions",
      icon: Gauge,
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg",
    },
    {
      title: "Distributed Data Challenge: 100k RPS Under 10ms",
      host: "ASCI Academy",
      status: "Upcoming",
      statusVariant: "neutral" as const,
      deadline: "Starts in 7 Days",
      difficulty: "Hard",
      prize: "₹5,00,000 Pool",
      participants: 720,
      tags: ["Go", "Distributed Caching", "Rate Limiting"],
      href: "/competitions",
      icon: Network,
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg",
    },
  ]

  return (
    <section id="challenges" className="w-full py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#0E131F] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <SectionHeader
          title="Competitive Hackathons & Challenges"
          description="Compete in timed engineering sprints, algorithmic contests, and flagship hackathons with ₹25L+ prize pools."
          action={{
            label: "View All Contests",
            href: "/competitions",
          }}
        />

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            hidden: { opacity: 0 }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {challenges.map((c) => (
            <motion.div
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 20 }
              }}
              key={c.title}
              className="group flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 hover:border-[#1C4980]/40 dark:hover:border-blue-500/40 transition-all duration-200 shadow-xs hover:shadow-lg hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-11 h-11 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 shadow-2xs group-hover:scale-105 transition-transform duration-200 overflow-hidden p-2 flex items-center justify-center shrink-0">
                    {c.logoUrl ? (
                      <img src={c.logoUrl} alt="" className="w-full h-full object-contain" />
                    ) : (
                      c.icon && <c.icon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    )}
                  </div>
                  <AsciBadge variant={c.statusVariant} size="sm">
                    {c.status}
                  </AsciBadge>
                </div>

                <div className="mb-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
                    <span>{c.host}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1C4980] dark:text-blue-400 inline" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-[#1C4980] dark:group-hover:text-blue-400 transition-colors">
                    {c.title}
                  </h3>
                </div>

                {/* Unstop Prize Highlight Banner */}
                {c.prize ? (
                  <div className="mb-3.5 px-3 py-2 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200/90 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 text-xs font-bold flex items-center justify-between shadow-2xs">
                    <span className="flex items-center gap-1.5 truncate">
                      <Trophy className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="truncate">{c.prize}</span>
                    </span>
                    <span className="text-[9px] uppercase font-mono font-bold text-amber-700 dark:text-amber-400 bg-amber-200/60 dark:bg-amber-900/60 px-1.5 py-0.5 rounded shrink-0">Pool</span>
                  </div>
                ) : (
                  <div className="mb-3.5 px-3 py-2 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/50 text-[#1C4980] dark:text-blue-300 text-xs font-semibold flex items-center justify-between shadow-2xs">
                    <span className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#1C4980] dark:text-blue-400 shrink-0" />
                      <span>Verified Badges</span>
                    </span>
                    <span className="text-[9px] uppercase font-mono font-bold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/60 px-1.5 py-0.5 rounded shrink-0">Official</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 text-[10px] font-medium rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-3.5 pt-3 border-t border-slate-100 dark:border-white/5">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {c.deadline}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    {c.participants.toLocaleString()} Registered
                  </span>
                </div>
                <Link
                  href={c.href}
                  className="flex items-center justify-center gap-1.5 w-full h-10 rounded-xl bg-[#1C4980] hover:bg-[#153a66] text-xs font-semibold text-white shadow-xs hover:shadow-md transition-all group/btn"
                >
                  <span>Register Now</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </LandingContainer>
    </section>
  )
}

export function CareerOpportunities() {
  const [filter, setFilter] = useState<"All" | "Internships" | "Full-Time" | "Apprenticeships">("All")

  const pipelineSteps = [
    { step: "01", name: "Learn", desc: "Complete rigorous track roadmaps" },
    { step: "02", name: "Build", desc: "Deploy capstones with code reviews" },
    { step: "03", name: "Assess", desc: "Pass timed compiler sandbox challenges" },
    { step: "04", name: "Verify", desc: "Receive cryptographic SHA-256 certificate" },
    { step: "05", name: "Apply", desc: "Direct referral to hiring engineering teams" },
  ]

  const opportunities = [
    {
      title: "Junior AI Systems Engineer",
      company: "ASCI Talent Network",
      type: "Full-Time",
      location: "Remote / Hybrid",
      compensation: "₹12 – 18 LPA",
      requiredSkills: ["Python", "FastAPI", "Vector DBs", "RAG Architecture"],
      deadline: "Rolling Intake",
      href: "/career",
      icon: BrainCircuit,
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    },
    {
      title: "Full Stack Engineer Intern",
      company: "Product Studio Partner",
      type: "Internships",
      location: "Bangalore / Remote",
      compensation: "₹40k – 60k / Month",
      requiredSkills: ["Next.js 15", "TypeScript", "PostgreSQL", "Tailwind"],
      deadline: "4 Days Left",
      href: "/career",
      icon: Blocks,
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    },
    {
      title: "Distributed Systems Apprentice",
      company: "Cloud Infrastructure Lab",
      type: "Apprenticeships",
      location: "Remote",
      compensation: "Paid 6-Month Intensive",
      requiredSkills: ["Go or Rust", "Docker", "Algorithms", "Concurrency"],
      deadline: "2 Weeks Left",
      href: "/career",
      icon: Server,
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    },
    {
      title: "Machine Learning Research Intern",
      company: "Applied AI Partner Group",
      type: "Internships",
      location: "Remote",
      compensation: "₹45k / Month",
      requiredSkills: ["PyTorch", "Hugging Face", "LLM Evaluation"],
      deadline: "Rolling Intake",
      href: "/career",
      icon: Microscope,
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg",
    },
  ]

  const filteredOpportunities =
    filter === "All" ? opportunities : opportunities.filter((o) => o.type === filter)

  return (
    <section id="career" className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <SectionHeader
          title="Direct Industry Placement"
          description="A direct bridge connecting verified student code artifacts to tech engineering teams looking for proven talent."
          action={{
            label: "Explore Opportunities",
            href: "/career",
          }}
        />

        {/* Visual Career Pipeline Strip */}
        <div className="mb-10 p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#1C4980] dark:text-blue-400 mb-4">
            The Verified Talent Pipeline
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {pipelineSteps.map((step) => (
              <div key={step.name} className="relative flex flex-col">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-7 h-7 rounded-full bg-blue-50 text-[#1C4980] dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/80 text-xs font-bold flex items-center justify-center shrink-0">
                    {step.step}
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{step.name}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-9">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {(["All", "Internships", "Full-Time", "Apprenticeships"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer select-none",
                filter === t
                  ? "bg-[#1C4980] text-white shadow-xs"
                  : "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-200/80 dark:hover:bg-white/10 hover:text-[#1C4980]"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Opportunities Card Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredOpportunities.map((op) => (
              <motion.div
                key={op.title}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="group flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 hover:border-[#1C4980]/40 dark:hover:border-blue-500/40 transition-all duration-200 shadow-xs hover:shadow-lg hover:-translate-y-1"
              >
              <div>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 shadow-2xs group-hover:scale-105 transition-transform duration-200 overflow-hidden p-2 flex items-center justify-center shrink-0">
                    {op.logoUrl ? (
                      <img src={op.logoUrl} alt="" className="w-full h-full object-contain" />
                    ) : (
                      op.icon && <op.icon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">
                      {op.company} • {op.type}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-tight line-clamp-2 group-hover:text-[#1C4980] dark:group-hover:text-blue-400 transition-colors">
                      {op.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{op.location}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200/80 text-[#1C4980] dark:text-blue-300 text-xs font-bold">
                    <Award className="w-3.5 h-3.5" />
                    <span>{op.compensation}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {op.requiredSkills.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-0.5 text-[10px] font-medium rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/5"
                    >
                      {s}
                    </span>
                  ))}
                  {op.requiredSkills.length > 3 && (
                    <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-slate-200/60 dark:border-white/5">
                      +{op.requiredSkills.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-4 pt-3 border-t border-slate-100 dark:border-white/5">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {op.deadline}
                  </span>
                </div>
                <Link
                  href={op.href}
                  className="flex items-center justify-center w-full h-10 rounded-xl bg-blue-50 text-[#1C4980] hover:bg-[#1C4980] hover:text-white dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-[#1C4980] dark:hover:text-white text-xs font-semibold transition-colors shadow-2xs"
                >
                  Apply Now
                </Link>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>
      </LandingContainer>
    </section>
  )
}
