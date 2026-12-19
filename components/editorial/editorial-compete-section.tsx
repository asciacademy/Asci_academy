"use client"

import React from "react"
import Link from "next/link"
import { Trophy, Clock, ArrowRight, Sparkles, Award, Users } from "lucide-react"
import {
  HandDrawnArrow,
  SquiggleUnderline,
  SparkStar,
  EditorialStamp,
} from "./doodle-library"

export function EditorialCompeteSection() {
  const CHALLENGES = [
    {
      company: "MICROSOFT",
      companyLogo: "/company-logos/microsoft.svg",
      title: "AI BUILD CHALLENGE 2026",
      desc: "Build helpful AI applications with cloud tools and AI models to solve real everyday problems.",
      tags: ["AI", "Python", "Cloud"],
      reward: "₹10,00,000 Prize Pool",
      daysLeft: 12,
      slug: "microsoft-ai-challenge-2026",
    },
    {
      company: "ASCI ARENA",
      companyLogo: "/logo.svg",
      title: "NATIONAL SPEED CODING CUP",
      desc: "A fun, timed coding tournament to test your problem-solving speed and algorithm knowledge.",
      tags: ["DSA", "C++", "Algorithms"],
      reward: "₹1,50,000 Cash + Certificates",
      daysLeft: 3,
      slug: "national-algorithmic-cup-s04",
    },
    {
      company: "ANTHROPIC COMMUNITY",
      companyLogo: "/company-logos/amazon.svg",
      title: "COMMUNITY AI HACKATHON",
      desc: "Collaborate with peers to create smart tools and apps that automate common developer workflows.",
      tags: ["AI", "TypeScript", "Web"],
      reward: "$15,000 Compute Grant",
      daysLeft: 8,
      slug: "agent-swarms-buildathon",
    },
  ]

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F9FF] dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-white/10" data-purpose="editorial-compete-section">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header matching Section 16 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EditorialStamp>03 / COMPETE</EditorialStamp>
              <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
                {"//"} ARENA &amp; CODING EVENTS
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black text-[#111827] dark:text-white tracking-tight uppercase leading-[0.95]">
              PUT YOUR SKILLS <br />
              <span className="text-[#7C3AED]">TO WORK.</span>
            </h2>

            <div className="flex items-center gap-2 mt-3">
              <p className="font-mono text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300">
                Compete with fellow developers. Win prizes, climb the leaderboard, and get noticed by recruiters.
              </p>
              <SparkStar className="w-4 h-4 text-[#FACC15]" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/competitions"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold bg-[#111827] dark:bg-white text-white dark:text-gray-950 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 uppercase tracking-wider"
            >
              <span>VIEW ALL CONTESTS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 3-Column Editorial Cards Grid matching Section 16 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CHALLENGES.map((ch) => (
            <div
              key={ch.title}
              className="group p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#161C26] border-2 border-gray-900/20 dark:border-white/20 flex flex-col justify-between transition-all transform hover:-translate-x-1 hover:-translate-y-1"
            >
              <div>
                {/* Company Tag */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-900/10 dark:border-white/10 font-mono text-xs">
                  <span className="font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                    {ch.company}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300">
                    HACKATHON
                  </span>
                </div>

                <h3 className="text-xl font-black text-[#111827] dark:text-white mt-4 uppercase tracking-tight group-hover:text-[#7C3AED] transition-colors leading-tight">
                  {ch.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                  {ch.desc}
                </p>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {ch.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-[#F5F9FF] dark:bg-[#111827] border border-gray-900/10 text-gray-700 dark:text-gray-300"
                    >
                      🏷 {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Meta & Action */}
              <div className="mt-6 pt-4 border-t-2 border-gray-900/10 dark:border-white/10 font-mono">
                <div className="flex items-center justify-between text-xs mb-3 font-bold">
                  <span className="text-[#F97316] flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>{ch.reward}</span>
                  </span>
                  <span className="text-gray-500 text-[11px] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-500" />
                    <span>{ch.daysLeft} DAYS LEFT</span>
                  </span>
                </div>

                <Link
                  href={`/competitions/${ch.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold bg-[#111827] dark:bg-white text-white dark:text-gray-950 hover:bg-[#7C3AED] hover:text-white transition-all uppercase"
                >
                  <span>[ VIEW CHALLENGE → ]</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
