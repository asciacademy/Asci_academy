"use client"

import React, { useRef } from "react"
import Image from "next/image"
import { useReducedMotion } from "framer-motion"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, gsap } from "@/lib/gsap-motion"

export function TrustStrip() {
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const tickerRef = useRef<HTMLDivElement>(null)

  const companies = [
    { name: "Google", logo: "/company-logos/google.svg" },
    { name: "Microsoft", logo: "/company-logos/microsoft.svg" },
    { name: "Amazon", logo: "/company-logos/amazon.svg" },
    { name: "Meta", logo: "/company-logos/meta.svg" },
    { name: "Razorpay", logo: "/company-logos/razorpay.svg" },
    { name: "Zerodha", logo: "/company-logos/zerodha.svg" },
  ]

  useGsapEffect(() => {
    if (prefersReduced || !tickerRef.current) return

    gsap.fromTo(
      tickerRef.current.children,
      { y: 16, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 0.8,
        scale: 1,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: tickerRef.current,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [prefersReduced])

  return (
    <section ref={sectionRef} className="w-full py-4.5 sm:py-5.5 bg-white dark:bg-[#0B0E14] border-y border-[#E6E6E3] dark:border-[#232D3F] overflow-hidden transition-colors">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Clean Label */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-[11px] sm:text-[12px] font-bold tracking-wider text-[#667085] dark:text-[#94A3B8] uppercase">
              BUILT FOR ASPIRING ENGINEERS
            </span>
            <SparkleStar color="#F05A00" size={14} className="hidden sm:inline-block" />
          </div>

          {/* Muted Monochrome Logos with GSAP Entrance & Micro-interaction */}
          <div
            ref={tickerRef}
            className="flex items-center flex-wrap gap-8 sm:gap-12 md:gap-14 opacity-80 dark:opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          >
            {companies.map((company) => (
              <div
                key={company.name}
                className="h-6 flex items-center justify-center filter contrast-75 hover:contrast-100 hover:scale-105 active:scale-95 transition-all select-none cursor-pointer"
                title={company.name}
              >
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={90}
                  height={24}
                  className="h-5 sm:h-5.5 w-auto object-contain dark:invert"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
