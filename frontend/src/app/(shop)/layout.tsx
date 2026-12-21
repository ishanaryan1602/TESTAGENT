import type { ReactNode } from 'react';
import { Navbar } from '@/components/navbar';
import { SiteFooter } from '@/components/site-footer';
import { fetchProducts } from '@/features/products/api';

export default async function ShopLayout({ children }: { children: ReactNode }) {
  // The Products menu lists the catalogue, so every shop page reads it once.
  const products = await fetchProducts();

  return (
    <>
      <Navbar products={products} />
      <main className="w-full p-4">{children}</main>
      <SiteFooter />
    </>
  );
}
