import { requireUser } from "@/lib/auth"
import { ApplicationsPageClient } from "@/components/applications/applications-page-client"

export default async function ApplicationsPage() {
  await requireUser({
    mode: "redirect",
    loginPath: "/auth/login",
    next: "/applications",
  })

  return <ApplicationsPageClient />
}
