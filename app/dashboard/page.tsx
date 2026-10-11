import { redirect } from "next/navigation"
import { createClient } from "@/utils/supabase/server"
import { getDashboardBundle } from "@/app/actions/user"
import { LearningDashboard } from "@/components/academy/learning-dashboard"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { dashboardGreetingName, dashboardLegacyDestination } from "@/lib/academy/dashboard-data"

export const dynamic = "force-dynamic"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string | string[] }>
} = {}) {
  const supabase = await createClient()
  let user = null
  try {
    const { data, error } = await supabase.auth.getUser()
    user = error ? null : data?.user || null
  } catch (e) {
    console.warn("Dashboard session verification failed:", e)
  }

  if (!user) {
    redirect("/login?next=/dashboard")
  }

  const params = await searchParams
  const legacyDestination = dashboardLegacyDestination(typeof params?.tab === "string" ? params.tab : undefined)
  if (legacyDestination) redirect(legacyDestination)

  let bundle: Awaited<ReturnType<typeof getDashboardBundle>> = null
  try {
    bundle = await getDashboardBundle()
  } catch (error) {
    console.warn("Dashboard account data unavailable:", error)
  }

  return (
    <AcademyPageShell>
      <LearningDashboard
        data={bundle}
        greetingName={dashboardGreetingName(bundle?.profile.name, user.user_metadata?.full_name)}
      />
    </AcademyPageShell>
  )
}
