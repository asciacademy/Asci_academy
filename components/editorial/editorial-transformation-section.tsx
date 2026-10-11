"use client"

import React from "react"
import Link from "next/link"
import { ArrowDown, ArrowRight, ShieldCheck, Award, Code2, Sparkles, Trophy } from "lucide-react"
import { SparkStar, EditorialStamp } from "./doodle-library"

export function EditorialTransformationSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAFAF8] dark:bg-[#111827] border-b border-[#E6E6E3] dark:border-white/10" data-purpose="editorial-transformation-section">
      <div className="max-w-[1240px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-[#F05A00] uppercase block mb-1">
            THE CAREER ECOSYSTEM
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#111827] dark:text-white tracking-tight uppercase">
            Courses → Practice → Projects → Careers
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
            Every step is connected. Learn the foundations, solve coding challenges, build production repositories, and get matched with verified recruiters.
          </p>
        </div>

        {/* The 4-Stage Continuous Flow Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: "01",
              title: "COURSES",
              desc: "Clear foundations in Python, AI, DSA, and Web Development with interactive step-by-step lessons.",
              tag: "LEARN",
              borderColor: "border-[#1C49C2] dark:border-[#0073E6]",
              href: "/courses",
            },
            {
              step: "02",
              title: "PRACTICE",
              desc: "Solve curated coding problems by difficulty rating ladders with live automated test verdicts.",
              tag: "SOLVE",
              borderColor: "border-[#7C3AED]",
              href: "/practice",
            },
            {
              step: "03",
              title: "PROJECTS",
              desc: "Build real-world apps and production capstones connected directly to your GitHub portfolio.",
              tag: "BUILD",
              borderColor: "border-[#F05A00]",
              href: "/projects",
            },
            {
              step: "04",
              title: "CAREERS",
              desc: "Compete in tournaments, earn verified credentials, and get discovered by active hiring partners.",
              tag: "GET HIRED",
              borderColor: "border-emerald-600",
              href: "/career",
            },
          ].map((item) => (
            <Link
              key={item.step}
              href={item.href}
              className={`p-6 rounded-2xl bg-white dark:bg-[#161C26] border ${item.borderColor} flex flex-col justify-between transition-all hover:-translate-y-1 group`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-gray-400 mb-2">
                  <span className="font-mono">STAGE {item.step}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-mono">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#111827] dark:text-white uppercase group-hover:text-[#F05A00] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="pt-4 mt-2 border-t border-[#E6E6E3] dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-[#F05A00]">
                <span>EXPLORE {item.title}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
