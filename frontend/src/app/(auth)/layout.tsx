import Link from 'next/link';
import type { ReactNode } from 'react';

/** Sign-in pages have no navigation. The form sits in the middle of the screen. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-4xl flex-col gap-10">
        <Link href="/" className="text-sale self-center text-3xl font-extrabold tracking-tight">
          TESTAGENT
        </Link>
        {children}
      </div>
    </main>
  );
}
