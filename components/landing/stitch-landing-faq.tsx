"use client"

import React, { useState } from "react"
import { ChevronDown, HelpCircle } from "lucide-react"

const FAQ_ITEMS = [
  {
    q: "What is ASCI Academy?",
    a: "ASCI Academy is a practical, production-focused technology education and career platform. We combine structured engineering paths, an in-browser sandbox compiler, live cohort studios, real capstone projects, and 24/7 Socratic AI guidance from Axel to help students bridge the gap between academic theory and industry engineering competence.",
  },
  {
    q: "Is ASCI free?",
    a: "Yes. 100% of our core curricula, practice coding challenges, in-browser compiler runner, and community events are free for students. Optional honors credential verification and expedited hiring partner referral pipelines are sponsored through our industry partners.",
  },
  {
    q: "Who is it for?",
    a: "ASCI is built for serious computer science students, self-taught developers, and aspiring software engineers who want to master modern stacks (Next.js, TypeScript, Go, Python, Rust, Cloud) and build real verifiable proof-of-work rather than just watching passive video tutorials.",
  },
  {
    q: "What can I learn?",
    a: "We offer career-oriented tracks in Full-Stack Web Development, Data Structures & Algorithms, Systems Engineering, Autonomous AI & LLMs, Cloud & DevOps, and Mobile Systems. Every track includes hands-on compiler exercises, architecture diagrams, and production capstones.",
  },
  {
    q: "Do I receive certificates?",
    a: "Yes. Every credential issued by ASCI Academy is cryptographically signed, registered with an immutable SHA-256 verification hash, and linked directly to your test suite passing logs and GitHub commits so employers can audit your actual code.",
  },
  {
    q: "Are projects included?",
    a: "Yes. Every learning track concludes with real capstone projects—such as distributed rate limiters, AI research agents, or real-time event buses—built with public GitHub repositories, automated CI/CD pipelines, and pull request reviews.",
  },
  {
    q: "How does the AI companion work?",
    a: "Axel is a Socratic learning assistant, not a chatbot that writes code for you. Axel inspects your code logic, AST, and test failures, then provides targeted diagnostic questions and hints to help you develop independent problem-solving intuition.",
  },
  {
    q: "Can I use ASCI for interview preparation?",
    a: "Absolutely. Our platform includes curated algorithmic problem sets (covering standard patterns like sliding window, graphs, dynamic programming), a technical diagnostic assessment, ATS resume scoring, and mock interview simulators.",
  },
  {
    q: "Are there internships and hackathons?",
    a: "Yes. Through our Community and Career portals, students participate in weekend coding sprints, university hackathons, and direct matching with hiring companies seeking verified engineering talent.",
  },
  {
    q: "Can I learn at my own pace?",
    a: "Yes. All learning paths, problem katas, and recorded sessions from live cohort studios are available 24/7, allowing you to learn on your own schedule while still participating in weekly peer challenges.",
  },
]

export function StitchLandingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F]"
    >
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] text-xs font-mono font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>STUDENT FAQ</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans text-[#151515] dark:text-[#EDEDED] tracking-tight">
            Frequently Asked Questions
          </h2>

          <p className="text-sm sm:text-[15.5px] text-[#666666] dark:text-[#94A3B8] max-w-xl mx-auto">
            Clear, honest answers about our learning tracks, compiler sandboxes, credentials, and career ecosystem.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.q}
                className="bg-white dark:bg-[#111722] rounded-[14px] border border-[#E7E7E3] dark:border-[#232D3F] overflow-hidden transition-all shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-[15px] font-bold font-sans text-[#151515] dark:text-[#EDEDED]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0D6EFD] dark:text-[#38BDF8] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-[13.5px] text-[#555555] dark:text-[#94A3B8] leading-relaxed border-t border-[#F0F0EE] dark:border-[#1E2638] pt-3.5">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
