import { AcademyPageShell } from "@/components/academy/academy-shell"
import { AcademyState } from "@/components/academy/academy-primitives"

export default function PracticeLoading() {
  return (
    <AcademyPageShell>
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AcademyState
          variant="loading"
          title="Loading coding practice arena"
          message="Preparing the exercise catalog…"
          aria-label="Loading coding practice arena"
        />
      </div>
    </AcademyPageShell>
  )
}

