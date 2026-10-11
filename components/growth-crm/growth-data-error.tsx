"use client";

export function GrowthDataError({ retry }: { retry: () => void }) {
  return (
    <section role="alert" className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-6">
      <h1 className="text-xl font-semibold">Growth data is unavailable</h1>
      <p className="text-sm text-muted-foreground">We could not load the CRM records or reporting configuration. No sample records or estimated activity have been substituted.</p>
      <p className="text-sm text-muted-foreground">Try again. If this continues, ask an administrator to check database access, migrations and the reporting settings for recorded marketing spend and early-bird capacity.</p>
      <button onClick={retry} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Try again</button>
    </section>
  );
}
