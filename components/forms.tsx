'use client';

import { useActionState, type ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { Button, Notice } from './ui';

type State = { error?: string; message?: string } | null;

/** A form bound to a server action that returns { error } or { message }. */
export function ActionForm({
  action, children, className = 'space-y-4',
}: {
  action: (state: State, form: FormData) => Promise<State>;
  children: ReactNode;
  className?: string;
}) {
  const [state, formAction] = useActionState(action, null);
  return (
    <form action={formAction} className={className}>
      {children}
      {state?.error && <Notice tone="error">{state.error}</Notice>}
      {state?.message && <Notice tone="success">{state.message}</Notice>}
    </form>
  );
}

export function SubmitButton({
  children, variant = 'primary', size, name, value, className,
}: {
  children: ReactNode; variant?: 'primary' | 'default' | 'sun' | 'danger'; size?: 'sm'; name?: string; value?: string; className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant={variant} size={size} name={name} value={value} disabled={pending} className={className}>
      {pending ? 'Saving…' : children}
    </Button>
  );
}

/** A plain submit button for small one-click server actions (save, withdraw, publish…). */
export function ConfirmButton({
  children, confirm, variant = 'default', size = 'sm', name, value, className,
}: {
  children: ReactNode; confirm?: string; variant?: 'primary' | 'default' | 'sun' | 'danger'; size?: 'sm'; name?: string; value?: string; className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit" variant={variant} size={size} name={name} value={value} disabled={pending} className={className}
      onClick={(e) => { if (confirm && !window.confirm(confirm)) e.preventDefault(); }}
    >
      {children}
    </Button>
  );
}
