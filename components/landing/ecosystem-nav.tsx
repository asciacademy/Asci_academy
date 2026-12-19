"use client"

import React, { useRef } from "react"
import Link from "next/link"
import { useReducedMotion } from "framer-motion"
import { BookOpen, GitBranch, Cpu, FolderCode, Trophy, Briefcase, Users, ArrowUpRight } from "lucide-react"
import { AppleGlassIcon, AppleGradientVariant } from "./primitives/apple-glass-icon"
import { useGsapEffect, gsap } from "@/lib/gsap-motion"

/**
 * ============================================================================
 * ASCI ECOSYSTEM QUICK NAVIGATION — TACTILE SAAS DOCK
 * ============================================================================
 * Segmented responsive product shortcuts with GSAP ScrollTrigger stagger:
 * Courses, DSA Simulators, AI Learning, Projects, Hackathons, Jobs & Internships, Community.
 */
export function EcosystemNav() {
  const prefersReduced = useReducedMotion()
  const dockRef = useRef<HTMLDivElement>(null)

  const items = [
    {
      title: "Courses",
      description: "CS fundamentals to AI",
      href: "/courses",
      iconComponent: BookOpen,
      appleVariant: "swift-orange" as AppleGradientVariant,
      badge: "47+",
    },
    {
      title: "DSA Simulators",
      description: "Visual step-through memory",
      href: "/practice",
      iconComponent: GitBranch,
      appleVariant: "xcode-blue" as AppleGradientVariant,
      badge: "474 Qs",
    },
    {
      title: "AI Learning",
      description: "LLMs, Agents & RAG",
      href: "/axel",
      iconComponent: Cpu,
      appleVariant: "metal-purple" as AppleGradientVariant,
      badge: "MCP",
    },
    {
      title: "Projects",
      description: "Production applications",
      href: "/build",
      iconComponent: FolderCode,
      appleVariant: "testflight-cyan" as AppleGradientVariant,
      badge: "Deploy",
    },
    {
      title: "Hackathons",
      description: "Bi-weekly sprint builds",
      href: "/opportunities",
      iconComponent: Trophy,
      appleVariant: "notes-amber" as AppleGradientVariant,
      badge: "Live",
    },
    {
      title: "Jobs & Internships",
      description: "Direct talent pipelines",
      href: "/career",
      iconComponent: Briefcase,
      appleVariant: "titanium-slate" as AppleGradientVariant,
      badge: "Hiring",
    },
    {
      title: "Community",
      description: "Peer code reviews & AMAs",
      href: "/community",
      iconComponent: Users,
      appleVariant: "safari-teal" as AppleGradientVariant,
      badge: "Discord",
    },
  ]

  useGsapEffect(() => {
    if (prefersReduced || !dockRef.current) return

    gsap.fromTo(
      dockRef.current.children,
      { y: 22, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.05,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: dockRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [prefersReduced])

  return (
    <section className="w-full py-5 sm:py-6 bg-[#F5F9FF] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={dockRef}
          className="flex items-stretch gap-2.5 overflow-x-auto pb-2 scrollbar-none"
        >
          {items.map((item) => (
            <div
              key={item.title}
              className="flex-1 min-w-[155px] group"
            >
              <Link
                href={item.href}
                className="h-full p-3.5 rounded-2xl border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-[#111722] hover:border-[#0D6EFD]/50 hover:shadow-[0_8px_20px_rgba(240,90,0,0.08)] hover:-translate-y-1 active:translate-y-0 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <AppleGlassIcon icon={item.iconComponent} variant={item.appleVariant} size="sm" />
                  <div className="flex items-center gap-1">
                    <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#F5F9FF] dark:bg-[#1C2433] text-[#64748B] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#232D3F] group-hover:border-[#0D6EFD]/30 group-hover:text-[#0D6EFD] transition-colors">
                      {item.badge}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0D6EFD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
                <div>
                  <div className="text-[13px] font-sans font-bold text-[#0F172A] dark:text-white group-hover:text-[#0D6EFD] transition-colors">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#667085] dark:text-[#94A3B8] truncate font-sans mt-0.5">
                    {item.description}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
