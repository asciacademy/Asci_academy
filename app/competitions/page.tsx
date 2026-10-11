import type { Metadata } from "next"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { StitchCompetitionsHub } from "@/components/competitions/stitch-competitions-hub"

export const metadata: Metadata = {
  title: "Compete & Hackathons | ASCI Academy",
  description:
    "Discover premier national hackathons, code sprints, and algorithmic challenges with verified cash prize pools, mentor support, and direct placement opportunities.",
}

export default function CompetitionsPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0B0E14] text-[#151515] dark:text-[#EDEDED] flex flex-col justify-between selection:bg-[#0073E6]/20 selection:text-[#0073E6]">
      <AsciNavbar />
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <StitchCompetitionsHub />
      </main>
      <AsciFooter />
    </div>
  )
}
