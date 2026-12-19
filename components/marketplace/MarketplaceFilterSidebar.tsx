'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import {
  SlidersHorizontal,
  X,
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  GraduationCap,
  Code2,
  Calendar,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export interface FilterOption {
  value: string;
  label: string;
  count?: number | string;
}

export interface MarketplaceFilterSidebarProps {
  currentKind?: string;
  currentMode?: string;
  currentLocation?: string;
  currentCompensation?: string;
  currentDuration?: string;
  currentSkill?: string;
  currentEligibility?: string;
  currentDeadline?: string;
  basePath?: string;
  counts?: Record<string, number>;
  skillOptions?: string[];
}

export default function MarketplaceFilterSidebar({
  currentKind = '',
  currentMode = '',
  currentLocation = '',
  currentCompensation = '',
  currentDuration = '',
  currentSkill = '',
  currentEligibility = '',
  currentDeadline = '',
  basePath = '/dashboard/opportunities',
  counts = {},
  skillOptions = [],
}: MarketplaceFilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);

  // Helper to build URL with updated params
  const createFilterUrl = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('page'); // reset page on filter change

    if (!value || value === 'all' || params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    const queryStr = params.toString();
    return `${basePath}${queryStr ? `?${queryStr}` : ''}`;
  };

  const hasActiveFilters = Boolean(
    currentKind ||
      currentMode ||
      currentLocation ||
      currentCompensation ||
      currentDuration ||
      currentSkill ||
      currentEligibility ||
      currentDeadline ||
      searchParams.get('q')
  );

  const categories = [
    { value: '', label: 'All Categories', path: '/dashboard/opportunities' },
    { value: 'internship', label: 'Internships', path: '/dashboard/internships' },
    { value: 'job', label: 'Full-Time Jobs', path: '/dashboard/jobs' },
    { value: 'competition', label: 'Competitions', path: '/dashboard/competitions' },
    { value: 'hackathon', label: 'Hackathons', path: '/dashboard/hackathons' },
    { value: 'scholarship', label: 'Scholarships', path: '/dashboard/scholarships' },
    { value: 'workshop', label: 'Workshops', path: '/dashboard/workshops' },
  ];

  const workModes = ['Remote', 'Hybrid', 'On-site'];
  const locations = ['Remote', 'Bengaluru', 'Delhi NCR', 'Mumbai', 'Hyderabad', 'Pune'];
  const compensations = [
    { value: 'paid', label: 'Paid / Stipend Offered' },
    { value: 'unpaid', label: 'Unpaid / Certificate Only' },
  ];
  const durations = [
    { value: '1m', label: '< 1 month' },
    { value: '1-3m', label: '1 – 3 months' },
    { value: '3-6m', label: '3 – 6 months' },
    { value: '6m+', label: '> 6 months' },
  ];
  const skills = skillOptions;
  const deadlines = [
    { value: 'week', label: 'Closing in 7 Days' },
    { value: 'month', label: 'Closing this Month' },
  ];

  const sidebarContent = (
    <div className="space-y-6">
      {/* Filter Header & Clear */}
      <div className="flex items-center justify-between border-b border-ink/10 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-blue" />
          <h3 className="text-[16px] font-black text-ink">Filter Results</h3>
        </div>

        {hasActiveFilters ? (
          <Link
            href={basePath}
            className="text-[12px] font-extrabold text-coral hover:underline"
          >
            Clear all
          </Link>
        ) : (
          <span className="text-[11.5px] font-bold text-muted">All Filters</span>
        )}
      </div>

      {/* 1. Category */}
      <div className="space-y-2.5">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-navy-subtle">
          Category
        </p>
        <div className="space-y-1">
          {categories.map((c) => {
            const isSelected =
              (!currentKind && c.value === '') || currentKind === c.value;
            return (
              <Link
                key={c.label}
                href={c.path}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] font-bold transition-colors ${
                  isSelected
                    ? 'bg-blue-soft text-blue font-bold border border-blue/20'
                    : 'text-navy-soft hover:bg-paper-2 hover:text-navy border border-transparent'
                }`}
              >
                <span>{c.label}</span>
                {isSelected && (
                  <span className="h-1.5 w-1.5 rounded-full bg-blue" />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 2. Work Mode */}
      <div className="space-y-2.5 border-t border-dashed border-navy/15 pt-4">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-navy-subtle">
          Work Mode
        </p>
        <div className="space-y-1">
          {workModes.map((mode) => {
            const isSelected = currentMode.toLowerCase() === mode.toLowerCase();
            return (
              <Link
                key={mode}
                href={createFilterUrl('mode', mode)}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] font-bold transition-colors ${
                  isSelected
                    ? 'bg-blue-soft text-navy font-extrabold'
                    : 'text-navy-soft hover:bg-paper-2 hover:text-navy border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`grid h-4 w-4 place-items-center rounded border text-[10px] ${
                      isSelected
                        ? 'border-navy bg-navy text-white'
                        : 'border-navy/25 bg-white'
                    }`}
                  >
                    {isSelected ? '✓' : ''}
                  </span>
                  <span>{mode}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3. Location */}
      <div className="space-y-2.5 border-t border-dashed border-navy/15 pt-4">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-navy-subtle flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          <span>Location</span>
        </p>
        <div className="space-y-1">
          {locations.map((loc) => {
            const isSelected =
              currentLocation.toLowerCase() === loc.toLowerCase();
            return (
              <Link
                key={loc}
                href={createFilterUrl('location', loc)}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] font-bold transition-colors ${
                  isSelected
                    ? 'bg-blue-soft text-navy font-extrabold'
                    : 'text-navy-soft hover:bg-paper-2 hover:text-navy border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`grid h-4 w-4 place-items-center rounded border text-[10px] ${
                      isSelected
                        ? 'border-navy bg-navy text-white'
                        : 'border-navy/25 bg-white'
                    }`}
                  >
                    {isSelected ? '✓' : ''}
                  </span>
                  <span>{loc}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 4. Compensation */}
      <div className="space-y-2.5 border-t border-dashed border-navy/15 pt-4">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-navy-subtle">
          Compensation
        </p>
        <div className="space-y-1">
          {compensations.map((comp) => {
            const isSelected = currentCompensation === comp.value;
            return (
              <Link
                key={comp.value}
                href={createFilterUrl('compensation', comp.value)}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] font-bold transition-colors ${
                  isSelected
                    ? 'bg-blue-soft text-navy font-extrabold'
                    : 'text-navy-soft hover:bg-paper-2 hover:text-navy border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`grid h-4 w-4 place-items-center rounded border text-[10px] ${
                      isSelected
                        ? 'border-navy bg-navy text-white'
                        : 'border-navy/25 bg-white'
                    }`}
                  >
                    {isSelected ? '✓' : ''}
                  </span>
                  <span>{comp.label}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 6. Technical Skills */}
      <div className="space-y-2.5 border-t border-dashed border-navy/15 pt-4">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-navy-subtle flex items-center gap-1">
          <Code2 className="h-3 w-3" />
          <span>Skills Required</span>
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {skills.map((skill) => {
            const isSelected =
              currentSkill.toLowerCase() === skill.toLowerCase();
            return (
              <Link
                key={skill}
                href={createFilterUrl('skill', skill)}
                className={`px-2.5 py-1 rounded-md text-[11.5px] font-bold transition-all border ${
                  isSelected
                    ? 'bg-navy text-white border-navy shadow-[0_8px_24px_rgba(16,29,58,0.10)]'
                    : 'bg-white text-navy border-navy/15 hover:border-navy'
                }`}
              >
                {skill}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 7. Deadline Urgency */}
      <div className="space-y-2.5 border-t border-dashed border-navy/15 pt-4">
        <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-navy-subtle flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          <span>Application Deadline</span>
        </p>
        <div className="space-y-1">
          {deadlines.map((dl) => {
            const isSelected = currentDeadline === dl.value;
            return (
              <Link
                key={dl.value}
                href={createFilterUrl('deadline', dl.value)}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] font-bold transition-colors ${
                  isSelected
                    ? 'bg-coral-soft text-coral font-extrabold'
                    : 'text-navy-soft hover:bg-paper-2 hover:text-navy border border-transparent'
                }`}
              >
                <span>{dl.label}</span>
                {isSelected && (
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Toggle Button */}
      <div className="lg:hidden mb-4">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#E2E2E2] bg-white px-4 py-2.5 text-[13.5px] font-bold text-[#1C4980]"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-blue" />
            <span>Filter Opportunities</span>
          </span>
          {hasActiveFilters && (
            <span className="px-2 py-0.5 rounded-full bg-blue text-white text-[11px] font-bold">
              Active
            </span>
          )}
        </button>
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 rounded-[18px] border border-navy/10 bg-white p-5 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-navy/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-[320px] w-full bg-white p-6 overflow-y-auto border-l border-navy">
            <div className="flex items-center justify-between border-b border-ink/10 pb-3 mb-4">
              <span className="text-[16px] font-extrabold text-ink">
                Filters
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#E2E2E2] text-[#1C4980]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
