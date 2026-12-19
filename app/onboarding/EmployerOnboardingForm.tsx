'use client';

import React, { useState } from 'react';
import { useActionState } from 'react';
import { saveEmployerOnboarding } from './actions';
import { Button } from '@/components/design-system/actions/Button';
import { TextInput } from '@/components/design-system/forms/FormControls';
import { Notice } from '@/components/ui';
import {
  Building2,
  Mail,
  User,
  Globe,
  MapPin,
  Briefcase,
  Users,
  ShieldCheck,
  Linkedin,
  ArrowRight,
  Info,
} from 'lucide-react';

const INDUSTRIES = [
  'Developer Tools & Infrastructure',
  'AI & Machine Learning',
  'FinTech & Payments',
  'Enterprise SaaS',
  'E-Commerce & Retail',
  'HealthTech & Bio',
  'EdTech & Learning',
  'Cybersecurity & Privacy',
  'Web3 & Distributed Systems',
  'Robotics & Hardware',
];

const COMPANY_SIZES = [
  '1–10 (Early / Seed)',
  '11–50 (Series A / Fast Growth)',
  '51–200 (Growth Stage)',
  '201–1,000 (Mid-Market)',
  '1,000+ (Global Enterprise)',
];

export default function EmployerOnboardingForm({
  initialName = '',
  initialEmail = '',
  initialOrgName = '',
  initialWebsite = '',
  initialLocation = '',
}: {
  initialName?: string;
  initialEmail?: string;
  initialOrgName?: string;
  initialWebsite?: string;
  initialLocation?: string;
}) {
  const [state, action] = useActionState(saveEmployerOnboarding, null);

  return (
    <form action={action} className="space-y-8">
      {/* ──────────────── Section 1: Organisation Identity ──────────────── */}
      <div className="space-y-5">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <Building2 className="h-5 w-5 text-sun-dark" />
            <span>1. Organisation Identity</span>
          </h2>
          <p className="text-[13px] text-muted">
            All your opportunities, hackathons, and employer branding will be published under this organization.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="Organisation / Company Name"
            id="org_name"
            name="org_name"
            defaultValue={initialOrgName}
            required
            placeholder="e.g. HyperScale Technologies"
            iconLeft={<Building2 className="h-4 w-4" />}
          />

          <TextInput
            label="Official Company Website"
            id="org_website"
            name="org_website"
            type="url"
            defaultValue={initialWebsite}
            required
            placeholder="https://hyperscale.tech"
            iconLeft={<Globe className="h-4 w-4" />}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="industry" className="block text-[13.5px] font-bold text-ink">
              Primary Industry <span className="text-coral">*</span>
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-muted pointer-events-none">
                <Briefcase className="h-4 w-4" />
              </span>
              <select
                id="industry"
                name="industry"
                required
                className="w-full rounded-xl border border-ink/20 bg-white pl-9 pr-8 py-2 text-[14.5px] text-ink font-sans transition-all focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="company_size" className="block text-[13.5px] font-bold text-ink">
              Company Size <span className="text-coral">*</span>
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-muted pointer-events-none">
                <Users className="h-4 w-4" />
              </span>
              <select
                id="company_size"
                name="company_size"
                required
                className="w-full rounded-xl border border-ink/20 bg-white pl-9 pr-8 py-2 text-[14.5px] text-ink font-sans transition-all focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
              >
                {COMPANY_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <TextInput
          label="Headquarters / Primary Office Location"
          id="org_location"
          name="org_location"
          defaultValue={initialLocation}
          placeholder="e.g. Bengaluru, Karnataka (Remote / Hybrid)"
          iconLeft={<MapPin className="h-4 w-4" />}
        />
      </div>

      {/* ──────────────── Section 2: Recruiter / Contact Details ──────────────── */}
      <div className="space-y-5">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <User className="h-5 w-5 text-sun-dark" />
            <span>2. Hiring Lead &amp; Official Contact</span>
          </h2>
          <p className="text-[13px] text-muted">
            Primary contact for candidate inquiries and platform verification notices.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="Hiring Lead Full Name"
            id="full_name"
            name="full_name"
            defaultValue={initialName}
            required
            placeholder="e.g. Vikram Mehta"
            iconLeft={<User className="h-4 w-4" />}
          />

          <TextInput
            label="Official Work Email"
            id="email_display"
            defaultValue={initialEmail}
            disabled
            hint="Account email"
            iconLeft={<Mail className="h-4 w-4" />}
          />
        </div>

        <TextInput
          label="Your Role / Title in Company"
          id="headline"
          name="headline"
          placeholder="e.g. Head of Engineering, Talent Partner, CTO"
        />
      </div>

      {/* ──────────────── Section 3: Organisation Description ──────────────── */}
      <div className="space-y-4">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <Info className="h-5 w-5 text-sun-dark" />
            <span>3. About Your Team &amp; Tech Stack</span>
          </h2>
          <p className="text-[13px] text-muted">
            Students read this on your company page before applying to your roles.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="org_description" className="block text-[13.5px] font-bold text-ink">
            Brief Company Overview
          </label>
          <textarea
            id="org_description"
            name="org_description"
            rows={3}
            placeholder="e.g. We build high-throughput telemetry infrastructure for cloud-native Kubernetes clusters. Our core stack includes Go, TypeScript, ClickHouse, and AWS."
            className="w-full rounded-xl border border-ink/20 bg-white p-3 text-[14px] text-ink font-sans transition-all placeholder:text-muted focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
        </div>
      </div>

      {/* ──────────────── Section 4: Verification Information ──────────────── */}
      <div className="space-y-4">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-mint" />
            <span>4. Employer Verification</span>
          </h2>
          <p className="text-[13px] text-muted">
            Earn the green &ldquo;Verified Employer&rdquo; trust badge so student applications increase by 3.5x.
          </p>
        </div>

        <TextInput
          label="Company LinkedIn Profile"
          id="linkedin_url"
          name="linkedin_url"
          placeholder="https://linkedin.com/company/..."
          iconLeft={<Linkedin className="h-4 w-4" />}
        />

        <TextInput
          label="Verification Details or Work Domain Notes"
          hint="Optional note for ASCI Trust & Safety"
          id="verification_notes"
          name="verification_notes"
          placeholder="e.g. Corporate registration number, official domain match"
        />
      </div>

      {state?.error && <Notice tone="error">{state.error}</Notice>}

      <div className="pt-4 flex items-center justify-between border-t border-ink/10">
        <p className="text-[12.5px] text-muted">
          Your organization profile can be edited anytime under Settings.
        </p>

        <Button
          type="submit"
          variant="sun"
          size="lg"
          className="shadow-soft px-8"
        >
          <span>Save &amp; Complete Setup</span>
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </form>
  );
}
