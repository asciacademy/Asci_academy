import * as React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { OpportunityDetailSkeleton } from "@/components/skeleton/opportunities/OpportunityDetailSkeleton"

export default function OpportunityDetailLoading() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <OpportunityDetailSkeleton />
      </main>
      <Footer />
    </div>
  )
}
