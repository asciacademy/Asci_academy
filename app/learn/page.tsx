import { redirect } from "next/navigation"

interface LearnPageProps {
  searchParams: Promise<{
    tab?: string
  }>
}

export default async function LearnPage({ searchParams }: LearnPageProps) {
  const params = await searchParams
  const destinations: Record<string, string> = { courses: "/courses", paths: "/paths", certificates: "/certificates", practice: "/practice" }
  redirect(params.tab && Object.hasOwn(destinations, params.tab) ? destinations[params.tab] : "/tutorials")
}
