'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { authenticate } from '../api';
import { useAuthStore } from '../store';
import type { AuthMode } from '../types';

const COPY = {
  login: {
    title: 'Sign in',
    description: 'Welcome back.',
    submit: 'Sign in',
    switchText: 'New here?',
    switchLabel: 'Create an account',
    switchHref: '/register',
  },
  register: {
    title: 'Create an account',
    description: 'It only takes a moment.',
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
    setPending(true);
    setErrors({});

    const data = new FormData(event.currentTarget);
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
    <Card className="animate-in fade-in mx-auto w-full max-w-sm duration-300">
      <CardHeader>
        <CardTitle>{copy.title}</CardTitle>
        <CardDescription>{copy.description}</CardDescription>
      </CardHeader>
      {/* The form wraps the card sections, so it has to supply the spacing the card normally adds between them. */}
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-(--card-spacing)">
        <CardContent className="space-y-4">
          {mode === 'register' && <Field name="name" label="Name" autoComplete="name" error={errors.name} />}
          <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
          <Field
            name="password"
            label="Password"
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            error={errors.password}
          />
          {errors.form && (
            <p role="alert" className="text-destructive text-sm">
              {errors.form}
            </p>
          )}
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3">
          <Button type="submit" disabled={pending}>
            {pending ? 'Please wait…' : copy.submit}
          </Button>
          <p className="text-muted-foreground text-center text-sm">
            {copy.switchText}{' '}
            <Link href={copy.switchHref} className="text-foreground underline underline-offset-4">
              {copy.switchLabel}
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}

interface FieldProps {
  name: string;
  label: string;
  type?: string;
  autoComplete: string;
  error?: string;
}

function Field({ name, label, type = 'text', autoComplete, error }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p id={`${name}-error`} className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
