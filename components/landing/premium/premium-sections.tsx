"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  Briefcase,
  Building2,
  Trophy,
  BookOpen,
  Code2,
  Users,
  GraduationCap,
  Award,
} from "lucide-react"

const EASE_OUT = [0.23, 1, 0.32, 1] as const

const PARTNERS = ["Google", "Amazon", "Microsoft", "NVIDIA", "OpenAI", "Meta"]

const PATHWAYS = [
  { label: "Internships", href: "/internships", icon: Briefcase, desc: "Verified student roles", tint: "bg-[#F2F8FE] text-[#0073E6]" },
  { label: "Jobs", href: "/jobs", icon: Building2, desc: "Full-time engineering", tint: "bg-[#FEF9F5] text-[#FA801C]" },
  { label: "Competitions", href: "/competitions", icon: Trophy, desc: "Hackathons & contests", tint: "bg-[#FFF8DE] text-[#B38600]" },
  { label: "Courses", href: "/courses", icon: BookOpen, desc: "47 engineering tracks", tint: "bg-[#F2F8FE] text-[#1C4980]" },
  { label: "Practice", href: "/dsa", icon: Code2, desc: "DSA arena & POTD", tint: "bg-[#F3FBF6] text-[#05C165]" },
  { label: "Mentorships", href: "/community", icon: Users, desc: "1:1 engineer guidance", tint: "bg-[#FEF9F9] text-[#D63500]" },
  { label: "Scholarships", href: "/opportunities", icon: GraduationCap, desc: "Funding & grants", tint: "bg-[#F6F8FA] text-[#383838]" },
  { label: "Certificates", href: "/certificates", icon: Award, desc: "Verifiable credentials", tint: "bg-[#F2F8FE] text-[#0073E6]" },
]

const CHAPTERS = [
  {
    n: "01",
    title: "Learn the craft",
    body: "Structured tracks in DSA, systems, web, and Java — modules, labs, and capstones that map to real roles.",
    href: "/courses",
    cta: "Browse courses",
  },
  {
    n: "02",
    title: "Practice until it clicks",
    body: "Interactive visualizers, A2Z sheet, and Axel AI hints that teach intuition without spoiling answers.",
    href: "/dsa",
    cta: "Open arena",
  },
  {
    n: "03",
    title: "Compete for signal",
    body: "Hackathons, quizzes, and hiring challenges with live deadlines, prize pools, and recruiter visibility.",
    href: "/competitions",
    cta: "See contests",
  },
  {
    n: "04",
    title: "Land the role",
    body: "Internships and jobs matched to your skills, with resume tools and application tracking in one workspace.",
    href: "/career",
    cta: "Open career",
  },
]

export function ProofStrip() {
  const reduce = useReducedMotion()
  return (
    <section className="w-full bg-white border-b border-[#E2E2E2]">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#727272]">
            Trusted by learners hiring for
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {PARTNERS.map((name) => (
              <span
                key={name}
                className="text-[13px] sm:text-sm font-bold tracking-tight text-[#A8B0BA] hover:text-[#1C4980] transition-colors duration-150"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function PathwayGrid() {
  const reduce = useReducedMotion()
  return (
    <section className="w-full bg-[#F6F8FA] border-b border-[#E2E2E2] py-12 sm:py-16">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl sm:text-3xl font-bold tracking-tight text-[#112C4D]">
              Explore the ecosystem
            </h2>
            <p className="mt-2 text-[15px] text-[#5A6B7D] max-w-xl">
              One destination for learning, contests, and opportunities — pick a path and go deep.
            </p>
          </div>
          <Link
            href="/discover"
            className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#0073E6] hover:text-[#005CB8]"
          >
            View all
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {PATHWAYS.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={reduce ? false : { opacity: 0, transform: "translateY(12px)" }}
                whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, ease: EASE_OUT, delay: reduce ? 0 : i * 0.04 }}
              >
                <Link
                  href={item.href}
                  className="group flex flex-col h-full rounded-2xl border border-[#E2E2E2] bg-white p-4 sm:p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(28,73,128,0.08)] hover:border-[#0073E6]/30"
                >
                  <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.tint}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="mt-3 text-[14px] sm:text-[15px] font-bold text-[#1C1C1C] group-hover:text-[#0073E6] transition-colors">
                    {item.label}
                  </span>
                  <span className="mt-1 text-[12px] sm:text-[13px] text-[#727272] leading-snug">
                    {item.desc}
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function WorkflowChapters() {
  const reduce = useReducedMotion()
  return (
    <section className="w-full bg-white border-b border-[#E2E2E2] py-14 sm:py-20">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0073E6] mb-2">
            How ASCI works
          </p>
          <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#112C4D] leading-[1.15]">
            A clear path from first lesson to first offer.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {CHAPTERS.map((ch, i) => (
            <motion.article
              key={ch.n}
              initial={reduce ? false : { opacity: 0, transform: "translateY(14px)" }}
              whileInView={{ opacity: 1, transform: "translateY(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: EASE_OUT, delay: reduce ? 0 : i * 0.05 }}
              className="relative rounded-2xl border border-[#E2E2E2] bg-[#F8FBFE] p-6 sm:p-7 hover:bg-white hover:border-[#0073E6]/25 transition-[background-color,border-color,transform] duration-200 ease-out hover:-translate-y-0.5"
            >
              <span className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold text-[#0073E6]">
                {ch.n}
              </span>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-[#112C4D]">
                {ch.title}
              </h3>
              <p className="mt-2 text-[14px] sm:text-[15px] text-[#5A6B7D] leading-relaxed">
                {ch.body}
              </p>
              <Link
                href={ch.href}
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0073E6] hover:text-[#005CB8]"
              >
                {ch.cta}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
