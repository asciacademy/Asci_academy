"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, Lightbulb, Code2, BookOpen, Bot } from "lucide-react"

export function LandingAxelSection() {
  const [selectedAction, setSelectedAction] = useState<"hint" | "practice" | "explain">("hint")

  const ACTION_DETAILS = {
    hint: "If the data wasn't sorted, knowing whether the target is larger or smaller than the middle element wouldn't tell you which half to discard.",
    practice: "Open LeetCode #704 / ASCI DSA #38: Implement binary search on an unsorted array to see it fail, then sort it and verify.",
    explain: "Binary search uses a divide-and-conquer strategy with an invariant: the search space shrinks by 50% each step, giving O(log N) runtime.",
  }

  return (
    <section id="axel" className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        
        {/* Section Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Learning Companion</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Meet Axel.
          </h2>
          <p className="text-sm sm:text-base text-[#475569] max-w-xl">
            Get unstuck, understand concepts, and figure out what to learn next.
          </p>
        </div>

        {/* Clean Conversation Panel */}
        <div className="max-w-3xl mx-auto rounded-2xl bg-[#FAF8FF] border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-6">
          
          {/* Conversation Exchange */}
          <div className="space-y-4">
            
            {/* Student Message */}
            <div className="flex flex-col items-end space-y-1.5">
              <span className="text-[11px] font-mono font-medium text-[#64748B] pr-1">
                Student
              </span>
              <div className="rounded-2xl rounded-tr-sm bg-white border border-[#E2E8F0] px-4 py-3 text-sm text-[#0F172A] shadow-2xs max-w-xl">
                &ldquo;Why does binary search need sorted data?&rdquo;
              </div>
            </div>

            {/* Axel Response */}
            <div className="flex flex-col items-start space-y-1.5">
              <div className="flex items-center gap-1.5 pl-1">
                <div className="w-4 h-4 rounded bg-[#7C3AED] flex items-center justify-center text-white">
                  <Bot className="w-3 h-3" />
                </div>
                <span className="text-[11px] font-mono font-bold text-[#7C3AED]">
                  Axel
                </span>
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-white border border-[#E2E8F0] p-4 sm:p-5 text-sm text-[#0F172A] shadow-2xs space-y-3 max-w-xl">
                <p className="leading-relaxed">
                  Because each comparison lets us eliminate half of the search space.
                </p>
                <p className="text-[#475569] leading-relaxed">
                  Try this: what happens when the middle value is smaller than your target?
                </p>
              </div>
            </div>

          </div>

          {/* Quick Action Chips: Hint | Practice | Explain */}
          <div className="pt-2 border-t border-[#E2E8F0] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#64748B]">Next step:</span>
              <span className="text-[11px] font-mono text-[#7C3AED]">Socratic Guidance</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedAction("hint")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                  selectedAction === "hint"
                    ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                    : "bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F2F3FF] hover:text-[#0F172A]"
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Hint</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedAction("practice")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                  selectedAction === "practice"
                    ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                    : "bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F2F3FF] hover:text-[#0F172A]"
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Practice</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedAction("explain")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                  selectedAction === "explain"
                    ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                    : "bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F2F3FF] hover:text-[#0F172A]"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Explain</span>
              </button>
            </div>

            {/* Dynamic preview of selected action */}
            <div className="p-3 rounded-xl bg-white border border-[#E2E8F0] text-xs font-mono text-[#475569] leading-relaxed">
              <span className="font-bold text-[#7C3AED] uppercase mr-1.5">
                {selectedAction}:
              </span>
              {ACTION_DETAILS[selectedAction]}
            </div>
          </div>

          {/* CTA: Try Axel */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[#64748B]">
              Integrated across all lessons, code sandboxes, and problem sets.
            </span>
            <Link
              href="/axel"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold transition-colors shadow-2xs active:scale-95 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              <span>Try Axel</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  )
}
