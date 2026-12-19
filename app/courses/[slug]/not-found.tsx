import Link from "next/link"
import { EmptyState } from "@/components/ui/empty-state"

export default function CourseNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-[760px] flex-col items-center justify-center px-4 py-16">
      <EmptyState
        title="Course not found"
        description="This course may have been renamed, unpublished, or the URL may be incorrect."
        action={{ label: "Browse courses", href: "/courses" }}
      />
      <Link href="/tutorials" className="mt-6 text-sm font-medium text-[var(--ds-primary)] underline underline-offset-4">
        Explore tutorials
      </Link>
    </main>
  )
}
