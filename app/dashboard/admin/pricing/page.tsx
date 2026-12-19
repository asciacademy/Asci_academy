import { ActionForm, SubmitButton } from '@/components/forms';
import { Card, Field, Input, Notice, PageHeader } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { savePriceBands } from '@/lib/course-actions';
import { LEVELS, type PriceBand } from '@/lib/types';

export const metadata = { title: 'Course pricing' };

export default async function PricingBandsPage() {
  const { supabase } = await requireProfile(['admin']);
  const { data } = await supabase.from('price_bands').select('level, min_paise, max_paise');
  const bands = new Map(((data ?? []) as PriceBand[]).map((b) => [b.level, b]));
  const rs = (p?: number) => (p == null ? '' : String(p / 100));

  return (
    <>
      <PageHeader
        title="Course Pass pricing"
        subtitle="Set the price range for each course level. Instructors pick a price inside the range. A level with no range can't be priced yet."
      />
      <Notice tone="info" className="mb-6">
        Payments aren&apos;t switched on yet. These ranges only control which prices instructors can enter.
      </Notice>
      <Card className="max-w-[640px] bg-white p-6">
        <ActionForm action={savePriceBands} className="space-y-6">
          {LEVELS.map((l) => (
            <fieldset key={l.value} className="grid gap-3 sm:grid-cols-[140px_1fr_1fr] sm:items-end">
              <legend className="sr-only">{l.label}</legend>
              <p className="text-[15px] font-extrabold text-ink sm:pb-3">{l.label}</p>
              <Field label="Minimum (₹)" htmlFor={`${l.value}_min`}>
                <Input id={`${l.value}_min`} name={`${l.value}_min`} inputMode="numeric" defaultValue={rs(bands.get(l.value)?.min_paise)} placeholder="e.g. 199" />
              </Field>
              <Field label="Maximum (₹)" htmlFor={`${l.value}_max`}>
                <Input id={`${l.value}_max`} name={`${l.value}_max`} inputMode="numeric" defaultValue={rs(bands.get(l.value)?.max_paise)} placeholder="e.g. 499" />
              </Field>
            </fieldset>
          ))}
          <SubmitButton>Save ranges</SubmitButton>
        </ActionForm>
      </Card>
    </>
  );
}
