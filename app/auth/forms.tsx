'use client';

import Link from 'next/link';
import React, { useActionState, useState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/design-system/actions/Button';
import { TextInput } from '@/components/design-system/forms/FormControls';
import { Notice } from '@/components/ui';
import {
  sendEmailCode,
  sendPasswordReset,
  signInWithPassword,
  signInWithProvider,
  signUp,
  updatePassword,
  verifyEmailCode,
  resendVerificationEmail,
  type AuthState,
} from './actions';
import {
  Lock,
  Mail,
  User,
  Building2,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

/* ────────────────────────── Submit Button with Loading State ────────────────────────── */
export function Submit({
  children,
  variant = 'primary',
  className = '',
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'sun';
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant={variant}
      size="md"
      className={`w-full py-2.5 text-[15px] font-bold ${className}`}
      disabled={pending}
      loading={pending}
    >
      {pending ? 'Processing...' : children}
    </Button>
  );
}

/* ────────────────────────── Feedback Banner ────────────────────────── */
export function Feedback({ state }: { state: AuthState }) {
  if (state?.error) return <Notice tone="error">{state.error}</Notice>;
  if (state?.message) return <Notice tone="success">{state.message}</Notice>;
  return null;
}

/* ────────────────────────── Social Auth Buttons ────────────────────────── */
export function SocialButtons({ next }: { next: string }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {(['google', 'github'] as const).map((provider) => (
        <form key={provider} action={signInWithProvider}>
          <input type="hidden" name="provider" value={provider} />
          <input type="hidden" name="next" value={next} />
          <button
            type="submit"
            className="w-full rounded-xl bg-white hover:bg-[#F2F8FE] text-[13.5px] font-bold py-2.5 px-3 border border-[#D1D9E6] hover:border-[#0D6EFD]/40 shadow-soft-xs flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
          >
            {provider === 'google' ? <GoogleMark /> : <GithubMark />}
            <span className="text-ink">{provider === 'google' ? 'Google' : 'GitHub'}</span>
          </button>
        </form>
      ))}
    </div>
  );
}

/* ────────────────────────── Divider ────────────────────────── */
export function Divider({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-5 flex items-center gap-3 text-[13px] font-semibold text-muted">
      <span className="h-0 flex-1 border-t border-ink/15" />
      <span>{children}</span>
      <span className="h-0 flex-1 border-t border-ink/15" />
    </div>
  );
}

/* ────────────────────────── Password Strength Meter ────────────────────────── */
function PasswordStrengthMeter({ password }: { password: string }) {
  if (!password) return null;

  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) strength++;

  const labels = ['Weak', 'Good', 'Strong'];
  const colors = ['bg-coral', 'bg-sun-dark', 'bg-mint'];

  return (
    <div className="space-y-1.5 pt-1">
      <div className="flex items-center justify-between text-[11px] font-bold">
        <span className="text-muted">Password strength:</span>
        <span
          className={
            strength === 1
              ? 'text-coral'
              : strength === 2
              ? 'text-sun-dark font-extrabold'
              : 'text-mint'
          }
        >
          {labels[strength - 1] || 'Too short'}
        </span>
      </div>
      <div className="flex h-1.5 w-full gap-1.5 rounded-full bg-cream overflow-hidden">
        <div
          className={`h-full flex-1 transition-all ${
            strength >= 1 ? colors[0] : 'bg-transparent'
          }`}
        />
        <div
          className={`h-full flex-1 transition-all ${
            strength >= 2 ? colors[1] : 'bg-transparent'
          }`}
        />
        <div
          className={`h-full flex-1 transition-all ${
            strength >= 3 ? colors[2] : 'bg-transparent'
          }`}
        />
      </div>
    </div>
  );
}

