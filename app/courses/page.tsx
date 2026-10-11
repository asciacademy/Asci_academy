import type { Metadata } from "next"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { AcademyCourseCatalog } from "@/components/academy/course-catalog"

export const metadata: Metadata = {
  title: "Engineering Courses & Curriculum | ASCI Academy",
  description:
    "Explore programming and engineering courses by language, experience and access. Browse the curriculum and find your next lesson.",
  alternates: { canonical: "/courses" },
}

export default async function CoursesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams
  const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)?.slice(0, 120) ?? ""
  return (
    <AcademyPageShell>
      <AcademyCourseCatalog filters={{ q: first(params.q), language: first(params.language), category: first(params.category), level: first(params.level), access: first(params.access) }} />
    </AcademyPageShell>
  )
}
