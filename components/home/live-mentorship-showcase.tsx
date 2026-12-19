"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Users,
  Video,
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  FileCheck,
  ShieldCheck,
  Star,
} from "lucide-react"
import { LiveMentorStageVisual } from "@/components/visuals/live-mentor-stage-visual"


const MENTOR_FEATURES = [

  {
    icon: Video,
    title: "Weekly Live Interactive Labs",
    description:
      "Every Saturday & Sunday, build real-world AI agents and full-stack apps together in real-time. Ask questions, pair program, and get unblocked live.",
    stat: "2x / Week",
  },
  {
    icon: Users,
    title: "1-on-1 Personal Mentorship",
    description:
      "Book dedicated private 30-minute video slots with senior software engineers. Get deep code reviews, architectural advice, and personal career direction.",
    stat: "Unlimited Slots",
  },
  {
    icon: FileCheck,
    title: "Portfolio & Resume Audits",
    description:
      "Turn your GitHub projects into irresistible portfolio proof. Mentors inspect your commit history, clean up documentation, and tailor your resume for ATS systems.",
    stat: "100% Guaranteed",
  },
  {
    icon: ShieldCheck,
    title: "Mock Technical Interviews",
    description:
      "Simulate FAANG and top startup technical interview rounds. Receive detailed rubric feedback on problem decomposition, algorithmic thinking, and communication.",
    stat: "Real Engineers",
  },
]

const UPCOMING_WORKSHOP = {
  title: "Building Autonomous Coding Agents with LangGraph & Model Context Protocol (MCP)",
  mentor: "Arjun Verma",
  mentorRole: "Senior AI Systems Architect • Ex-Razorpay",
  dateTime: "This Saturday • 6:30 PM IST",
  duration: "90 Minutes Interactive",
  seatsLeft: 18,
  totalCapacity: 100,
  tags: ["Live Coding", "LangGraph", "MCP Tools", "Interactive Q&A"],
}

export function LiveMentorshipShowcase() {
  const [reserved, setReserved] = useState(false)

  return (
    <section id="mentorship" className="py-12 sm:py-16">
      <div className="space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border dark:border-white/10 bg-secondary dark:bg-[#161D2B] text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD]" />
            <span>Human-Led Engineering Education</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Live Classes &amp; 1-on-1 Personal Mentorship
          </h2>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            AI won&apos;t replace developers—developers who build with AI will. Get guided by experienced engineers who teach you how to think, build, and negotiate your worth.
          </p>
        </div>

        {/* Live Interactive 1-on-1 Video & Code Stage Visualizer */}
        <LiveMentorStageVisual />

        {/* 2-Column Split Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left Column: 4 Mentorship Pillars (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MENTOR_FEATURES.map((feat) => {
              const Icon = feat.icon
              return (
                <div
                  key={feat.title}
                  className="p-5 rounded-[14px] border border-border/80 dark:border-white/10 bg-card dark:bg-[#101520] hover:bg-secondary/40 dark:hover:bg-[#131926] transition-colors flex flex-col justify-between space-y-3 shadow-xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-[10px] bg-[#0D6EFD]/10 text-[#0D6EFD] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-[6px] bg-secondary dark:bg-[#161D2B] text-foreground border border-border dark:border-white/5">
                        {feat.stat}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-foreground">
                      {feat.title}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right Column: Live Workshop Spotlight Card (5 Cols) */}
          <div className="lg:col-span-5 rounded-[14px] border border-border/80 dark:border-white/10 bg-gradient-to-b from-card to-secondary/30 dark:from-[#111723] dark:to-[#0D121B] p-6 shadow-md flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-rose-500/10 text-rose-500 border border-rose-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                  <span>Next Live Workshop</span>
                </span>

                <span className="text-xs font-mono text-muted-foreground font-medium">
                  {UPCOMING_WORKSHOP.duration}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                {UPCOMING_WORKSHOP.title}
              </h3>

              {/* Mentor Identity */}
              <div className="p-3 rounded-[10px] bg-secondary/50 dark:bg-[#161D2B]/80 border border-border/60 dark:border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0D6EFD] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  AV
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-foreground truncate">
                    {UPCOMING_WORKSHOP.mentor}
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate">
                    {UPCOMING_WORKSHOP.mentorRole}
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-foreground font-medium">
                  <Calendar className="w-4 h-4 text-[#0D6EFD]" />
                  <span>{UPCOMING_WORKSHOP.dateTime}</span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                  <span>Seats Available:</span>
                  <span className="text-emerald-500 font-bold">
                    {reserved ? UPCOMING_WORKSHOP.seatsLeft - 1 : UPCOMING_WORKSHOP.seatsLeft} of {UPCOMING_WORKSHOP.totalCapacity} left
                  </span>
                </div>

                {/* Capacity Progress Bar */}
                <div className="w-full h-1.5 rounded-full bg-secondary dark:bg-[#1E2638] overflow-hidden">
                  <div
                    className="h-full bg-[#0D6EFD] rounded-full transition-all duration-300"
                    style={{ width: `${((UPCOMING_WORKSHOP.totalCapacity - UPCOMING_WORKSHOP.seatsLeft) / UPCOMING_WORKSHOP.totalCapacity) * 100}%` }}
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {UPCOMING_WORKSHOP.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-[6px] text-[10px] font-mono bg-secondary dark:bg-[#161D2B] text-muted-foreground border border-border/60 dark:border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* RSVP Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setReserved(!reserved)}
                className={`w-full py-3 rounded-[9px] text-xs font-semibold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer ${
                  reserved
                    ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                    : "bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white"
                }`}
              >
                {reserved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Seat Reserved! Check Dashboard Calendar</span>
                  </>
                ) : (
                  <>
                    <span>Reserve Free Seat</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
