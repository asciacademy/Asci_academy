"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Menu, X, ArrowRight } from "lucide-react"

export function ClayNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="flex items-center justify-between gap-4 pb-8 border-b border-gray-100/80 relative" data-purpose="site-navigation">
      {/* Left Nav Links */}
      <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-6 sm:gap-7 text-[13px] font-semibold text-gray-700 tracking-tight">
        <Link className="hover:text-[#715E8D] transition-colors" href="/">Home</Link>
        <Link className="hover:text-[#715E8D] transition-colors" href="/courses">Tracks</Link>
        <Link className="hover:text-[#715E8D] transition-colors" href="/practice">Platform</Link>
        <Link className="hover:text-[#715E8D] transition-colors" href="/career">Career</Link>
      </nav>

      {/* Center Brand Logo */}
      <Link aria-label="ASCII Academy Home" className="flex items-center gap-2 group" href="/">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#FFAE34] to-[#715E8D] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
          <svg className="w-4 h-4 text-white transform -rotate-12" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 19.5h20L12 2zm0 4.5l6.5 11.5H5.5L12 6.5z" />
          </svg>
        </div>
        <span className="font-extrabold text-base sm:text-lg tracking-tight text-gray-900 group-hover:text-[#715E8D] transition-colors">
          ASCII Academy
        </span>
      </Link>

      {/* Right Action & Links */}
      <div className="flex items-center gap-3 sm:gap-5">
        <Link className="hidden sm:inline-block text-[13px] font-semibold text-gray-700 hover:text-[#715E8D] transition-colors" href="/login">
          Log In
        </Link>
        <Link
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-gray-800 bg-gray-50 border border-gray-200/90 rounded-full hover:bg-[#FFAE34]/15 hover:border-[#FFAE34] transition-all shadow-sm"
          href="/contact"
        >
          <span>Contact us</span>
          <ArrowRight className="w-3 h-3 text-gray-500" />
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-1.5 rounded-full hover:bg-gray-100 text-gray-700"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-2 p-5 bg-white rounded-2xl border border-gray-200 shadow-xl flex flex-col gap-3 md:hidden">
          <Link onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-gray-800 hover:text-[#715E8D] py-1" href="/">Home</Link>
          <Link onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-gray-800 hover:text-[#715E8D] py-1" href="/courses">Tracks</Link>
          <Link onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-gray-800 hover:text-[#715E8D] py-1" href="/practice">Platform</Link>
          <Link onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-gray-800 hover:text-[#715E8D] py-1" href="/career">Career</Link>
          <Link onClick={() => setMobileOpen(false)} className="text-sm font-semibold text-gray-800 hover:text-[#715E8D] py-1" href="/login">Log In</Link>
        </div>
      )}
    </header>
  )
}
