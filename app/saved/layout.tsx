import { requireUser } from "@/lib/auth"

export default async function SavedLayout({ children }: { children: React.ReactNode }) {
  await requireUser({
    mode: "redirect",
    loginPath: "/auth/login",
    next: "/saved",
  })
  return <>{children}</>
}
