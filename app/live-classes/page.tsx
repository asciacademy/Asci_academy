import type { Metadata } from "next"
import PublicShell from "@/components/learn/PublicShell"
import { getLiveClasses } from "@/app/actions/live-classes"
import { LiveClassesClient } from "./live-classes-client"

export const metadata: Metadata = {
  title: "Live Classes",
  description: "Join scheduled live Computer Science classes, problem walkthroughs, and Q&A sessions on ASCI Academy.",
}

export const dynamic = "force-dynamic"

export default async function LiveClassesPage() {
  const res = await getLiveClasses()
  const classes = res.classes || []

  return (
    <PublicShell>
      <LiveClassesClient initialClasses={classes} />
    </PublicShell>
  )
}
