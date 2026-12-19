import DashboardShell from "@/app/dashboard/DashboardShell"
import { requireRole } from "@/lib/auth"
import type { Notification } from "@/lib/types"

export default async function EmployerLayout({ children }: { children: React.ReactNode }) {
  const auth = await requireRole(["employer", "admin"], {
    mode: "redirect",
    loginPath: "/auth/login",
    next: "/employer",
    forbiddenRedirect: "/dashboard",
  })

  const [{ data: notifications }, { count: unread }, { data: settings }] = await Promise.all([
    auth.supabase
      .from("notifications")
      .select("id, title, body, link, read_at, created_at")
      .eq("user_id", auth.userId)
      .order("created_at", { ascending: false })
      .limit(6),
    auth.supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", auth.userId)
      .is("read_at", null),
    auth.supabase.from("site_settings").select("announcement").maybeSingle(),
  ])

  return (
    <DashboardShell
      role={auth.role}
      name={auth.profile?.full_name || auth.email || "Employer"}
      email={auth.email ?? ""}
      badges={{ "/dashboard/notifications": unread ?? 0 }}
      notifications={(notifications ?? []) as Notification[]}
      unread={unread ?? 0}
      announcement={settings?.announcement ?? null}
    >
      {children}
    </DashboardShell>
  )
}
