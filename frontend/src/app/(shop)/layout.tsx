import type { ReactNode } from 'react';
import { Navbar } from '@/components/navbar';

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl p-4">{children}</main>
    </>
  );
}
