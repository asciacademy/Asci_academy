import { EmptyState } from "@/components/ui/empty-state"

export default function VerifyNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-[760px] flex-col items-center justify-center px-4 py-16">
      <EmptyState
        title="Certificate not found"
        description="No credential matched that identifier in the ASCI Academy registry."
        action={{ label: "Look up another code", href: "/verify" }}
      />
    </main>
  )
}
