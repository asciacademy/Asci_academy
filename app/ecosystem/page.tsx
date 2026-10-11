import type { Metadata } from "next"
import { EcosystemHomePage } from "@/components/ecosystem/ecosystem-home-page"

export const metadata: Metadata = {
  title: "ASCI Academy — Connected Engineering Career Ecosystem",
  description:
    "Learn, build, compete, and get hired. ASCI Academy connects technical courses, capstone projects, global hackathons, and verified recruiter pipelines.",
}

export const revalidate = 3600

export default function EcosystemPage() {
  return <EcosystemHomePage />
}
