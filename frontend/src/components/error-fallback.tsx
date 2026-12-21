'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { reportError } from '@/lib/reportError';

interface ErrorFallbackProps {
  error: Error & { digest?: string };
  onRetry: () => void;
}

/** Shown by every error boundary. It also sends the error to the logs. */
export function ErrorFallback({ error, onRetry }: ErrorFallbackProps) {
  useEffect(() => {
    reportError(error, 'error-boundary');
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      {/* Fades in with CSS, so it works even when the error is in the root layout. */}
      <Card className="animate-in fade-in w-full max-w-md duration-200">
        <CardHeader>
          <CardTitle>Something went wrong</CardTitle>
          <CardDescription>The problem has been recorded. Please try again.</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button onClick={onRetry}>Try again</Button>
        </CardFooter>
      </Card>
    </main>
  );
}
