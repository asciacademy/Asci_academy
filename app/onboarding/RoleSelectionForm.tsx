'use client';

import React, { useState } from 'react';
import { useActionState } from 'react';
import { saveRoleSelection } from './actions';
import { Button } from '@/components/design-system/actions/Button';
import { Notice } from '@/components/ui';
import { GraduationCap, Building2, Check, ArrowRight } from 'lucide-react';

export default function RoleSelectionForm({
  defaultRole = 'student',
}: {
  defaultRole?: 'student' | 'employer';
}) {
  const [role, setRole] = useState<'student' | 'employer'>(defaultRole);
  const [state, action] = useActionState(saveRoleSelection, null);

  const choices = [
    {
      value: 'student' as const,
      title: "I'm a Student / Job Seeker",
      subtitle: 'Browse internships & jobs, win hackathons, and practice mock tests.',
      icon: GraduationCap,
      accentBg: 'bg-blue/10 border-blue',
      iconBg: 'bg-blue text-white',
      badge: 'Most Popular',
      benefits: [
        'Verified paid internships & jobs',
        '24/7 AI Career Coach Axel',
        'Verifiable project skill badges',
        'Direct recruiter inbox access',
      ],
    },
    {
      value: 'employer' as const,
      title: "I'm Hiring / An Organizer",
      subtitle: 'Post listings, review candidate proof-of-work, and scout university builders.',
      icon: Building2,
      accentBg: 'bg-sun/20 border-sun-dark',
      iconBg: 'bg-sun text-ink',
      badge: 'Zero Commission',
      benefits: [
        'Pre-vetted university talent pool',
        'Host branded challenges & hackathons',
        'Applicant pipeline CRM',
        'Zero recruiter commission fees',
      ],
    },
  ];

  return (
    <form action={action} className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        {choices.map((choice) => {
          const isSelected = role === choice.value;
          const Icon = choice.icon;
          return (
            <label
              key={choice.value}
              className={`relative flex flex-col justify-between rounded-2xl p-6 border-2 transition-all cursor-pointer select-none ${
                isSelected
                  ? `${choice.accentBg} shadow-soft-lg scale-[1.01]`
                  : 'bg-white border-ink/20 hover:border-ink/50 hover:bg-cream/40'
              }`}
            >
              <input
                type="radio"
                name="role"
                value={choice.value}
                checked={isSelected}
                onChange={() => setRole(choice.value)}
                className="sr-only"
              />

              <div>
                <div className="flex items-center justify-between">
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-xl border border-ink/20 shadow-soft-sm ${choice.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  {isSelected ? (
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-blue text-white shadow-xs">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full border border-ink/15 bg-white text-muted">
                      {choice.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-[19px] font-extrabold text-ink leading-snug">
                  {choice.title}
                </h3>
                <p className="mt-1 text-[13.5px] text-ink-soft leading-relaxed">
                  {choice.subtitle}
                </p>

                <ul className="mt-5 space-y-2 border-t border-ink/10 pt-4">
                  {choice.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-[12.5px] font-semibold text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </label>
          );
        })}
      </div>

      {state?.error && <Notice tone="error">{state.error}</Notice>}

      <div className="pt-2 flex justify-end">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto px-8 shadow-soft"
        >
          <span>Continue to {role === 'employer' ? 'Company Details' : 'Student Profile'}</span>
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </form>
  );
}
