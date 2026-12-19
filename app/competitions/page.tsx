import type { Metadata } from "next"
import PublicShell from "@/components/learn/PublicShell"
import { StitchCompetitionsHub } from "@/components/competitions/stitch-competitions-hub"

export const metadata: Metadata = {
  title: "Compete & Hackathons",
  description:
    "Explore coding competitions, hackathons, and problem-solving challenges alongside ASCI Academy courses.",
}

export default function CompetitionsPage() {
  return (
    <PublicShell>
      <StitchCompetitionsHub />
    </PublicShell>
  )
}
