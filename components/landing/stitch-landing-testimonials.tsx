"use client"

import React from "react"

const TESTIMONIALS = [
  {
    name: "Rohan Sharma",
    role: "AI Systems Engineer",
    company: "Gravit AI Labs",
    compensation: "₹28 LPA",
    college: "IIT Madras, B.Tech '26",
    quote: "Clearing the ASCI 30-min Diagnostic bypassed HR resume filters completely. The interviewer explicitly opened my Gravit verifiable credential hash and discussed the lock-free allocator project I built in the academy.",
    avatarText: "RS",
    badge: "Fast-Track Pass",
  },
  {
    name: "Ananya Patel",
    role: "SWE Intern (Summer '26)",
    company: "Google India",
    compensation: "₹1,25,000 / mo",
    college: "BITS Pilani, '26",
    quote: "Axel AI's Socratic hints transformed how I practice hard graph problems. Rather than revealing the answer, Axel pushed me to discover Dijkstra's priority queue invariant myself.",
    avatarText: "AP",
    badge: "Specialist Tier",
  },
  {
    name: "Vikrant Verma",
    role: "Backend Systems Engineer",
    company: "Razorpay",
    compensation: "₹24 LPA",
    college: "NIT Surathkal, '25",
    quote: "The Distributed Systems and Raft consensus tracks are enterprise-grade. The FAANG ATS scanner caught 4 formatting errors in my resume that would have gotten me rejected by standard recruiters.",
    avatarText: "VV",
    badge: "Verified Top 5%",
  },
]

export function StitchLandingTestimonials() {
  return (
    <section className="py-20 sm:py-28 bg-surface-container-low/50 dark:bg-card/40 border-y border-outline-variant/20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold font-mono">
            STUDENT SUCCESS STORIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
            Built by Engineers, Verified by Top Employers.
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Hear from students across top engineering campuses who turned verified code mastery into elite software engineering offers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-surface-container-lowest dark:bg-card p-6 sm:p-8 rounded-3xl shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container text-[11px] font-bold">
                    {t.badge}
                  </span>
                  <span className="text-xs font-extrabold text-tertiary">
                    {t.compensation}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-outline-variant/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm shadow-2xs">
                  {t.avatarText}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-[11px] text-on-surface-variant">
                    {t.role} • <strong className="text-on-surface font-semibold">{t.company}</strong>
                  </p>
                  <p className="text-[10px] text-on-surface-variant font-mono">
                    {t.college}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
