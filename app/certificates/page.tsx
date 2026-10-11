import type { Metadata } from "next"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { StitchAxelCredentials } from "@/components/axel/stitch-axel-credentials"

export const metadata: Metadata = {
  title: "Verifiable Credentials & Diplomas | ASCI Academy",
  description:
    "Official institutional engineering diplomas and on-chain verifiable credentials issued jointly by Gravit Systems and ASCI Academy.",
}

export default function CertificatesPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0B0E14] text-[#151515] dark:text-[#EDEDED] flex flex-col justify-between selection:bg-primary/20 selection:text-primary">
      <AsciNavbar />
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <StitchAxelCredentials />
      </main>
      <AsciFooter />
    </div>
  )
}
