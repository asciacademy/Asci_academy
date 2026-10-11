import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { ClayLandingPage } from "@/components/landing/clay/clay-landing-page"
import { ClayNavbar } from "@/components/landing/clay/clay-navbar"
import { ClayHero } from "@/components/landing/clay/clay-hero"
import { ClayCategoryCarousel } from "@/components/landing/clay/clay-category-carousel"
import { ClayTracksSection } from "@/components/landing/clay/clay-tracks-section"
import { ClayPracticeSandbox } from "@/components/landing/clay/clay-practice-sandbox"
import { ClayCommunityCard } from "@/components/landing/clay/clay-community-card"

describe("ASCI Academy — Claymorphism / 3D Educational Visuals Landing Page", () => {
  it("renders the master ClayLandingPage with atmospheric purple canvas and card container", () => {
    const html = renderToStaticMarkup(<ClayLandingPage />)
    expect(html).toContain("bg-[#7F7096]")
    expect(html).toContain("data-purpose=\"academy-landing-card\"")
    expect(html).toContain("selection:bg-[#FFAE34]")
    expect(html).toContain("selection:text-white")
    // Verifies floating sparkles exist
    expect(html).toContain("polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%)")
  })

  it("renders ClayNavbar with brand logo, nav links, and Contact us button", () => {
    const html = renderToStaticMarkup(<ClayNavbar />)
    expect(html).toContain("ASCII Academy")
    expect(html).toContain("Home")
    expect(html).toContain("Tracks")
    expect(html).toContain("Platform")
    expect(html).toContain("Career")
    expect(html).toContain("Log In")
    expect(html).toContain("Contact us")
  })

  it("renders ClayHero with amber sparkle pill, swoop line, and sub-stats without Axel mascot", () => {
    const html = renderToStaticMarkup(<ClayHero />)
    expect(html).toContain("Level Up Your")
    expect(html).toContain("Skills")
    expect(html).toContain("bg-[#FFAE34]")
    expect(html).toContain("Engineering Class")
    expect(html).toContain("RE Production")
    expect(html).toContain("2026.04")
    expect(html).toContain("5K+ ALUMNI")
    expect(html).toContain("474+ CHALLENGES")
    expect(html).toContain("Join us")
    // Ensure Axel image is not present
    expect(html).not.toContain("axel-hero")
    expect(html).not.toContain("axel-mascot")
  })

  it("renders ClayCategoryCarousel with 4 pastel squircle pods and navigation arrows", () => {
    const html = renderToStaticMarkup(<ClayCategoryCarousel />)
    expect(html).toContain("Previous Category")
    expect(html).toContain("Next Category")
    expect(html).toContain("UI &amp; Full-Stack")
    expect(html).toContain("DSA &amp; Systems")
    expect(html).toContain("AI &amp; Agents")
    expect(html).toContain("Cloud &amp; Scale")
    expect(html).toContain("bg-[#FF8AA8]")
    expect(html).toContain("bg-[#A8B2FE]")
    expect(html).toContain("bg-[#77DFF2]")
    expect(html).toContain("bg-[#FFAA6B]")
  })

  it("renders ClayTracksSection with 3-column bento cards and purple highlight card", () => {
    const html = renderToStaticMarkup(<ClayTracksSection />)
    expect(html).toContain("Our Class")
    expect(html).toContain("UI &amp; Full-Stack")
    expect(html).toContain("React 19")
    expect(html).toContain("Next.js")
    expect(html).toContain("AI Engineering")
    expect(html).toContain("AGENT LOOP // 60 FPS")
    expect(html).toContain("KEYFRAME #04")
    expect(html).toContain("Data Structures")
    expect(html).toContain("A2Z DSA Sheet")
  })

  it("renders ClayPracticeSandbox with compiler tabs and test runner", () => {
    const html = renderToStaticMarkup(<ClayPracticeSandbox />)
    expect(html).toContain("Compile &amp; Test Live")
    expect(html).toContain("C++20")
    expect(html).toContain("Python 3.12")
    expect(html).toContain("TypeScript")
    expect(html).toContain("Run Test")
    expect(html).toContain("Kadane&#x27;s Algorithm")
  })

  it("renders ClayCommunityCard with trusted community statement and footer links", () => {
    const html = renderToStaticMarkup(<ClayCommunityCard />)
    expect(html).toContain("Helps you learn and hone your skills through a trusted")
    expect(html).toContain("ASCI Academy")
    expect(html).toContain("community")
    expect(html).toContain("Join Cohort")
    expect(html).toContain("Courses")
    expect(html).toContain("DSA Arena")
    expect(html).toContain("Career")
    expect(html).toContain("Archived by ASCI • 2026")
  })
})
