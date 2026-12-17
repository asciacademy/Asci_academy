import { requireUser } from "@/lib/auth"

export default async function NotificationsLayout({ children }: { children: React.ReactNode }) {
  await requireUser({
    mode: "redirect",
    loginPath: "/auth/login",
    next: "/notifications",
  })
  return <>{children}</>
}
