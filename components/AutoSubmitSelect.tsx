'use client';

import type { ComponentProps } from 'react';

/** A <select> that submits its parent form on change (for GET filter forms in server pages). */
export default function AutoSubmitSelect(props: ComponentProps<'select'>) {
  return <select {...props} onChange={(e) => e.currentTarget.form?.requestSubmit()} />;
}
