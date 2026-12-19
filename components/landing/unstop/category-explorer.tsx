"use client"

import Link from "next/link"
import {
  Briefcase,
  Building2,
  Trophy,
  BookOpen,
  Code2,
  Users,
  GraduationCap,
  Award,
  ArrowRight,
} from "lucide-react"

const CATEGORIES = [
  {
    label: "Internships",
    href: "/internships",
    icon: Briefcase,
    tint: "bg-[#F2F8FE] text-[#0D6EFD] border-[#DEEDFC]",
  },
  {
    label: "Jobs",
    href: "/jobs",
    icon: Building2,
    tint: "bg-[#FEF9F5] text-[#FA801C] border-[#FEEEE1]",
  },
  {
    label: "Competitions",
    href: "/competitions",
    icon: Trophy,
    tint: "bg-[#FFF8DE] text-[#B38600] border-[#FFC700]/35",
  },
  {
    label: "Courses",
    href: "/courses",
    icon: BookOpen,
    tint: "bg-[#F7F5FE] text-[#6548EE] border-[#EBE7FD]",
  },
  {
    label: "Practice",
    href: "/dsa",
    icon: Code2,
    tint: "bg-[#F3FBF6] text-[#05C165] border-[#DEF7EB]",
  },
  {
    label: "Mentorships",
    href: "/community",
    icon: Users,
    tint: "bg-[#FEF9F9] text-[#D63500] border-[#FDEBE5]",
  },
  {
    label: "Scholarships",
    href: "/opportunities",
    icon: GraduationCap,
    tint: "bg-[#F2F8FE] text-[#1C4980] border-[#DEEDFC]",
  },
  {
    label: "Certificates",
    href: "/certificates",
    icon: Award,
    tint: "bg-[#F6F6F6] text-[#383838] border-[#E2E2E2]",
  },
]

export function CategoryExplorer() {
  return (
    <section className="w-full bg-white border-b border-[#E2E2E2] py-8 sm:py-10">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg sm:text-xl font-bold text-[#1C1C1C]">Explore opportunities</h2>
          <Link
            href="/discover"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0D6EFD] hover:text-[#0B5ED7]"
          >
            View all
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            return (
              <Link
                key={cat.label}
                href={cat.href}
                className="group flex flex-col items-center gap-2.5 text-center"
              >
                <span
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full border flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] group-hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)] group-hover:-translate-y-0.5 transition-all ${cat.tint}`}
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </span>
                <span className="text-[11px] sm:text-[12px] font-semibold text-[#383838] group-hover:text-[#0D6EFD] leading-tight">
                  {cat.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
