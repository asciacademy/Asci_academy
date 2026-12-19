"use client"

import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useRef } from "react"
import { OpportunityCard, type OpportunityCardData } from "./opportunity-card"

const COMPETITIONS: OpportunityCardData[] = [
  {
    id: "c1",
    title: "ASCI National Hackathon: Autonomous Agents",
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
    cta: "Register Now",
  },
  {
    id: "c2",
    title: "Algorithmic Sprint #42 — Graphs & DP",
    organizer: "ASCI Practice",
    kind: "competition",
    href: "/competitions",
    logoText: "AS",
    logoColor: "#0D6EFD",
    badge: "Live",
    badgeTone: "live",
    deadline: "Ends tonight",
    urgent: true,
    participants: "418 competing",
    prizeOrPay: "₹50,000",
    cta: "Enter Contest",
  },
  {
    id: "c3",
    title: "Systems Optimization Challenge",
    organizer: "ASCI Pro",
    kind: "competition",
    href: "/competitions",
    logoText: "SO",
    logoColor: "#6548EE",
    badge: "Open",
    badgeTone: "paid",
    deadline: "5 days left",
    participants: "580 registered",
    prizeOrPay: "Interviews",
    meta: "Open to all engineering students",
    cta: "View Details",
  },
  {
    id: "c4",
    title: "Frontend Craft Quiz — React 19",
    organizer: "ASCI Community",
    kind: "competition",
    href: "/challenges",
    logoText: "FQ",
    logoColor: "#FA801C",
    badge: "Free",
    badgeTone: "free",
    deadline: "8 days left",
    participants: "920 registered",
    cta: "Take Quiz",
  },
]

const INTERNSHIPS: OpportunityCardData[] = [
  {
    id: "i1",
    title: "Software Engineering Intern — Backend",
    organizer: "Stripe-track Startup",
    kind: "internship",
    href: "/internships",
    logoText: "SE",
    logoColor: "#635BFF",
    badge: "New",
    badgeTone: "new",
    deadline: "14 days left",
    location: "Remote / Bengaluru",
    prizeOrPay: "₹60,000/mo",
    meta: "6 months · Prefinal / Final year",
    cta: "Apply Now",
  },
  {
    id: "i2",
    title: "ML Engineering Intern — LLM Apps",
    organizer: "AI Research Lab",
    kind: "internship",
    href: "/internships",
    logoText: "ML",
    logoColor: "#05C165",
    badge: "Urgent",
    badgeTone: "urgent",
    deadline: "3 days left",
    urgent: true,
    location: "Hyderabad",
    prizeOrPay: "₹80,000/mo",
    cta: "Apply Now",
  },
  {
    id: "i3",
    title: "Full-Stack Intern — Next.js Platform",
    organizer: "ASCI Partner Co.",
    kind: "internship",
    href: "/internships",
    logoText: "FS",
    logoColor: "#0D6EFD",
    badge: "Free apply",
    badgeTone: "free",
    deadline: "21 days left",
    location: "Pune / Hybrid",
    prizeOrPay: "₹45,000/mo",
    cta: "Apply Now",
  },
  {
    id: "i4",
    title: "Product Design Intern — Design Systems",
    organizer: "Fintech Unicorn",
    kind: "internship",
    href: "/internships",
    logoText: "PD",
    logoColor: "#D63500",
    badge: "New",
    badgeTone: "new",
    deadline: "10 days left",
    location: "Mumbai",
    prizeOrPay: "₹50,000/mo",
    cta: "Apply Now",
  },
]

