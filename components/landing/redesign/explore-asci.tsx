import React from "react"
import Link from "next/link"
import { BookOpen, Code2, Layers, Briefcase, ArrowRight } from "lucide-react"
import { LandingContainer, SectionHeader } from "./shared"

export function ExploreAsci() {
  const cards = [
    {
      title: "01. Learn",
      category: "FOUNDATION TO ADVANCED",
      description: "Build deep architectural and algorithmic knowledge through 47+ structured engineering tracks with hands-on labs.",
      href: "/courses",
      icon: BookOpen,
      action: "Explore Curriculum",
    },
    {
      title: "02. Practice",
      category: "ALGORITHMIC AGILITY",
      description: "Sharpen data structures, algorithms, and system patterns with step-through execution and automated test runners.",
      href: "/dsa",
      icon: Code2,
      action: "Launch DSA Arena",
    },
    {
      title: "03. Build",
      category: "PRODUCTION CAPSTONES",
      description: "Construct production-grade capstone applications with end-to-end architecture ownership, Docker, and CI/CD.",
      href: "/projects",
      icon: Layers,
      action: "View Capstones",
    },
    {
      title: "04. Get Hired",
      category: "INDUSTRY OPPORTUNITIES",
      description: "Convert verified skills and hackathon rankings into direct referral interviews at top tier tech companies.",
      href: "/career",
      icon: Briefcase,
      action: "Open Career Radar",
    },
  ]

  return (
    <section className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <SectionHeader
          title="The Complete Mastery Loop"
          description="A structured, four-pillar engineering system designed to develop high-craft software engineers."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group relative flex flex-col justify-between p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 hover:border-[#1C4980]/50 dark:hover:border-blue-500/50 hover:bg-white dark:hover:bg-[#16213B] transition-all duration-200 shadow-xs hover:shadow-md hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 group-hover:bg-[#1C4980] border border-blue-200/80 dark:border-blue-800/60 flex items-center justify-center text-[#1C4980] dark:text-blue-300 group-hover:text-white transition-colors shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                      {card.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-[#1C4980] dark:group-hover:text-blue-400 transition-colors">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between text-xs font-semibold text-[#1C4980] dark:text-blue-400 group-hover:text-[#0073E6] transition-colors">
                  <span>{card.action}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </LandingContainer>
    </section>
  )
}
