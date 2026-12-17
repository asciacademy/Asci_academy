import { requireRole } from "@/lib/auth"
import { AdminSidebar } from "@/components/admin/admin-sidebar"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const auth = await requireRole("admin", {
        mode: "redirect",
        loginPath: "/login",
        next: "/admin",
        forbiddenRedirect: "/",
    })

    const userName = auth.profile?.full_name || auth.email || "Admin"
    const userRole = auth.rawRole || auth.role

    return (
        <div className="flex min-h-screen bg-background text-foreground font-sans">
            <AdminSidebar userName={userName} userRole={userRole} />
            <main className="flex-1 ml-0 md:ml-64 pt-14 md:pt-0 min-h-screen flex flex-col">
                <div className="relative min-h-screen">
                    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto w-full">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}
