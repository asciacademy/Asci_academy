"use client"

import React, { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SearchResultsView } from "@/components/search/search-results-view"
import { Loader2 } from "lucide-react"

function SearchLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
      <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
        Loading search engine...
      </p>
    </div>
  )
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 w-full">
        <Suspense fallback={<SearchLoadingFallback />}>
          <SearchResultsView />
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
