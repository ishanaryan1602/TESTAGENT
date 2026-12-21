import type { ReactNode } from 'react';

/** Sign-in pages have no navigation. The card sits in the middle of the screen. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return <main className="flex min-h-screen items-center justify-center p-4">{children}</main>;
}
