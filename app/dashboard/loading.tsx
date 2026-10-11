import { AcademyPageShell } from "@/components/academy/academy-shell"
import { DashboardSkeleton } from "@/components/skeleton/dashboard/DashboardSkeleton"

export default function DashboardLoading() {
  return (
    <AcademyPageShell>
      <DashboardSkeleton />
    </AcademyPageShell>
  )
}

