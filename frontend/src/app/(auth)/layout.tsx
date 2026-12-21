import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

/** Sign-in pages have no navigation. The card sits in the middle of the screen. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link href="/" className="flex items-center gap-2 self-center font-medium">
          <span className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <ShoppingBag className="size-4" />
          </span>
          TESTAGENT
        </Link>
        {children}
      </div>
    </main>
  );
}
