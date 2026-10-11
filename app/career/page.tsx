import type { Metadata } from "next"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { CareerIntelligenceSystemView } from "@/components/career-intelligence"

export const metadata: Metadata = {
  title: "ASCI Career Intelligence | Career Operating System & Placement Optimization",
  description:
    "The interconnected career operating system: Resume, Skills, Courses, Projects, Jobs, Internships, and Career Progress.",
}

export default function CareerPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-primary/20 selection:text-primary">
      <AsciNavbar />
      <main className="flex-1 w-full">
        <CareerIntelligenceSystemView />
      </main>
      <AsciFooter />
    </div>
  )
}
