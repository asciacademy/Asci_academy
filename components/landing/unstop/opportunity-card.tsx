"use client"

import Link from "next/link"
import { Calendar, Users, MapPin, IndianRupee } from "lucide-react"
import { cn } from "@/lib/utils"

export type OpportunityKind =
  | "competition"
  | "internship"
  | "job"
  | "course"
  | "hackathon"
  | "mentorship"

export interface OpportunityCardData {
  id: string
  title: string
  organizer: string
  kind: OpportunityKind
  href: string
  logoText?: string
  logoColor?: string
  badge?: string
  badgeTone?: "free" | "urgent" | "live" | "paid" | "new"
  meta?: string
  deadline?: string
  urgent?: boolean
  participants?: string
  location?: string
  prizeOrPay?: string
  cta?: string
}

const KIND_LABEL: Record<OpportunityKind, string> = {
  competition: "Competition",
  internship: "Internship",
  job: "Job",
  course: "Course",
  hackathon: "Hackathon",
  mentorship: "Mentorship",
}

const BADGE_STYLES = {
  free: "bg-[#F3FBF6] text-[#05C165] border-[#DEF7EB]",
  urgent: "bg-[#FEF9F9] text-[#D63500] border-[#FDEBE5]",
  live: "bg-[#FFF8DE] text-[#B38600] border-[#FFC700]/40",
  paid: "bg-[#F2F8FE] text-[#0073E6] border-[#DEEDFC]",
  new: "bg-[#F7F5FE] text-[#6548EE] border-[#EBE7FD]",
}

export function OpportunityCard({ item }: { item: OpportunityCardData }) {
  const logoColor = item.logoColor ?? "#1C4980"

  return (
    <Link
      href={item.href}
      className={cn(
        "group flex flex-col w-[280px] sm:w-[300px] shrink-0 rounded-xl bg-white border border-[#E2E2E2]",
        "shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)]",
        "hover:shadow-[0_6px_16px_rgba(0,0,0,0.08),0_2px_4px_rgba(0,0,0,0.04)]",
        "hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
      )}
    >
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div
            className="w-11 h-11 rounded-lg border border-[#E2E2E2] flex items-center justify-center text-sm font-bold text-white shrink-0"
            style={{ backgroundColor: logoColor }}
            aria-hidden
          >
            {(item.logoText ?? item.organizer.slice(0, 2)).toUpperCase()}
          </div>
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F6F6F6] text-[#727272] border border-[#EDEDED]">
              {KIND_LABEL[item.kind]}
            </span>
            {item.badge && (
              <span
                className={cn(
                  "text-[11px] font-semibold px-2 py-0.5 rounded-md border",
                  BADGE_STYLES[item.badgeTone ?? "free"]
                )}
              >
                {item.badge}
              </span>
            )}
          </div>
        </div>

        <div className="min-h-[72px]">
          <h3 className="text-[15px] font-semibold leading-snug text-[#1C1C1C] line-clamp-2 group-hover:text-[#0073E6] transition-colors">
            {item.title}
          </h3>
          <p className="mt-1 text-[13px] text-[#727272] line-clamp-1">{item.organizer}</p>
          {item.meta && (
            <p className="mt-1 text-[12px] text-[#AFAFAF] line-clamp-1">{item.meta}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] text-[#727272] pt-1 border-t border-[#EDEDED]">
          {item.deadline && (
            <span
              className={cn(
                "inline-flex items-center gap-1 font-medium",
                item.urgent ? "text-[#D63500]" : "text-[#727272]"
              )}
            >
              <Calendar className="w-3.5 h-3.5" />
              {item.deadline}
            </span>
          )}
          {item.participants && (
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {item.participants}
            </span>
          )}
          {item.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {item.location}
            </span>
          )}
          {item.prizeOrPay && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#1C4980]">
              <IndianRupee className="w-3.5 h-3.5" />
              {item.prizeOrPay.replace(/^₹/, "")}
            </span>
          )}
        </div>
      </div>

      <div className="px-4 pb-4">
        <span className="flex items-center justify-center h-9 w-full rounded-lg text-[13px] font-semibold bg-[#F2F8FE] text-[#0073E6] group-hover:bg-[#0073E6] group-hover:text-white transition-colors">
          {item.cta ?? "View Details"}
        </span>
      </div>
    </Link>
  )
}
