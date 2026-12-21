'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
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
    description: 'Enter your email and password.',
    submit: 'Sign in',
    switchText: 'New here?',
    switchLabel: 'Become a member',
    switchHref: '/register',
  },
  register: {
    title: 'Become a member',
    description: 'Join us and get 20% off your first purchase.',
    submit: 'Create account',
    switchText: 'Already have an account?',
    switchLabel: 'Sign in',
    switchHref: '/login',
  },
} as const;

export function AuthForm({ mode, next }: { mode: AuthMode; next: string }) {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [pending, setPending] = useState(false);
  // Messages by field name. "form" holds an error that belongs to no single field.
  const [errors, setErrors] = useState<Record<string, string>>({});
  const copy = COPY[mode];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});

    const data = new FormData(event.currentTarget);
    // The API has no confirm field, so this one is checked here and never sent.
    if (mode === 'register' && data.get('confirmPassword') !== data.get('password')) {
      setErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }

    setPending(true);
    const result = await authenticate(mode, {
      email: String(data.get('email')),
      password: String(data.get('password')),
      ...(mode === 'register' && { name: String(data.get('name')) }),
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
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">{copy.title}</h1>
        <p className="text-muted-foreground text-sm">{copy.description}</p>
      </div>
      <div>
        <form onSubmit={onSubmit} noValidate>
          <FieldGroup>
            {mode === 'register' && (
              <TextField name="name" label="Full name" autoComplete="name" error={errors.name} />
            )}
            <TextField
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              error={errors.email}
            />
            <TextField
              name="password"
              label="Password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              error={errors.password}
              hint={mode === 'register' ? 'Must be at least 8 characters long.' : undefined}
            />
            {mode === 'register' && (
              <TextField
                name="confirmPassword"
                label="Confirm password"
                type="password"
                autoComplete="new-password"
                error={errors.confirmPassword}
              />
            )}
            {errors.form && <FieldError>{errors.form}</FieldError>}
            <Field>
              <Button type="submit" size="lg" disabled={pending}>
                {pending ? 'Please wait…' : copy.submit}
              </Button>
              <FieldDescription className="text-center">
                {copy.switchText} <Link href={copy.switchHref}>{copy.switchLabel}</Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </div>
    </div>
  );
}

interface TextFieldProps {
  name: string;
  label: string;
  type?: string;
  autoComplete: string;
  error?: string;
  hint?: string;
}

function TextField({ name, label, type = 'text', autoComplete, error, hint }: TextFieldProps) {
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {hint && !error && <FieldDescription>{hint}</FieldDescription>}
      {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
    </Field>
  );
}