const JOBS: OpportunityCardData[] = [
  {
    id: "j1",
    title: "SDE-1 — Distributed Systems",
    organizer: "Cloud Infrastructure Co.",
    kind: "job",
    href: "/jobs",
    logoText: "CI",
    logoColor: "#1C4980",
    badge: "Hiring",
    badgeTone: "paid",
    deadline: "Open",
    location: "Bengaluru",
    prizeOrPay: "18–28 LPA",
    meta: "0–2 years · Java / Go / C++",
    cta: "View Job",
  },
  {
    id: "j2",
    title: "Frontend Engineer — Design Systems",
    organizer: "Consumer Tech",
    kind: "job",
    href: "/jobs",
    logoText: "FE",
    logoColor: "#0D6EFD",
    badge: "New",
    badgeTone: "new",
    location: "Remote India",
    prizeOrPay: "16–24 LPA",
    meta: "React 19 · TypeScript",
    cta: "View Job",
  },
  {
    id: "j3",
    title: "Data Engineer — Streaming Pipelines",
    organizer: "Analytics Platform",
    kind: "job",
    href: "/jobs",
    logoText: "DE",
    logoColor: "#6548EE",
    badge: "Urgent",
    badgeTone: "urgent",
    deadline: "5 days left",
    urgent: true,
    location: "Gurugram",
    prizeOrPay: "20–30 LPA",
    cta: "View Job",
  },
  {
    id: "j4",
    title: "Security Engineer — AppSec",
    organizer: "Enterprise SaaS",
    kind: "job",
    href: "/jobs",
    logoText: "SE",
    logoColor: "#D63500",
    badge: "Open",
    badgeTone: "free",
    location: "Hyderabad",
    prizeOrPay: "22–32 LPA",
    cta: "View Job",
  },
]

const COURSES: OpportunityCardData[] = [
  {
    id: "co1",
    title: "DSA Mastery — A2Z Interview Sheet",
    organizer: "ASCI Curriculum",
    kind: "course",
    href: "/dsa/a2z-sheet",
    logoText: "DSA",
    logoColor: "#0D6EFD",
    badge: "Popular",
    badgeTone: "live",
    meta: "470+ problems · Visualizers",
    participants: "8.4k enrolled",
    cta: "Start Learning",
  },
  {
    id: "co2",
    title: "Modern C++ & Systems Programming",
    organizer: "ASCI Academy",
    kind: "course",
    href: "/programs/cpp",
    logoText: "C++",
    logoColor: "#1C4980",
    badge: "Flagship",
    badgeTone: "paid",
    meta: "12 modules · Capstone labs",
    participants: "3.1k enrolled",
    cta: "View Syllabus",
  },
  {
    id: "co3",
    title: "Next.js 16 Full-Stack Engineering",
    organizer: "ASCI Web Track",
    kind: "course",
    href: "/programs/webdev",
    logoText: "NX",
    logoColor: "#05C165",
    badge: "New",
    badgeTone: "new",
    meta: "React 19 · App Router · Auth",
    participants: "5.2k enrolled",
    cta: "Start Learning",
  },
  {
    id: "co4",
    title: "Enterprise Java — Spring & Concurrency",
    organizer: "ASCI Java Path",
    kind: "course",
    href: "/programs/java",
    logoText: "JV",
    logoColor: "#FA801C",
    badge: "Career",
    badgeTone: "urgent",
    meta: "Interview + production patterns",
    participants: "4.6k enrolled",
    cta: "Start Learning",
  },
]

function Rail({
  title,
  href,
  items,
  canvas = false,
}: {
  title: string
  href: string
  items: OpportunityCardData[]
  canvas?: boolean
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * 320, behavior: "smooth" })
  }

  return (
    <section className={`w-full py-8 sm:py-10 ${canvas ? "bg-[#F6F8FA]" : "bg-white"} border-b border-[#E2E2E2]`}>
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5 gap-3">
          <h2 className="text-lg sm:text-xl font-bold text-[#1C1C1C]">{title}</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              className="hidden sm:inline-flex w-8 h-8 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#727272] hover:text-[#0D6EFD] hover:border-[#0D6EFD]/40"
              aria-label={`Scroll ${title} left`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              className="hidden sm:inline-flex w-8 h-8 items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#727272] hover:text-[#0D6EFD] hover:border-[#0D6EFD]/40"
              aria-label={`Scroll ${title} right`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <Link
              href={href}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0D6EFD] hover:text-[#0B5ED7]"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory scrollbar-none"
          style={{ scrollbarWidth: "none" }}
        >
          {items.map((item) => (
            <div key={item.id} className="snap-start">
              <OpportunityCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function OpportunityRails() {
  return (
    <>
      <Rail title="Competitions & Hackathons" href="/competitions" items={COMPETITIONS} />
      <Rail title="Internships" href="/internships" items={INTERNSHIPS} canvas />
      <Rail title="Jobs" href="/jobs" items={JOBS} />
      <Rail title="Featured Learning Tracks" href="/courses" items={COURSES} canvas />
    </>
  )
}
