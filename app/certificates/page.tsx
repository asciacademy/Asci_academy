import type { Metadata } from "next"
import PublicShell from "@/components/learn/PublicShell"
import { StitchAxelCredentials } from "@/components/axel/stitch-axel-credentials"

export const metadata: Metadata = {
  title: "Certificates & Credentials",
  description: "Completion certificates issued by ASCI Academy and verifiable online through the public registry.",
}

export default function CertificatesPage() {
  return (
    <PublicShell>
      <StitchAxelCredentials />
    </PublicShell>
  )
}
