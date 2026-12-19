import DashboardShell from "@/app/dashboard/DashboardShell"
import { requireRole } from "@/lib/auth"
import type { Notification } from "@/lib/types"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const auth = await requireRole("admin", {
    mode: "redirect",
    loginPath: "/auth/login",
    next: "/admin",
    forbiddenRedirect: "/",
  })

  const [listings, courses, instructors, pendingUtrs, notifRes, unreadRes, settingsRes] =
    await Promise.all([
      auth.supabase.from("opportunities").select("id", { count: "exact", head: true }).eq("status", "pending"),
      auth.supabase.from("courses").select("id", { count: "exact", head: true }).eq("status", "pending"),
      auth.supabase.from("instructor_applications").select("id", { count: "exact", head: true }).eq("status", "pending"),
      auth.supabase
        .from("payment_orders")
        .select("id", { count: "exact", head: true })
        .in("status", ["pending", "awaiting_verification"])
        .not("utr_number", "is", null),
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
      role="admin"
      name={auth.profile?.full_name || auth.email || "Admin"}
      email={auth.email ?? ""}
      badges={{
        "/dashboard/admin/listings": listings.count ?? 0,
        "/dashboard/admin/courses": courses.count ?? 0,
        "/dashboard/admin/instructors": instructors.count ?? 0,
        "/admin/payments": pendingUtrs.count ?? 0,
        "/dashboard/notifications": unreadRes.count ?? 0,
      }}
      notifications={(notifRes.data ?? []) as Notification[]}
      unread={unreadRes.count ?? 0}
      announcement={settingsRes.data?.announcement ?? null}
    >
      {children}
    </DashboardShell>
  )
}
