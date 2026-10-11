"use client"

import Link from "next/link"
import { useRef } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import {
  OpportunityCard,
  type OpportunityCardData,
} from "@/components/landing/unstop/opportunity-card"
import { AsciLogo } from "@/components/asci-logo"

const EASE_OUT = [0.23, 1, 0.32, 1] as const

const FEATURED: OpportunityCardData[] = [
  {
    id: "f1",
    title: "National Student Hackathon: Autonomous Agents",
    organizer: "ASCI Academy",
    kind: "hackathon",
    href: "/competitions",
    logoText: "AH",
    logoColor: "#1C4980",
    badge: "Free",
    badgeTone: "free",
    deadline: "2 days left",
    urgent: true,
    participants: "1.2k registered",
    prizeOrPay: "₹10,00,000",
    cta: "Register",
  },
  {
    id: "f2",
    title: "Software Engineering Intern — Backend",
    organizer: "Partner Startup",
    kind: "internship",
    href: "/internships",
    logoText: "SE",
    logoColor: "#0073E6",
    badge: "New",
    badgeTone: "new",
    deadline: "14 days left",
    location: "Remote / Bengaluru",
    prizeOrPay: "₹60,000/mo",
    cta: "Apply",
  },
  {
    id: "f3",
    title: "DSA Mastery — A2Z Interview Sheet",
    organizer: "ASCI Curriculum",
    kind: "course",
    href: "/dsa/a2z-sheet",
    logoText: "DSA",
    logoColor: "#05C165",
    badge: "Popular",
    badgeTone: "live",
    participants: "8.4k enrolled",
    meta: "470+ problems · visualizers",
    cta: "Start learning",
  },
  {
    id: "f4",
    title: "SDE-1 — Distributed Systems",
    organizer: "Cloud Infrastructure Co.",
    kind: "job",
    href: "/jobs",
    logoText: "CI",
    logoColor: "#FA801C",
    badge: "Hiring",
    badgeTone: "paid",
    location: "Bengaluru",
    prizeOrPay: "18–28 LPA",
    cta: "View job",
  },
]

export function FeaturedRail() {
  const reduce = useReducedMotion()
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" })
  }

  return (
    <section className="w-full bg-[#F6F8FA] border-b border-[#E2E2E2] py-12 sm:py-16">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl sm:text-3xl font-bold tracking-tight text-[#112C4D]">
              Happening now
            </h2>
            <p className="mt-2 text-[15px] text-[#5A6B7D]">
              Contests, roles, and tracks students are acting on this week.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              className="hidden sm:inline-flex w-9 h-9 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#727272] hover:text-[#0073E6] transition-colors active:scale-[0.96]"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              className="hidden sm:inline-flex w-9 h-9 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#727272] hover:text-[#0073E6] transition-colors active:scale-[0.96]"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <Link
              href="/discover"
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0073E6]"
            >
              Discover
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, transform: "translateY(12px)" }}
          whileInView={{ opacity: 1, transform: "translateY(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <div
            ref={scrollerRef}
            className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none" }}
          >
            {FEATURED.map((item) => (
              <div key={item.id} className="snap-start">
                <OpportunityCard item={item} />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function SocialProof() {
  const reduce = useReducedMotion()
  return (
    <section className="w-full bg-white border-b border-[#E2E2E2] py-14 sm:py-16">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, transform: "translateY(12px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0073E6] mb-2">
              Outcomes
            </p>
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl sm:text-3xl font-bold tracking-tight text-[#112C4D] leading-tight">
              Built for students who measure progress in offers, not watch hours.
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { v: "98.4%", l: "Placement verified" },
                { v: "₹28L+", l: "Highest package" },
                { v: "47", l: "Engineering tracks" },
                { v: "4.9★", l: "Learner rating" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-[#E2E2E2] bg-[#F8FBFE] px-4 py-3">
                  <div className="text-xl font-bold text-[#112C4D]">{s.v}</div>
                  <div className="text-[12px] text-[#727272] mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.blockquote
            initial={reduce ? false : { opacity: 0, transform: "translateY(12px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: EASE_OUT, delay: reduce ? 0 : 0.08 }}
            className="lg:col-span-7 relative rounded-2xl border border-[#E2E2E2] bg-[#F8FBFE] p-7 sm:p-9"
          >
            <Quote className="w-8 h-8 text-[#0073E6]/30 mb-4" />
            <p className="text-lg sm:text-xl font-medium leading-relaxed text-[#112C4D] tracking-tight">
              “ASCI connected my DSA practice to a live hackathon and an internship interview in the same month. The arena and opportunity rails finally felt like one product.”
            </p>
            <footer className="mt-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1C4980] text-white flex items-center justify-center text-sm font-bold">
                AR
              </div>
              <div>
                <div className="text-sm font-bold text-[#1C1C1C]">Ananya R.</div>
                <div className="text-[12px] text-[#727272]">SDE Intern · Final year CSE</div>
              </div>
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  )
}

export function PremiumFinalCta() {
  const reduce = useReducedMotion()
  return (
    <section className="w-full bg-[#F6F8FA] border-b border-[#E2E2E2] py-14 sm:py-16">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, transform: "translateY(14px)" }}
          whileInView={{ opacity: 1, transform: "translateY(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#112C4D] via-[#1C4980] to-[#0073E6] px-7 py-12 sm:px-12 sm:py-14 text-center text-white"
        >
          <div className="absolute -top-20 right-0 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
              Your first project is free. Set up in minutes.
            </h2>
            <p className="mt-3 text-[15px] text-white/80">
              Create one ASCI profile for courses, contests, internships, and jobs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center h-12 px-7 rounded-xl text-[15px] font-semibold bg-white text-[#1C4980] hover:bg-[#F2F8FE] transition-[transform,background-color] duration-150 ease-out active:scale-[0.98]"
              >
                Start free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center h-12 px-7 rounded-xl text-[15px] font-semibold bg-white/10 border border-white/25 hover:bg-white/15 transition-[transform,background-color] duration-150 ease-out active:scale-[0.98]"
              >
                View pricing
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function PremiumFooter() {
  return (
    <footer className="w-full bg-[#112C4D] text-white pt-12 pb-8">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-white/10">
          <div className="col-span-2 pr-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 mb-3 [&_.text-foreground]:text-white [&_.text-primary]:text-[#7DD3FC]"
            >
              <AsciLogo size="sm" showText />
            </Link>
            <p className="text-[13px] text-white/65 leading-relaxed max-w-sm">
              ASCI Academy — learn engineering, compete in hackathons, and land verified opportunities.
            </p>
          </div>
          {[
            {
              t: "Product",
              links: [
                ["Courses", "/courses"],
                ["Practice", "/dsa"],
                ["Competitions", "/competitions"],
                ["Career", "/career"],
              ],
            },
            {
              t: "Opportunities",
              links: [
                ["Internships", "/internships"],
                ["Jobs", "/jobs"],
                ["Discover", "/discover"],
                ["Mentorships", "/community"],
              ],
            },
            {
              t: "Company",
              links: [
                ["About", "/about"],
                ["Pricing", "/pricing"],
                ["Contact", "/contact"],
                ["Login", "/login"],
              ],
            },
          ].map((col) => (
            <div key={col.t}>
              <div className="text-[12px] font-bold uppercase tracking-wider mb-3">{col.t}</div>
              <ul className="space-y-2">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-[13px] text-white/60 hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-6 text-[12px] text-white/45">
          © {new Date().getFullYear()} ASCI Academy. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
