import type { Metadata } from "next"
import PublicShell from "@/components/learn/PublicShell"
import { StitchAxelCredentials } from "@/components/axel/stitch-axel-credentials"

export const metadata: Metadata = {
  title: "Axel Study Assistant",
  description: "Guided Computer Science problem hints and certificate lookup powered by ASCI Academy.",
}

export default function AxelPage() {
  return (
    <PublicShell>
      <StitchAxelCredentials />
    </PublicShell>
  )
}
