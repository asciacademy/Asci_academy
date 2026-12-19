import type { Metadata } from "next"
import PublicShell from "@/components/learn/PublicShell"
import { StitchDsaArena } from "@/components/dsa/stitch-dsa-arena"

export const metadata: Metadata = {
  title: "DSA Practice Arena",
  description: "Practice algorithmic problem-solving with interactive code execution, complexity notes, and structured DSA topics.",
}

export default function DSAPage() {
  return (
    <PublicShell>
      <StitchDsaArena />
    </PublicShell>
  )
}
