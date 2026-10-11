import { Metadata } from "next"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { getLiveClasses } from "@/app/actions/live-classes"
import { LiveClassesClient } from "./live-classes-client"

export const metadata: Metadata = {
  title: "Live Classes & Zoom Masterclasses | ASCI Academy",
  description:
    "Join live interactive Zoom masterclasses with principal engineers. Distributed systems, algorithms sprints, React 19 architecture, and career guidance.",
}

export const dynamic = "force-dynamic"

export default async function LiveClassesPage() {
  const res = await getLiveClasses()
  const classes = res.classes || []

  return (
    <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0B0E14] text-[#151515] dark:text-[#EDEDED] flex flex-col justify-between selection:bg-[#0073E6]/20 selection:text-[#0073E6]">
      <AsciNavbar />
      <main className="flex-1">
        <LiveClassesClient initialClasses={classes} />
      </main>
      <AsciFooter />
    </div>
  )
}
