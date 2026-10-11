import React, { Suspense } from "react"
import type { Metadata } from "next"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { CommunityContent } from "@/components/community/community-content"

export const metadata: Metadata = {
  title: "Peer Engineering Community & Showcase | ASCI Academy",
  description:
    "Collaborate with fellow systems engineers, share production capstone proofs, debug complex algorithmic challenges, and participate in technical discussions.",
}

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0B0E14] text-[#151515] dark:text-[#EDEDED] flex flex-col justify-between selection:bg-[#0073E6]/20 selection:text-[#0073E6]">
      <AsciNavbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-[1240px] mx-auto px-4 py-12 animate-pulse space-y-4">
              <div className="h-10 bg-secondary rounded-full w-1/3" />
              <div className="h-64 bg-secondary rounded-2xl" />
            </div>
          }
        >
          <CommunityContent />
        </Suspense>
      </main>
      <AsciFooter />
    </div>
  )
}
