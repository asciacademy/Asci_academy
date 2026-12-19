"use client"

import type { KeyboardEvent } from "react"
import { MasterNavbar } from "@/components/navigation/master-navbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"

export const ACADEMY_NAVIGATION = [
  { href: "/tutorials", label: "Tutorials", routes: ["/tutorials", "/learn", "/learning"] },
  { href: "/courses", label: "Courses", routes: ["/courses"] },
  { href: "/practice", label: "Practice", routes: ["/practice", "/dsa", "/sandbox"] },
  { href: "/projects", label: "Projects", routes: ["/projects"] },
  { href: "/career", label: "Career", routes: ["/career", "/jobs", "/internships", "/opportunities", "/resume", "/applications"] },
  { href: "/dashboard", label: "My learning", routes: ["/dashboard"] },
] as const

export function dismissAcademyDisclosure(event: KeyboardEvent<HTMLDetailsElement>) {
  if (event.key !== "Escape" || !event.currentTarget.open) return
  event.preventDefault()
  event.currentTarget.open = false
  event.currentTarget.querySelector("summary")?.focus()
}

export function AcademyHeader() {
  return <MasterNavbar skipTarget="#academy-main" />
}

export function AcademyFooter() {
  return <UnstopFooter />
}
