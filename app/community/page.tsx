import React, { Suspense } from "react"
import type { Metadata } from "next"
import PublicShell from "@/components/learn/PublicShell"
import { CommunityContent } from "@/components/community/community-content"

export const metadata: Metadata = {
  title: "Community",
  description: "Collaborate with Computer Science learners, share projects, and discuss algorithms and engineering topics.",
}

export default function CommunityPage() {
  return (
    <PublicShell>
      <Suspense
        fallback={
          <div className="space-y-4 py-8 animate-pulse">
            <div className="h-10 w-1/3 rounded-full bg-[var(--ds-surface-muted)]" />
            <div className="h-64 rounded-2xl bg-[var(--ds-surface-muted)]" />
          </div>
        }
      >
        <CommunityContent />
      </Suspense>
    </PublicShell>
  )
}
