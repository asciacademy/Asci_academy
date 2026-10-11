import type { Metadata } from "next"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { StitchDsaArena } from "@/components/dsa/stitch-dsa-arena"

export const metadata: Metadata = {
  title: "ASCI Practice & DSA Arena | Algorithmic Problem Solving & Execution",
  description: "Master algorithmic problem-solving with ASCI's enterprise DSA Arena. Interactive multi-language code runner, live memory visualizers, Big-O profilers, and asymptotic complexity diagnostics.",
}

export default function DSAPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0B0E14] text-[#151515] dark:text-[#EDEDED] flex flex-col justify-between selection:bg-[#0073E6]/20 selection:text-[#0073E6]">
      <AsciNavbar />
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <StitchDsaArena />
      </main>
      <AsciFooter />
    </div>
  )
}
