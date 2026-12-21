import type { ReactNode } from 'react';

/** Sign-in pages have no navigation. The form is a box in the middle of a dimmed screen. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="bg-foreground/80 flex min-h-svh items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="bg-background w-full max-w-md p-6 md:p-8"
      >
        {children}
      </div>
    </main>
  );
}
