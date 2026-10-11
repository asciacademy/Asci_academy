import Link from "next/link"
import { AcademyPageShell } from "@/components/academy/academy-shell"

export default function TutorialNotFound() {
  return <AcademyPageShell><div className="mx-auto max-w-2xl px-4 py-20 text-center"><p className="text-sm font-semibold text-[#0073E6] dark:text-blue-300">Tutorial library</p><h1 className="mt-3 text-3xl font-bold text-[#1C4980] dark:text-blue-100">That lesson isn&apos;t in the library</h1><p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">The language or chapter address may be incorrect. Find an available introductory track in the tutorial catalog.</p><Link href="/tutorials" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-[#0073E6] px-5 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0073E6]">Browse tutorials</Link></div></AcademyPageShell>
}
