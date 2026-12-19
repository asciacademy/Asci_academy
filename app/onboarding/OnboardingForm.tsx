'use client';

import { useState } from 'react';
import { ActionForm, SubmitButton } from '@/components/forms';
import { Field, Input, Textarea } from '@/components/ui';
import { CodeBrackets, Handshake } from '@/components/doodles';
import { completeOnboarding } from '@/app/dashboard/actions';
import { GraduationCap, Building2, Check, ArrowRight, Sparkles } from 'lucide-react';

export default function OnboardingForm({
  defaultRole,
  defaultName,
  hasOrg,
}: {
  defaultRole: 'student' | 'employer';
  defaultName: string;
  hasOrg: boolean;
}) {
  const [role, setRole] = useState(defaultRole);

  const choices = [
    {
      value: 'student',
      title: "I'm a Student / Job Seeker",
      subtitle: 'Browse internships & jobs, win hackathons, and practice mock tests.',
      icon: GraduationCap,
      benefits: ['Verified paid opportunities', '1-click applications', 'Interview practice tests'],
      accent: 'border-blue bg-blue-soft/40',
    },
    {
      value: 'employer',
      title: "I'm Hiring / An Organizer",
      subtitle: 'Post listings, review verified candidate profiles, and manage applicant pipelines.',
      icon: Building2,
      benefits: ['Post jobs & hackathons in 2 mins', 'Full candidate pipeline CRM', 'Zero placement commissions'],
      accent: 'border-sun-dark bg-sun-soft/50',
    },
  ] as const;

  return (
    <ActionForm action={completeOnboarding} className="space-y-8">
      <Field label="What should we call you?" htmlFor="full_name" required>
        <Input
          id="full_name"
          name="full_name"
          defaultValue={defaultName}
          autoComplete="name"
          required
          placeholder="e.g. Aditi Sharma"
          className="text-[16px] py-2.5"
        />
      </Field>

      <fieldset className="space-y-2">
        <legend className="text-[15px] font-extrabold text-ink">
          Choose your primary platform role <span className="text-coral">*</span>
        </legend>
        <p className="text-[12.5px] text-muted">
          Your role configures your personalized workspace.
        </p>

        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {choices.map(({ value, title, subtitle, icon: Icon, benefits, accent }) => {
            const isSelected = role === value;
            return (
              <label
                key={value}
                className={`doodle-card p-5 cursor-pointer flex flex-col justify-between transition-all ${
                  isSelected
                    ? `${accent} shadow-soft border border-line`
                    : 'bg-white hover:border-ink/40'
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={value}
                  checked={isSelected}
                  onChange={() => setRole(value)}
                  className="sr-only"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-white border border-ink/15 text-blue">
                      <Icon className="h-5 w-5" />
                    </div>
                    {isSelected && (
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-blue text-white text-[12px] font-bold">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-[17px] font-extrabold text-ink leading-snug">{title}</p>
                  <p className="mt-1 text-[13px] text-ink-soft leading-relaxed">{subtitle}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-ink/10 pt-3">
                    {benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-[12px] font-semibold text-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Conditional Organization setup for Employers */}
      {role === 'employer' && !hasOrg && (
        <div className="doodle-card p-6 bg-white space-y-4 border border-line shadow-soft-sm">
          <div>
            <h3 className="text-[18px] font-extrabold text-ink">Set up your Organization</h3>
            <p className="text-[12.5px] text-muted">
              Listings are published under your organization&apos;s name and verified badge.
            </p>
          </div>

          <Field label="Organization / Company Name" htmlFor="org_name" required>
            <Input id="org_name" name="org_name" required placeholder="e.g. Acme Technologies" />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Website URL" htmlFor="org_website">
              <Input id="org_website" name="org_website" type="url" placeholder="https://acme.com" />
            </Field>
            <Field label="Headquarters / Location" htmlFor="org_location">
              <Input id="org_location" name="org_location" placeholder="e.g. Bengaluru / Remote" />
            </Field>
          </div>

          <Field label="Brief Description" htmlFor="org_description" hint="A sentence or two about your product or team.">
            <Textarea id="org_description" name="org_description" rows={3} placeholder="We build scalable cloud infrastructure tools..." />
          </Field>
        </div>
      )}

      <div className="pt-2">
        <SubmitButton variant="primary" className="w-full py-3 text-[15px] shadow-soft-sm">
          Continue to Workspace <ArrowRight className="h-4 w-4 ml-1 inline" />
        </SubmitButton>
      </div>
    </ActionForm>
  );
}
