import { ActionForm, SubmitButton } from '@/components/forms';
import { Card, Field, Input, Notice, Select, Textarea } from '@/components/ui';
import { saveListing } from '../actions';
import { KIND_META, type Opportunity } from '@/lib/types';
import { Briefcase, MapPin, DollarSign, Calendar, Tag, FileText, CheckCircle2 } from 'lucide-react';

export default function ListingForm({ opp }: { opp?: Opportunity }) {
  const isEditing = Boolean(opp);
  const live = opp?.status === 'published';

  return (
    <Card className="bg-white p-6 sm:p-8 shadow-sm">
      <ActionForm action={saveListing} className="space-y-8">
        {opp && <input type="hidden" name="id" value={opp.id} />}

        {opp?.status === 'rejected' && opp.review_note && (
          <Notice tone="error">
            Reviewer Feedback from ASCI Moderation Team: {opp.review_note}
          </Notice>
        )}

        {live && (
          <Notice tone="info">
            This listing is currently live. Saving modifications will place it back in the moderation queue for a fast check.
          </Notice>
        )}

        {/* Section 1: Basic Role Details */}
        <div className="space-y-4">
          <div className="border-b border-ink/10 pb-2">
            <h2 className="text-[17px] font-extrabold text-ink flex items-center gap-2">
              <Briefcase className="h-4.5 w-4.5 text-blue" /> Step 1: Role Type &amp; Title
            </h2>
            <p className="text-[12.5px] text-muted">
              Choose the opportunity category and give it a concise, professional title.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-[220px_1fr]">
            <Field label="Opportunity Type" htmlFor="kind" required>
              <Select id="kind" name="kind" defaultValue={opp?.kind ?? 'internship'} required>
                {Object.entries(KIND_META).map(([k, m]) => (
                  <option key={k} value={k}>{m.label}</option>
                ))}
              </Select>
            </Field>

            <Field label="Listing Title" htmlFor="title" required hint="e.g. Backend Engineering Intern (Go / Postgres)">
              <Input
                id="title"
                name="title"
                defaultValue={opp?.title}
                required
                minLength={3}
                maxLength={160}
                placeholder="e.g. Frontend Development Intern"
              />
            </Field>
          </div>

          <Field label="Category / Department" htmlFor="category" hint="e.g. Web Development, AI / ML, Product Design">
            <Input
              id="category"
              name="category"
              defaultValue={opp?.category ?? ''}
              placeholder="e.g. Software Engineering"
            />
          </Field>
        </div>

        {/* Section 2: Logistics, Compensation & Deadlines */}
        <div className="space-y-4">
          <div className="border-b border-ink/10 pb-2">
            <h2 className="text-[17px] font-extrabold text-ink flex items-center gap-2">
              <DollarSign className="h-4.5 w-4.5 text-mint-dark" /> Step 2: Logistics &amp; Compensation
            </h2>
            <p className="text-[12.5px] text-muted">
              Transparent terms build candidate trust and attract top college applicants.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Work Format" htmlFor="mode" hint="e.g. Online, In Office, Hybrid, Full Time">
              <Input
                id="mode"
                name="mode"
                defaultValue={opp?.mode ?? ''}
                placeholder="e.g. Online / Remote"
              />
            </Field>

            <Field label="Location" htmlFor="location" hint="e.g. Work from Home, Bengaluru, Pune">
              <Input
                id="location"
                name="location"
                defaultValue={opp?.location ?? ''}
                placeholder="e.g. Bengaluru / Remote"
              />
            </Field>

            <Field label="Duration / Commitment" htmlFor="commitment" hint="e.g. 3 Months, 6 Months, Full-time">
              <Input
                id="commitment"
                name="commitment"
                defaultValue={opp?.commitment ?? ''}
                placeholder="e.g. 6 Months"
              />
            </Field>

            <Field label="Stipend / Salary / Prize" htmlFor="compensation" hint="e.g. ₹35,000 / month, ₹12 - 16 LPA">
              <Input
                id="compensation"
                name="compensation"
                defaultValue={opp?.compensation ?? ''}
                placeholder="e.g. ₹30,000 / month"
              />
            </Field>

            <Field label="Application Deadline" htmlFor="deadline">
              <Input
                id="deadline"
                name="deadline"
                type="date"
                defaultValue={opp?.deadline?.slice(0, 10) ?? ''}
              />
            </Field>

            <Field label="Tags &amp; Keywords" htmlFor="tags" hint="Comma-separated keywords, e.g. React, Node.js, Fresher">
              <Input
                id="tags"
                name="tags"
                defaultValue={opp?.tags.join(', ') ?? ''}
                placeholder="React, Next.js, TypeScript"
              />
            </Field>
          </div>
        </div>

        {/* Section 3: Role Description & Eligibility */}
        <div className="space-y-4">
          <div className="border-b border-ink/10 pb-2">
            <h2 className="text-[17px] font-extrabold text-ink flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-lilac" /> Step 3: Description &amp; Candidate Eligibility
            </h2>
            <p className="text-[12.5px] text-muted">
              Describe the problems the candidate will solve, project scope, and prerequisites.
            </p>
          </div>

          <Field
            label="Role Overview & Responsibilities"
            htmlFor="description"
            hint="Plain text with line breaks preserved (up to 8,000 characters)"
          >
            <Textarea
              id="description"
              name="description"
              rows={8}
              defaultValue={opp?.description ?? ''}
              maxLength={8000}
              placeholder="Outline what the candidate will build, technologies they will use, and daily responsibilities..."
            />
          </Field>

          <Field
            label="Eligibility Criteria"
            htmlFor="eligibility"
            hint="Who can apply? Degrees, graduation years (e.g. 2026/2027), skill prerequisites..."
          >
            <Textarea
              id="eligibility"
              name="eligibility"
              rows={3}
              defaultValue={opp?.eligibility ?? ''}
              maxLength={2000}
              placeholder="e.g. Open to B.Tech/B.E. students graduating in 2026 or 2027 with strong portfolio projects..."
            />
          </Field>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center gap-3.5 border-t border-ink/10 pt-6">
          <SubmitButton name="intent" value="submit" variant="primary" className="shadow-soft-sm px-6 py-2.5">
            <CheckCircle2 className="h-4 w-4 mr-1 inline" />
            {isEditing ? 'Save & Submit For Review' : 'Submit Listing For Review'}
          </SubmitButton>

          <SubmitButton name="intent" value="draft" variant="default" className="bg-white hover:bg-paper-2">
            Save as Draft
          </SubmitButton>
        </div>
      </ActionForm>
    </Card>
  );
}