/* ────────────────────────── Password Field (show/hide + optional strength) ────────────────────────── */
function PasswordField({
  label,
  id = 'password',
  name = 'password',
  autoComplete,
  placeholder = 'At least 8 characters',
  minLength,
  value,
  onChange,
  labelAction,
  meter = false,
}: {
  label: string;
  id?: string;
  name?: string;
  autoComplete: 'current-password' | 'new-password';
  placeholder?: string;
  minLength?: number;
  value?: string;
  onChange?: (v: string) => void;
  labelAction?: React.ReactNode;
  meter?: boolean;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="block text-[13.5px] font-bold text-ink">
          {label} <span className="text-coral" aria-hidden>*</span>
        </label>
        {labelAction}
      </div>
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-3 flex items-center text-muted">
          <Lock className="h-4 w-4" />
        </span>
        <input
          id={id}
          name={name}
          type={show ? 'text' : 'password'}
          autoComplete={autoComplete}
          minLength={minLength}
          required
          {...(onChange ? { value, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value) } : {})}
          placeholder={placeholder}
          className="w-full rounded-xl border border-ink/20 bg-white py-2.5 pl-9 pr-11 font-sans text-[14.5px] text-ink transition-all placeholder:text-subtle focus:border-blue focus:outline-none focus:ring-3 focus:ring-blue/15"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute right-1.5 grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-paper-2 hover:text-ink"
          aria-label={show ? 'Hide password' : 'Show password'}
          aria-pressed={show}
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {meter && <PasswordStrengthMeter password={value ?? ''} />}
    </div>
  );
}

