'use client';

import React, { useState } from 'react';
import { useActionState } from 'react';
import { saveStudentOnboarding } from './actions';
import { Button } from '@/components/design-system/actions/Button';
import { TextInput } from '@/components/design-system/forms/FormControls';
import { Notice } from '@/components/ui';
import {
  User,
  Mail,
  GraduationCap,
  Calendar,
  Sparkles,
  Code2,
  Briefcase,
  Target,
  Globe,
  Github,
  Linkedin,
  ArrowRight,
  Plus,
  X,
  Check,
} from 'lucide-react';

const POPULAR_SKILLS = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'Go',
  'Docker',
  'PostgreSQL',
  'Tailwind CSS',
  'AWS',
  'Git',
  'C++',
  'Java',
  'Machine Learning',
  'GraphQL',
];

const INTEREST_AREAS = [
  'Full-Stack Web',
  'Backend & Cloud',
  'AI & Machine Learning',
  'Systems Engineering',
  'DevOps & Kubernetes',
  'Mobile Development',
  'Cybersecurity',
  'Open Source',
];

const OPPORTUNITY_TYPES = [
  'Paid Summer Internships',
  'Full-Time Engineering Jobs',
  'Virtual Hackathons',
  'College Competitions',
  'Research Fellowships',
  'Remote Part-Time Projects',
];

