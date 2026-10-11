import { SandboxSkeleton } from "@/components/skeleton/simulator"

export default function SandboxCallStackLoading() {
  return (
    <div className="min-h-screen bg-background p-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto">
      <SandboxSkeleton />
    </div>
  )
}