/* ────────────────────────── 1. Login Forms (Password + Code) ────────────────────────── */
export function LoginForms({ next }: { next: string }) {
  const [tab, setTab] = useState<'password' | 'code'>('password');
  return (
    <div>
      <div
        role="tablist"
        aria-label="Sign-in method"
        className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-cream/70 p-1 border border-ink/10"
      >
        {(['password', 'code'] as const).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-lg py-2 text-[13.5px] font-bold transition-all ${
              tab === t
                ? 'border border-ink/20 bg-white text-ink shadow-soft-sm'
                : 'text-muted hover:text-ink'
            }`}
          >
            {t === 'password' ? 'Password' : 'Email me a code'}
          </button>
        ))}
      </div>
      {tab === 'password' ? <PasswordLogin next={next} /> : <CodeLogin next={next} />}
    </div>
  );
}

function PasswordLogin({ next }: { next: string }) {
  const [state, action] = useActionState(signInWithPassword, null);

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next} />

      <TextInput
        label="Email Address"
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state?.email}
        required
        placeholder="you@example.com"
        iconLeft={<Mail className="h-4 w-4" />}
      />

      <PasswordField
        label="Password"
        autoComplete="current-password"
        placeholder="Your password"
        labelAction={
          <Link href="/auth/forgot" className="text-[12.5px] font-bold text-blue hover:underline">
            Forgot password?
          </Link>
        }
      />

      <Feedback state={state} />

      <Submit variant="primary">
        Sign In to ASCI <ArrowRight className="h-4 w-4 ml-1 inline" />
      </Submit>
    </form>
  );
}

function CodeLogin({ next }: { next: string }) {
  const [sent, sendAction] = useActionState(sendEmailCode, null);
  const [verified, verifyAction] = useActionState(verifyEmailCode, null);
  const email = verified?.sentTo ?? sent?.sentTo;

  if (!email) {
    return (
      <form action={sendAction} className="space-y-4">
        <input type="hidden" name="next" value={next} />
        <TextInput
          label="Email Address"
          hint="We will email you a 6-digit sign-in code."
          id="otp-email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={sent?.email}
          required
          placeholder="you@example.com"
          iconLeft={<Mail className="h-4 w-4" />}
        />
        <Feedback state={sent} />
        <Submit variant="primary">Send Sign-in Code</Submit>
      </form>
    );
  }

  return (
    <form action={verifyAction} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="email" value={email} />
      <Feedback state={verified ?? sent} />
      <div className="space-y-1.5">
        <label htmlFor="token" className="block text-[13.5px] font-bold text-ink">
          Enter 6-digit Security Code <span className="text-coral">*</span>
        </label>
        <p className="text-[12px] text-muted">Check your inbox ({email}) for the code.</p>
        <input
          id="token"
          name="token"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6,8}"
          required
          placeholder="123456"
          className="w-full text-center text-[24px] font-extrabold tracking-[0.35em] text-ink font-mono rounded-xl border border-ink/20 bg-white py-2.5 focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
        />
      </div>
      <Submit variant="primary">Verify &amp; Enter Workspace</Submit>
    </form>
  );
}

/* ────────────────────────── 2. Student Signup Form ────────────────────────── */
export function StudentSignupForm({ next = '/onboarding/student' }: { next?: string }) {
  const [state, action] = useActionState(signUp, null);
  const [password, setPassword] = useState('');

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="as" value="student" />
      <input type="hidden" name="next" value={next} />

      <TextInput
        label="Full Name"
        id="full_name"
        name="full_name"
        autoComplete="name"
        required
        placeholder="e.g. Aditi Sharma"
        iconLeft={<User className="h-4 w-4" />}
      />

      <TextInput
        label="Student / College Email"
        hint="University or personal email"
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state?.email}
        required
        placeholder="aditi@college.edu"
        iconLeft={<Mail className="h-4 w-4" />}
      />

      <PasswordField
        label="Create password"
        autoComplete="new-password"
        minLength={8}
        value={password}
        onChange={setPassword}
        meter
      />

      <div className="flex items-start gap-2.5 pt-1">
        <input
          type="checkbox"
          id="terms"
          name="terms"
          required
          className="mt-1 h-4 w-4 rounded border-ink/30 text-blue focus:ring-blue"
        />
        <label htmlFor="terms" className="text-[12px] text-muted leading-snug">
          I agree to the ASCI Academy{' '}
          <Link href="/terms" className="font-semibold text-ink underline">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="font-semibold text-ink underline">
            Privacy Policy
          </Link>
          .
        </label>
      </div>

      <Feedback state={state} />

      <Submit variant="primary">
        Create Student Account <ArrowRight className="h-4 w-4 ml-1 inline" />
      </Submit>
    </form>
  );
}

/* ────────────────────────── 3. Employer Signup Form ────────────────────────── */
export function EmployerSignupForm({ next = '/onboarding/employer' }: { next?: string }) {
  const [state, action] = useActionState(signUp, null);
  const [password, setPassword] = useState('');

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="as" value="employer" />
      <input type="hidden" name="next" value={next} />

      <TextInput
        label="Recruiter / Founder Full Name"
        id="full_name"
        name="full_name"
        autoComplete="name"
        required
        placeholder="e.g. Vikram Mehta"
        iconLeft={<User className="h-4 w-4" />}
      />

      <TextInput
        label="Company / Organisation Name"
        id="org_name"
        name="org_name"
        required
        placeholder="e.g. Acme Cloud Corp"
        iconLeft={<Building2 className="h-4 w-4" />}
      />

      <TextInput
        label="Official Work Email"
        hint="Use your company domain"
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state?.email}
        required
        placeholder="vikram@acme.com"
        iconLeft={<Mail className="h-4 w-4" />}
      />

      <PasswordField
        label="Create password"
        autoComplete="new-password"
        minLength={8}
        value={password}
        onChange={setPassword}
        meter
      />

      <div className="flex items-start gap-2.5 pt-1">
        <input
          type="checkbox"
          id="employer-auth"
          name="employer_auth"
          required
          className="mt-1 h-4 w-4 rounded border-ink/30 text-blue focus:ring-blue"
        />
        <label htmlFor="employer-auth" className="text-[12px] text-muted leading-snug">
          I confirm that I am authorized to hire and post opportunities on behalf of this company.
        </label>
      </div>

      <Feedback state={state} />

      <Submit variant="sun">
        Create Employer Account <ArrowRight className="h-4 w-4 ml-1 inline" />
      </Submit>
    </form>
  );
}

/* ────────────────────────── 4. Forgot Password Form ────────────────────────── */
export function ForgotForm() {
  const [state, action] = useActionState(sendPasswordReset, null);

  return (
    <form action={action} className="space-y-4">
      <TextInput
        label="Account Email Address"
        hint="We'll send a secure password reset link."
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="you@example.com"
        iconLeft={<Mail className="h-4 w-4" />}
      />

      <Feedback state={state} />

      <Submit variant="primary">Send Reset Instructions</Submit>
    </form>
  );
}

/* ────────────────────────── 5. Update Password Form ────────────────────────── */
export function UpdatePasswordForm() {
  const [state, action] = useActionState(updatePassword, null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  return (
    <form action={action} className="space-y-4">
      <PasswordField
        label="New password"
        autoComplete="new-password"
        minLength={8}
        value={password}
        onChange={setPassword}
        meter
      />

      <div className="space-y-1.5">
        <PasswordField
          label="Confirm new password"
          id="confirm_password"
          name="confirm_password"
          autoComplete="new-password"
          placeholder="Re-enter password"
          minLength={8}
          value={confirmPassword}
          onChange={setConfirmPassword}
        />
        {confirmPassword && !passwordsMatch && (
          <p className="text-[12px] font-bold text-coral">Passwords do not match.</p>
        )}
      </div>

      <Feedback state={state} />

      <Submit variant="primary">Update Password &amp; Continue</Submit>
    </form>
  );
}

/* ────────────────────────── 6. Email Verification Form ────────────────────────── */
export function VerifyEmailForm({
  email,
  next = '/onboarding',
}: {
  email: string;
  next?: string;
}) {
  const [resendState, resendAction] = useActionState(resendVerificationEmail, null);
  const [verifyState, verifyAction] = useActionState(verifyEmailCode, null);
  const [countdown, setCountdown] = useState(60);
  const canResend = countdown <= 0;

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  return (
    <div className="space-y-6">
      {/* Target Email Banner */}
      <div className="rounded-xl border border-ink/15 bg-cream/60 p-3.5 text-center">
        <p className="text-[12px] font-bold text-muted uppercase tracking-wider">
          Verification email dispatched to
        </p>
        <p className="mt-1 text-[16px] font-extrabold text-ink font-mono">{email}</p>
      </div>

      {/* 6-Digit OTP Form */}
      <form action={verifyAction} className="space-y-4">
        <input type="hidden" name="email" value={email} />
        <input type="hidden" name="next" value={next} />

        <div className="space-y-1.5">
          <label htmlFor="token" className="block text-[13.5px] font-bold text-ink text-center">
            Enter 6-digit Security Code
          </label>
          <input
            id="token"
            name="token"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6,8}"
            required
            placeholder="123456"
            className="w-full text-center text-[26px] font-extrabold tracking-[0.4em] text-ink font-mono rounded-xl border border-ink/20 bg-white py-2.5 focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
        </div>

        <Feedback state={verifyState} />

        <Submit variant="primary">
          Verify Email &amp; Continue <ArrowRight className="h-4 w-4 ml-1 inline" />
        </Submit>
      </form>

      {/* Resend Link Section */}
      <div className="pt-2 border-t border-ink/10 flex flex-col items-center gap-2">
        <form
          action={(fd) => {
            setCountdown(60);
            return resendAction(fd);
          }}
          className="w-full text-center"
        >
          <input type="hidden" name="email" value={email} />
          <input type="hidden" name="next" value={next} />
          <button
            type="submit"
            disabled={!canResend}
            className={`text-[13px] font-bold transition-colors ${
              canResend
                ? 'text-blue hover:underline cursor-pointer'
                : 'text-muted cursor-not-allowed'
            }`}
          >
            {canResend
              ? 'Did not receive the code? Resend email'
              : `Resend code available in ${countdown}s`}
          </button>
        </form>

        <Feedback state={resendState} />
      </div>

      {/* Help Tips Accordion */}
      <details className="rounded-xl border border-ink/10 bg-paper-2 p-3 text-[12px] text-muted">
        <summary className="font-bold text-ink cursor-pointer hover:text-blue">
          Need help? Tips for university emails &amp; spam filters
        </summary>
        <ul className="mt-2.5 space-y-1.5 list-disc pl-4 text-ink-soft">
          <li>Check your Spam, Junk, or Updates folder in case the email was redirected.</li>
          <li>University firewalls can take 1–2 minutes to whitelist new incoming delivery domains.</li>
          <li>You can click the direct confirmation button in your email or enter the 6-digit code above.</li>
        </ul>
      </details>
    </div>
  );
}

/* ────────────────────────── Brand Marks ────────────────────────── */
function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.6 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9c-.3 1.4-1 2.5-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z"
      />
      <path
        fill="#34A853"
        d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.6H2.1v2.8C3.9 20.5 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.8 14.1c-.2-.7-.4-1.4-.4-2.1s.1-1.4.4-2.1V7.1H2.1C1.4 8.6 1 10.3 1 12s.4 3.4 1.1 4.9z"
      />
      <path
        fill="#EA4335"
        d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2C17.5 2.1 15 1 12 1 7.7 1 3.9 3.5 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"
      />
    </svg>
  );
}

function GithubMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0 text-ink" aria-hidden fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}
