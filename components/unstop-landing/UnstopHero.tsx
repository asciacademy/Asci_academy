'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Layers,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import type { HomeTopic } from '@/components/home/types';
import { EMIL_EASE_OUT } from '@/components/motion/EmilMotion';

export default function UnstopHero({
  signedIn,
  courseCount = 0,
  pathCount = 0,
}: {
  signedIn: boolean;
  topics?: HomeTopic[];
  courseCount?: number;
  pathCount?: number;
}) {
  const prefersReduced = useReducedMotion();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');

  const mosaicCards = [
    {
      title: 'Courses',
      subtitle:
        courseCount > 0
          ? `${courseCount} structured courses with quizzes`
          : 'Structured lessons with quizzes',
      href: '/courses',
      Icon: GraduationCap,
      cardBg: 'bg-[#DEF7EB]',
      cardBorder: 'border-[#A7F3D0] hover:border-[#049A51]',
      iconBg: 'bg-white text-[#049A51] border-[#A7F3D0]',
    },
    {
      title: 'Learning Paths',
      subtitle:
        pathCount > 0
          ? `${pathCount} guided career roadmaps`
          : 'Ordered roadmaps with certificates',
      href: '/paths',
      Icon: Layers,
      cardBg: 'bg-[#DEEDFC]',
      cardBorder: 'border-[#BFDCF9] hover:border-[#0D6EFD]',
      iconBg: 'bg-white text-[#0D6EFD] border-[#BFDCF9]',
    },
    {
      title: 'Practice & DSA',
      subtitle: 'Browser coding labs & 474 DSA sheet',
      href: '/practice',
      Icon: Terminal,
      cardBg: 'bg-[#EBE7FD]',
      cardBorder: 'border-[#D8D1FB] hover:border-[#6548EE]',
      iconBg: 'bg-white text-[#6548EE] border-[#D8D1FB]',
    },
    {
      title: 'Career & Contests',
      subtitle: 'Live jobs, internships & hackathons',
      href: '/career',
      Icon: Briefcase,
      cardBg: 'bg-[#FFF8DE]',
      cardBorder: 'border-[#FDE68A] hover:border-[#D97706]',
      iconBg: 'bg-white text-[#B45309] border-[#FDE68A]',
    },
  ] as const;

  return (
    <section className="relative border-b border-[#E2E8F0] bg-white py-12 sm:py-16 lg:py-20">
      <div className="us-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left 6 cols: Clean Headline, Pill Search & CTAs */}
          <motion.div
            className="min-w-0 lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: EMIL_EASE_OUT }}
          >
            <h1 className="font-display text-balance text-[clamp(2.1rem,4.4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A]">
              Build the skills{' '}
              <span className="text-[#0D6EFD]">companies actually need.</span>
            </h1>

            <p className="mt-4 max-w-[46ch] text-pretty text-[16px] leading-[1.6] text-[#475569] sm:text-[17px]">
              Learn through structured courses, 14 language tutorials, in-browser coding labs, and verified career opportunities.
            </p>

            {/* Unstop Pill Search */}
            <form
              action="/explore"
              role="search"
              className="mt-6 flex w-full max-w-[480px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white p-1.5 transition-[border-color,box-shadow] duration-150 focus-within:border-[#0D6EFD] focus-within:ring-2 focus-within:ring-[#0D6EFD]/15"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
              <label htmlFor="hero-search" className="sr-only">
                Search courses, learning paths, tutorials, or skills
              </label>
              <input
                ref={inputRef}
                id="hero-search"
                name="q"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Python, Web Dev, SQL, DSA..."
                className="h-10 min-w-0 flex-1 bg-transparent px-2 text-[15px] text-[#0F172A] outline-none placeholder:text-[#64748B] sm:text-[14px]"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search query"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#64748B] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0D6EFD] px-5 text-[13.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B5ED7] sm:px-6"
              >
                Search
              </button>
            </form>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={signedIn ? '/dashboard/learning' : '/courses'}
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0D6EFD] px-6 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B5ED7] sm:w-auto"
              >
                <span>{signedIn ? 'Continue learning' : 'Explore courses'}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/paths"
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-6 text-[14px] font-semibold text-[#1C4980] transition-colors duration-150 hover:border-[#0D6EFD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD] sm:w-auto"
              >
                Learning paths
              </Link>
            </div>
          </motion.div>

          {/* Right 6 cols: Clean Unstop 2x2 Pastel Category Grid */}
          <motion.div
            className="min-w-0 lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: 0.05, ease: EMIL_EASE_OUT }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {mosaicCards.map((card) => {
                const Icon = card.Icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    className={`group flex min-h-[148px] flex-col justify-between rounded-[20px] border p-5 transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(15,23,42,0.12)] ${card.cardBg} ${card.cardBorder}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl border shadow-xs ${card.iconBg}`}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#1C4980]/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F172A]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-4">
                      <h2 className="text-[17px] font-bold tracking-[-0.015em] text-[#0F172A]">
                        {card.title}
                      </h2>
                      <p className="mt-1 text-[13px] leading-[1.45] text-[#334155]">
                        {card.subtitle}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
