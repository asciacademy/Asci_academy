import { AcademyPageShell } from "@/components/academy/academy-shell"
import { AcademyState } from "@/components/academy/academy-primitives"

export default function TutorialsLoading() {
  return <AcademyPageShell><div className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8"><AcademyState variant="loading" title="Loading tutorials" message="Preparing the tutorial library…" /></div></AcademyPageShell>
}
