import * as React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProfileSkeleton } from "@/components/skeleton/profile/ProfileSkeleton"

export default function PublicProfileLoading() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <ProfileSkeleton />
      </main>
      <Footer />
    </div>
  )
}
