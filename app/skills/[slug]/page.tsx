import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SkillEvidenceView } from "@/components/skills/skill-evidence-view"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const titleName = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
    .replace(/Rag/i, "RAG")
    .replace(/Ai/i, "AI")

  return {
    title: `${titleName} — Skill Evidence & Multi-Modal Proof | ASCI Academy`,
    description: `Inspect verified evidence for ${titleName}: curriculum completed, coding challenges solved, production capstone systems, and benchmark assessment proofs.`,
  }
}

export default async function SkillPage({ params }: PageProps) {
  const { slug } = await params

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <Navbar />
      <SkillEvidenceView skillSlug={slug} />
      <Footer />
    </main>
  )
}
