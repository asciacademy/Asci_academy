"use client"

import React from "react"
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard"

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col justify-center py-6 sm:py-12">
      <OnboardingWizard />
    </main>
  )
}
