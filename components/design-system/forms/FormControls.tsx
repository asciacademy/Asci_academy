'use client';

import React, { forwardRef, useState } from 'react';
import { Search, X, Calendar, UploadCloud, Check, AlertCircle, Info, CheckCircle2 } from 'lucide-react';

/* ────────────────────────── 1. Text Input ────────────────────────── */
export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  {
    label,
    hint,
    error,
    iconLeft,
    iconRight,
    clearable,
    onClear,
    id,
    required,
    className = '',
    value,
    ...props
  },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label htmlFor={inputId} className="block text-[13.5px] font-bold text-ink">
            {label} {required && <span className="text-coral">*</span>}
          </label>
          {hint && <span className="text-[12px] text-muted">{hint}</span>}
        </div>
      )}

      <div className="relative flex items-center">
        {iconLeft && (
          <span className="absolute left-3 text-muted pointer-events-none flex items-center">
            {iconLeft}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          required={required}
          value={value}
          aria-invalid={Boolean(error)}
          className={`w-full rounded-xl border bg-white px-3.5 py-2 text-[14.5px] text-ink font-sans transition-all placeholder:text-subtle focus:outline-none ${
            iconLeft ? 'pl-9.5' : ''
          } ${iconRight || clearable ? 'pr-9.5' : ''} ${
            error
              ? 'border-coral focus:border-coral focus:ring-3 focus:ring-coral/15'
              : 'border-ink/20 focus:border-blue focus:ring-3 focus:ring-blue/15'
          } disabled:bg-paper-2 disabled:text-muted disabled:cursor-not-allowed ${className}`}
          {...props}
        />

        {clearable && value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-3 text-muted hover:text-ink p-0.5 rounded cursor-pointer"
            aria-label="Clear input"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}

        {iconRight && !clearable && (
          <span className="absolute right-3 text-muted pointer-events-none flex items-center">
            {iconRight}
          </span>
        )}
      </div>

      {error && (
        <p role="alert" className="text-[12px] font-bold text-coral flex items-center gap-1 mt-1">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
});

/* ────────────────────────── 2. Search Input ────────────────────────── */
export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onSearch?: (term: string) => void;
  shortcutBadge?: string;
  onClear?: () => void;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  {
    placeholder = 'Search opportunities, skills, tags...',
    shortcutBadge = '⌘K',
    className = '',
    value,
    onClear,
    ...props
  },
  ref
) {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <Search className="absolute left-3.5 h-4 w-4 text-blue pointer-events-none shrink-0" />
      <input
        ref={ref}
        type="search"
        value={value}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink/20 bg-white py-2 pl-10 pr-14 text-[14px] text-ink placeholder:text-muted transition-all focus:border-blue focus:ring-3 focus:ring-blue/15 focus:outline-none"
        {...props}
      />
      {value && onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-3 p-1 rounded-md text-muted hover:text-ink cursor-pointer"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      ) : shortcutBadge ? (
        <kbd className="absolute right-3 hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-ink/15 bg-paper-2 text-[10.5px] font-mono font-bold text-muted pointer-events-none">
          {shortcutBadge}
        </kbd>
      ) : null}
    </div>
  );
});

