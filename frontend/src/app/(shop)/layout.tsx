import type { ReactNode } from 'react';
import { Navbar } from '@/components/navbar';
import { fetchProducts } from '@/features/products/api';

export default async function ShopLayout({ children }: { children: ReactNode }) {
  // The Products menu lists the catalogue, so every shop page reads it once.
  const products = await fetchProducts();

  return (
    <>
      <Navbar products={products} />
      <main className="mx-auto w-full max-w-6xl p-4">{children}</main>
    </>
  );
}
