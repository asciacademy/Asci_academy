import type { Metadata } from "next"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { PracticeCatalog } from "@/components/academy/practice-catalog"

export const metadata: Metadata = {
  title: "Programming Practice | ASCI Academy",
  description: "Build confidence with beginner JavaScript challenges, real browser tests, and explained language self-checks.",
}

export default async function PracticePage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const value = (key: string) => typeof params[key] === "string" ? params[key] as string : ""
  const filters = { query: value("query"), language: value("language"), difficulty: value("difficulty"), topic: value("topic"), status: value("status") }
  return <AcademyPageShell><PracticeCatalog key={JSON.stringify(filters)} filters={filters} /></AcademyPageShell>
}
