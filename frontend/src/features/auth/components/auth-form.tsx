'use client';

import { Eye, EyeOff, Lock, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent, type ReactNode } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { authenticate } from '../api';
import { useAuthStore } from '../store';
import type { AuthMode } from '../types';

const COPY = {
  login: {
    title: 'Sign in',
    intro: 'Sign in with your email or sign up to become a member.',
    switchLabel: 'Become a member',
    switchHref: '/register',
  },
  register: {
    title: 'Become a member',
    intro: 'Create an account and get 20% off your first purchase.',
    switchLabel: 'Sign in',
    switchHref: '/login',
  },
} as const;

/** `modal` is true when the form opens over a shop page, so closing it goes back to that page. */
export function AuthForm({
  mode,
  next,
  modal = false,
}: {
  mode: AuthMode;
  next: string;
  modal?: boolean;
}) {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [pending, setPending] = useState(false);
  // Signing in asks for the email first and the password on a second step.
  const [step, setStep] = useState<'email' | 'password'>(mode === 'login' ? 'email' : 'password');
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  // Messages by field name. "form" holds an error that belongs to no single field.
  const [errors, setErrors] = useState<Record<string, string>>({});
  const copy = COPY[mode];
  const onEmailStep = mode === 'login' && step === 'email';

  const set = (name: keyof typeof values) => (value: string) =>
    setValues((current) => ({ ...current, [name]: value }));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});

    if (onEmailStep) {
      if (!values.email.trim()) {
        setErrors({ email: 'Enter your email' });
        return;
      }
      setStep('password');
      return;
    }

    // The API has no confirm field, so this one is checked here and never sent.
    if (mode === 'register' && values.confirmPassword !== values.password) {
      setErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }

    setPending(true);
    const result = await authenticate(mode, {
      email: values.email,
      password: values.password,
      ...(mode === 'register' && { name: values.name }),
    });
    setPending(false);

    if (!result.success) {
      const fieldErrors = Object.fromEntries(
        (result.error.details ?? []).flatMap((d) => (d.field ? [[d.field, d.issue]] : [])),
      );
      setErrors(Object.keys(fieldErrors).length > 0 ? fieldErrors : { form: result.error.message });
      return;
    }

    setUser(result.data);
    toast.success(mode === 'login' ? 'Signed in' : 'Account created');
    router.push(next);
    router.refresh(); // so the server layout reads the new cookie
  }

  return (
    <div className="animate-in fade-in space-y-6 duration-300">
      <div className="flex items-start justify-between">
        <h1 id="auth-title" className="text-sm uppercase">
          {copy.title}
        </h1>
        <Button
          {...(modal
            ? { onClick: () => router.back() }
            : { render: <Link href="/" />, nativeButton: false })}
          variant="ghost"
          size="icon"
          aria-label="Close"
          className="-mt-2 -mr-2"
        >
          <X />
        </Button>
      </div>

      <p className="text-sm font-bold">
        {mode === 'login' && step === 'password'
          ? 'Please sign in with your email and password.'
          : copy.intro}
      </p>

      <form onSubmit={onSubmit} noValidate>
        <FieldGroup>
          {mode === 'register' && (
            <TextField
              name="name"
              label="Full name"
              autoComplete="name"
              value={values.name}
              onChange={set('name')}
              error={errors.name}
            />
          )}
          <TextField
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set('email')}
            error={errors.email}
            readOnly={mode === 'login' && step === 'password'}
          />
          {!onEmailStep && (
            <TextField
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              value={values.password}
              onChange={set('password')}
              error={errors.password}
              hint={mode === 'register' ? 'Must be at least 8 characters long.' : undefined}
              toggle={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-0 right-0"
                  onClick={() => setShowPassword((shown) => !shown)}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </Button>
              }
            />
          )}
          {mode === 'register' && (
            <TextField
              name="confirmPassword"
              label="Confirm password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={set('confirmPassword')}
              error={errors.confirmPassword}
            />
          )}
          {errors.form && <FieldError>{errors.form}</FieldError>}
          <Field>
            <Button type="submit" size="lg" className="w-full uppercase" disabled={pending}>
              {pending ? 'Please wait…' : mode === 'register' ? 'Create account' : 'Continue'}
            </Button>
            {mode === 'login' && step === 'password' && (
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full uppercase"
                onClick={() => {
                  setErrors({});
                  setStep('email');
                }}
              >
                Back to sign in
              </Button>
            )}
          </Field>
        </FieldGroup>
      </form>

      <div className="space-y-4 text-center">
        <p className="text-muted-foreground flex items-center justify-center gap-2 text-xs">
          <Lock className="size-3.5" aria-hidden /> All data is kept secure
        </p>
        <Link href={copy.switchHref} className="text-sm uppercase underline underline-offset-4">
          {copy.switchLabel}
        </Link>
      </div>
    </div>
  );
}

interface TextFieldProps {
  name: string;
  label: string;
  type?: string;
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  readOnly?: boolean;
  /** A button drawn on the right edge of the input, such as the show password eye. */
  toggle?: ReactNode;
}

function TextField({
  name,
  label,
  type = 'text',
  autoComplete,
  value,
  onChange,
  error,
  hint,
  readOnly,
  toggle,
}: TextFieldProps) {
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={name}>
        {label} <span className="text-sale">*</span>
      </FieldLabel>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={type}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          readOnly={readOnly}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className={readOnly ? 'bg-muted text-muted-foreground' : undefined}
        />
        {toggle}
      </div>
      {hint && !error && <FieldDescription>{hint}</FieldDescription>}
      {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
    </Field>
  );
}