export default function StudentOnboardingForm({
  initialName = '',
  initialEmail = '',
  initialCollege = '',
  initialGradYear = 2026,
  initialSkills = [],
}: {
  initialName?: string;
  initialEmail?: string;
  initialCollege?: string;
  initialGradYear?: number;
  initialSkills?: string[];
}) {
  const [state, action] = useActionState(saveStudentOnboarding, null);

  // Skills state
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    initialSkills.length > 0 ? initialSkills : ['React', 'TypeScript', 'Node.js']
  );
  const [customSkillInput, setCustomSkillInput] = useState('');

  // Interests state
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Full-Stack Web',
    'Backend & Cloud',
  ]);

  // Preferred opportunity types state
  const [selectedOpportunities, setSelectedOpportunities] = useState<string[]>([
    'Paid Summer Internships',
    'Virtual Hackathons',
  ]);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const addCustomSkill = () => {
    const trimmed = customSkillInput.trim();
    if (trimmed && !selectedSkills.includes(trimmed)) {
      setSelectedSkills([...selectedSkills, trimmed]);
      setCustomSkillInput('');
    }
  };

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const toggleOpportunity = (opp: string) => {
    if (selectedOpportunities.includes(opp)) {
      setSelectedOpportunities(selectedOpportunities.filter((o) => o !== opp));
    } else {
      setSelectedOpportunities([...selectedOpportunities, opp]);
    }
  };

  return (
    <form action={action} className="space-y-8">
      {/* Hidden inputs to pass array data */}
      <input type="hidden" name="skills" value={selectedSkills.join(',')} />
      <input type="hidden" name="interests" value={selectedInterests.join(',')} />
      <input
        type="hidden"
        name="preferred_opportunities"
        value={selectedOpportunities.join(',')}
      />

      {/* ──────────────── Section 1: Basic Identity & Education ──────────────── */}
      <div className="space-y-5">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <User className="h-5 w-5 text-blue" />
            <span>1. Identity &amp; Education</span>
          </h2>
          <p className="text-[13px] text-muted">
            Used to match you with university recruiting cycles and verified roles.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="Full Name"
            id="full_name"
            name="full_name"
            defaultValue={initialName}
            required
            placeholder="e.g. Aditi Sharma"
            iconLeft={<User className="h-4 w-4" />}
          />

          <TextInput
            label="Email Address"
            id="email_display"
            defaultValue={initialEmail}
            disabled
            hint="Account email"
            iconLeft={<Mail className="h-4 w-4" />}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="College / Institution"
            id="college"
            name="college"
            defaultValue={initialCollege}
            required
            placeholder="e.g. BITS Pilani, IIT Madras, etc."
            iconLeft={<GraduationCap className="h-4 w-4" />}
          />

          <TextInput
            label="Degree & Major"
            id="degree"
            name="degree"
            required
            placeholder="e.g. B.Tech in Computer Science"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="graduation_year" className="block text-[13.5px] font-bold text-ink">
              Graduation Year <span className="text-coral">*</span>
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-muted pointer-events-none">
                <Calendar className="h-4 w-4" />
              </span>
              <select
                id="graduation_year"
                name="graduation_year"
                defaultValue={initialGradYear}
                required
                className="w-full rounded-xl border border-ink/20 bg-white pl-9 pr-8 py-2 text-[14.5px] text-ink font-sans transition-all focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
              >
                {[2024, 2025, 2026, 2027, 2028, 2029].map((year) => (
                  <option key={year} value={year}>
                    Class of {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <TextInput
            label="Current City / Location"
            id="location"
            name="location"
            placeholder="e.g. Bengaluru, India or Remote"
          />
        </div>
      </div>

      {/* ──────────────── Section 2: Skills & Tech Stack ──────────────── */}
      <div className="space-y-4">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <Code2 className="h-5 w-5 text-blue" />
            <span>2. Technical Skills &amp; Stack</span>
          </h2>
          <p className="text-[13px] text-muted">
            Select the languages, frameworks, and developer tools you build with.
          </p>
        </div>

        {/* Selected skills pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {POPULAR_SKILLS.map((skill) => {
            const isSelected = selectedSkills.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold transition-all border ${
                  isSelected
                    ? 'border-blue bg-blue text-white shadow-soft-sm'
                    : 'border-ink/20 bg-white text-ink hover:bg-cream hover:border-ink/40'
                }`}
              >
                {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                <span>{skill}</span>
              </button>
            );
          })}
        </div>

        {/* Add custom skill tag */}
        <div className="flex gap-2 max-w-sm pt-2">
          <input
            type="text"
            value={customSkillInput}
            onChange={(e) => setCustomSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addCustomSkill();
              }
            }}
            placeholder="Add other skill (e.g. Rust, Redis)..."
            className="flex-1 rounded-xl border border-ink/20 bg-white px-3 py-1.5 text-[13.5px] text-ink focus:outline-none focus:border-blue"
          />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={addCustomSkill}
            iconLeft={<Plus className="h-3.5 w-3.5" />}
          >
            Add
          </Button>
        </div>
      </div>

      {/* ──────────────── Section 3: Interests & Opportunities ──────────────── */}
      <div className="space-y-4">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-blue" />
            <span>3. Domains &amp; Preferred Opportunities</span>
          </h2>
          <p className="text-[13px] text-muted">
            Helps Axel AI filter high-relevance recommendations for you.
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-[13px] font-bold text-ink">
            Focus Areas &amp; Interests
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_AREAS.map((interest) => {
              const isSelected = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-[12.5px] font-bold transition-all border ${
                    isSelected
                      ? 'border-sun-dark bg-sun text-ink shadow-soft-sm'
                      : 'border-ink/20 bg-white text-muted hover:text-ink'
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  <span>{interest}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <label className="block text-[13px] font-bold text-ink">
            What are you looking for right now?
          </label>
          <div className="grid gap-2 sm:grid-cols-2">
            {OPPORTUNITY_TYPES.map((opp) => {
              const isSelected = selectedOpportunities.includes(opp);
              return (
                <button
                  key={opp}
                  type="button"
                  onClick={() => toggleOpportunity(opp)}
                  className={`flex items-center justify-between rounded-xl p-3 text-left border transition-all ${
                    isSelected
                      ? 'border-blue bg-blue/10 text-ink shadow-soft-sm font-bold'
                      : 'border-ink/15 bg-white text-muted hover:border-ink/30'
                  }`}
                >
                  <span className="text-[13px]">{opp}</span>
                  {isSelected ? (
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-blue text-white">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  ) : (
                    <span className="h-4 w-4 rounded-full border border-ink/20" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ──────────────── Section 4: Headline & Career Goals ──────────────── */}
      <div className="space-y-4">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <Target className="h-5 w-5 text-blue" />
            <span>4. Headline &amp; Career Aspirations</span>
          </h2>
          <p className="text-[13px] text-muted">
            Displayed on your profile header and sent with your applications.
          </p>
        </div>

        <TextInput
          label="Professional Headline"
          hint="One line summary"
          id="headline"
          name="headline"
          placeholder="e.g. Aspiring Backend Engineer | Distributed Systems & Go"
        />

        <div className="space-y-1.5">
          <label htmlFor="career_goals" className="block text-[13.5px] font-bold text-ink">
            Career Goals &amp; Bio
          </label>
          <textarea
            id="career_goals"
            name="career_goals"
            rows={3}
            placeholder="e.g. Looking for a summer 2026 software engineering internship where I can work on high-scale distributed backend systems and learn from senior engineers."
            className="w-full rounded-xl border border-ink/20 bg-white p-3 text-[14px] text-ink font-sans transition-all placeholder:text-muted focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
        </div>
      </div>

      {/* ──────────────── Section 5: Profiles & Project Links ──────────────── */}
      <div className="space-y-4">
        <div className="border-b border-ink/10 pb-2">
          <h2 className="text-[18px] font-extrabold text-ink flex items-center gap-2">
            <Globe className="h-5 w-5 text-blue" />
            <span>5. Proof of Work Links (Optional)</span>
          </h2>
          <p className="text-[13px] text-muted">
            Add links where recruiters can inspect your real projects and code.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <TextInput
            label="GitHub URL"
            id="github_url"
            name="github_url"
            placeholder="https://github.com/..."
            iconLeft={<Github className="h-4 w-4" />}
          />

          <TextInput
            label="LinkedIn URL"
            id="linkedin_url"
            name="linkedin_url"
            placeholder="https://linkedin.com/in/..."
            iconLeft={<Linkedin className="h-4 w-4" />}
          />

          <TextInput
            label="Portfolio Website"
            id="portfolio_url"
            name="portfolio_url"
            placeholder="https://yourname.dev"
            iconLeft={<Globe className="h-4 w-4" />}
          />
        </div>
      </div>

      {state?.error && <Notice tone="error">{state.error}</Notice>}

      <div className="pt-4 flex items-center justify-between border-t border-ink/10">
        <p className="text-[12.5px] text-muted">
          You can edit all profile details anytime in your Dashboard settings.
        </p>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="shadow-soft px-8"
        >
          <span>Save &amp; Complete Profile</span>
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </form>
  );
}