/* ────────────────────────── 3. Textarea ────────────────────────── */
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  maxCharacters?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    hint,
    error,
    maxCharacters,
    id,
    required,
    className = '',
    value,
    ...props
  },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label htmlFor={inputId} className="block text-[13.5px] font-bold text-ink">
            {label} {required && <span className="text-coral">*</span>}
          </label>
          <div className="flex items-center gap-2">
            {hint && <span className="text-[12px] text-muted">{hint}</span>}
            {maxCharacters && (
              <span className={`text-[11.5px] font-mono font-bold ${currentLength > maxCharacters ? 'text-coral' : 'text-muted'}`}>
                {currentLength} / {maxCharacters}
              </span>
            )}
          </div>
        </div>
      )}

      <textarea
        ref={ref}
        id={inputId}
        required={required}
        value={value}
        rows={4}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-[14.5px] text-ink font-sans transition-all placeholder:text-subtle focus:outline-none ${
          error
            ? 'border-coral focus:border-coral focus:ring-3 focus:ring-coral/15'
            : 'border-ink/20 focus:border-blue focus:ring-3 focus:ring-blue/15'
        } disabled:bg-paper-2 disabled:text-muted disabled:cursor-not-allowed ${className}`}
        {...props}
      />

      {error && (
        <p role="alert" className="text-[12px] font-bold text-coral flex items-center gap-1 mt-1">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
});

/* ────────────────────────── 4. Select Dropdown ────────────────────────── */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options?: { value: string; label: string; disabled?: boolean }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    hint,
    error,
    options,
    children,
    id,
    required,
    className = '',
    ...props
  },
  ref
) {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label htmlFor={selectId} className="block text-[13.5px] font-bold text-ink">
            {label} {required && <span className="text-coral">*</span>}
          </label>
          {hint && <span className="text-[12px] text-muted">{hint}</span>}
        </div>
      )}

      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          required={required}
          aria-invalid={Boolean(error)}
          className={`w-full appearance-none rounded-xl border bg-white px-3.5 py-2 pr-9 text-[14.5px] text-ink font-sans transition-all cursor-pointer focus:outline-none ${
            error
              ? 'border-coral focus:border-coral focus:ring-3 focus:ring-coral/15'
              : 'border-ink/20 focus:border-blue focus:ring-3 focus:ring-blue/15'
          } ${className}`}
          {...props}
        >
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>

        <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-[12px] font-bold text-coral flex items-center gap-1 mt-1">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
});

/* ────────────────────────── 5. Checkbox ────────────────────────── */
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: React.ReactNode;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, id, checked, className = '', ...props },
  ref
) {
  const checkboxId = id || (typeof label === 'string' ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <label htmlFor={checkboxId} className={`inline-flex items-start gap-2.5 cursor-pointer select-none ${className}`}>
      <div className="relative flex items-center pt-0.5">
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          checked={checked}
          className="peer sr-only"
          {...props}
        />
        <div className="h-5 w-5 rounded-md border border-line bg-white transition-all peer-checked:bg-blue peer-checked:border-blue peer-focus-visible:ring-2 peer-focus-visible:ring-blue/40 shadow-xs flex items-center justify-center">
          <Check className="h-3.5 w-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100 stroke-[3]" />
        </div>
      </div>
      <div className="text-left">
        <span className="text-[14px] font-bold text-ink leading-tight block">{label}</span>
        {description && <span className="text-[12px] text-muted leading-snug block mt-0.5">{description}</span>}
      </div>
    </label>
  );
});

/* ────────────────────────── 6. Radio Card Group ────────────────────────── */
export interface RadioOption {
  value: string;
  title: string;
  description?: string;
  badge?: string;
}

export function RadioGroup({
  name,
  options,
  value,
  onChange,
  className = '',
}: {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (val: string) => void;
  className?: string;
}) {
  return (
    <div role="radiogroup" className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <label
            key={opt.value}
            className={`relative flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all select-none ${
              selected
                ? 'border-blue bg-blue-soft/60'
                : 'border-line bg-white hover:border-line-strong hover:bg-paper-2'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={selected}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            <div
              className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border flex items-center justify-center ${
                selected ? 'border-blue bg-white' : 'border-ink/40'
              }`}
            >
              {selected && <div className="h-2 w-2 rounded-full bg-blue" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-bold text-ink">{opt.title}</span>
                {opt.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-sun text-ink border border-ink/20">
                    {opt.badge}
                  </span>
                )}
              </div>
              {opt.description && (
                <p className="mt-1 text-[12.5px] text-muted leading-relaxed">{opt.description}</p>
              )}
            </div>
          </label>
        );
      })}
    </div>
  );
}

/* ────────────────────────── 7. Date Picker ────────────────────────── */
export interface DatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker(
  { label, error, id, className = '', ...props },
  ref
) {
  const dateId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={dateId} className="block text-[13.5px] font-bold text-ink">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          type="date"
          id={dateId}
          className={`w-full rounded-xl border bg-white px-3.5 py-2 text-[14px] text-ink font-sans transition-all focus:border-blue focus:ring-3 focus:ring-blue/15 focus:outline-none ${
            error ? 'border-coral' : 'border-ink/20'
          } ${className}`}
          {...props}
        />
        <Calendar className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
      </div>
      {error && <p className="text-[12px] font-bold text-coral mt-1">{error}</p>}
    </div>
  );
});

/* ────────────────────────── 8. File Uploader ────────────────────────── */
export function FileUploader({
  label = 'Upload Resume / Portfolio Document',
  accept = '.pdf,.doc,.docx',
  maxSizeMB = 5,
  onFileSelect,
  className = '',
}: {
  label?: string;
  accept?: string;
  maxSizeMB?: number;
  onFileSelect?: (file: File) => void;
  className?: string;
}) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files?.[0]) {
      const file = e.dataTransfer.files[0];
      setFileName(file.name);
      onFileSelect?.(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      onFileSelect?.(file);
    }
  };

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && <label className="block text-[13.5px] font-bold text-ink">{label}</label>}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center p-6 text-center rounded-2xl border-2 border-dashed transition-all cursor-pointer ${
          dragOver ? 'border-blue bg-blue-soft/50' : 'border-ink/25 bg-white hover:border-ink/50 hover:bg-paper-2'
        }`}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cream border border-ink/15 text-blue mb-3">
          <UploadCloud className="h-6 w-6" />
        </div>
        {fileName ? (
          <div className="flex items-center gap-2 text-ink font-bold text-[14px]">
            <CheckCircle2 className="h-4 w-4 text-mint-dark" />
            <span className="truncate max-w-[240px]">{fileName}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFileName(null);
              }}
              className="text-muted hover:text-coral ml-1"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <>
            <p className="text-[14px] font-bold text-ink">
              Drag &amp; drop your resume or <span className="text-blue underline underline-offset-2">browse files</span>
            </p>
            <p className="mt-1 text-[12px] text-muted">
              Supports {accept} up to {maxSizeMB}MB
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* ────────────────────────── 9. Validation Message ────────────────────────── */
export function ValidationMessage({
  tone = 'info',
  title,
  children,
  className = '',
}: {
  tone?: 'info' | 'error' | 'warning' | 'success';
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const config = {
    info: { bg: 'bg-blue-soft/70 border-blue/40 text-ink', icon: <Info className="h-4 w-4 text-blue" /> },
    error: { bg: 'bg-coral-soft/80 border-coral/40 text-coral', icon: <AlertCircle className="h-4 w-4 text-coral" /> },
    warning: { bg: 'bg-sun-soft/80 border-sun-dark/40 text-ink', icon: <AlertCircle className="h-4 w-4 text-sun-dark" /> },
    success: { bg: 'bg-mint-soft/80 border-mint-dark/40 text-mint-dark', icon: <CheckCircle2 className="h-4 w-4 text-mint-dark" /> },
  }[tone];

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-xl border p-3.5 text-[13.5px] leading-relaxed flex items-start gap-2.5 ${config.bg} ${className}`}
    >
      <span className="mt-0.5 shrink-0">{config.icon}</span>
      <div className="flex-1">
        {title && <p className="font-extrabold text-[14px] mb-0.5">{title}</p>}
        <div className="font-medium">{children}</div>
      </div>
    </div>
  );
}
