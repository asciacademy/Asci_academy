"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { AsciLogo } from "@/components/asci-logo"
import { ArrowRight, Check } from "lucide-react"

export function AsciFooter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)
  const prefersReduced = useReducedMotion()

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
    }
  }

  interface FooterLink {
    label: string
    href: string
    external?: boolean
  }

  interface FooterColumn {
    title: string
    subtitle?: string
    links: FooterLink[]
  }

  const columns: FooterColumn[] = [
    {
      title: "Learning",
      subtitle: "CURRICULUM",
      links: [
        { label: "Courses", href: "/courses" },
        { label: "Learning Paths", href: "/paths" },
        { label: "Practice Arena", href: "/practice" },
      ],
    },
    {
      title: "Live Classes",
      subtitle: "COHORTS",
      links: [
        { label: "Active Cohorts", href: "/live-classes" },
        { label: "Office Hours", href: "/live-classes" },
      ],
    },
    {
      title: "Projects",
      subtitle: "CAPSTONES",
      links: [
        { label: "Production Capstones", href: "/projects" },
        { label: "System Sandboxes", href: "/projects" },
      ],
    },
    {
      title: "AI",
      subtitle: "INTELLIGENCE",
      links: [
        { label: "Agent Architecture", href: "/courses/ai" },
        { label: "RAG Systems", href: "/courses/ai" },
      ],
    },
    {
      title: "Careers",
      subtitle: "OPPORTUNITIES",
      links: [
        { label: "Jobs", href: "/career" },
        { label: "Internships", href: "/career" },
        { label: "Hackathons", href: "/career" },
      ],
    },
    {
      title: "Resources",
      subtitle: "SPECS & GUIDES",
      links: [
        { label: "Resume Analyzer", href: "/resume" },
        { label: "Verification Registry", href: "/verify" },
      ],
    },
    {
      title: "Community",
      subtitle: "NETWORK",
      links: [
        { label: "Engineers Network", href: "/community" },
        { label: "Open Source", href: "https://github.com", external: true },
      ],
    },
  ]

  return (
    <footer className="w-full bg-[#111111] dark:bg-[#0B0E14] text-white pt-16 pb-12 border-t border-[#222222]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Entrance Reveal */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#222222]"
        >
          {/* Brand Info & Newsletter (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block mb-3">
                <AsciLogo size="md" showText={true} />
              </Link>
              <div className="text-xs font-mono text-[#A7B0BF] mb-4">
                Academy of Software Craft &amp; Intelligence
              </div>
              <p className="text-sm text-[#94A3B8] font-sans leading-relaxed max-w-[320px] mb-4">
                ASCI Academy empowers engineers with first-principles computer science curriculum, real-world systems, and direct employer pipelines.
              </p>

              {/* Contact info */}
              <div className="space-y-1 text-xs font-mono text-[#94A3B8] mb-6">
                <div>support@asci.dev</div>
                <div>Bangalore, India</div>
              </div>

              {/* Social icons with required aria-labels */}
              <div className="flex items-center gap-3 mb-6">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg bg-[#1A1A1A] border border-[#2E2E2E] text-[#94A3B8] hover:text-[#F05A00] transition-colors"
                >
                  <span className="text-xs font-mono font-bold">GH</span>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter / X"
                  className="p-2 rounded-lg bg-[#1A1A1A] border border-[#2E2E2E] text-[#94A3B8] hover:text-[#F05A00] transition-colors"
                >
                  <span className="text-xs font-mono font-bold">X</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg bg-[#1A1A1A] border border-[#2E2E2E] text-[#94A3B8] hover:text-[#F05A00] transition-colors"
                >
                  <span className="text-xs font-mono font-bold">IN</span>
                </a>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord"
                  className="p-2 rounded-lg bg-[#1A1A1A] border border-[#2E2E2E] text-[#94A3B8] hover:text-[#F05A00] transition-colors"
                >
                  <span className="text-xs font-mono font-bold">DC</span>
                </a>
              </div>

              {/* System Status Indicator (Sapphire pulse - zero green) */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1A1A1A] border border-[#2E2E2E] text-xs font-mono text-[#CBD5E1]">
                <span className="w-2 h-2 rounded-full bg-[#0073E6] animate-pulse" />
                <span className="text-[#94A3B8]">SYSTEM STATUS</span>
                <span className="text-white font-bold">● OPERATIONAL</span>
              </div>
            </div>

            {/* Newsletter Input */}
            <div className="max-w-[340px] mt-6">
              <div className="text-xs font-mono font-bold text-[#E2E8F0] uppercase tracking-wider mb-2">
                Engineering Dispatch
              </div>
              <p className="text-xs text-[#94A3B8] mb-3">
                Get the latest courses, opportunities and engineering resources.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0073E6]/20 border border-[#0073E6]/40 text-[#60A5FA] text-xs font-mono">
                  <Check className="w-4 h-4" />
                  <span>Subscribed to ASCI Weekly!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@company.com"
                    required
                    className="flex-1 bg-[#1A1A1A] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#6B7280] focus:outline-hidden focus:border-[#F05A00] font-mono"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="p-2 rounded-xl bg-[#F05A00] hover:bg-[#d95100] text-white transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* 7 Navigation Columns (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-1">
                  {col.title}
                </h4>
                {col.subtitle && (
                  <span className="text-[10px] font-mono text-[#64748B] uppercase block mb-3">
                    {col.subtitle}
                  </span>
                )}
                <ul className="space-y-2 text-xs font-sans">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="text-[#94A3B8] hover:text-[#F05A00] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#64748B]">
          <div>
            © {new Date().getFullYear()} ASCI Academy. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#94A3B8] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#94A3B8] transition-colors">
              Terms of Service
            </Link>
            <Link href="/conduct" className="hover:text-[#94A3B8] transition-colors">
              Code of Conduct
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#94A3B8] transition-colors">
              Sitemap
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
