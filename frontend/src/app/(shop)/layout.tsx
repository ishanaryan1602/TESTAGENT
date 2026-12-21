import type { ReactNode } from 'react';
import { Navbar } from '@/components/navbar';
import { SiteFooter } from '@/components/site-footer';
import { fetchProducts } from '@/features/products/api';
import { categoriesOf } from '@/features/products/categories';

export default async function ShopLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  // The navbar lists the categories, so every shop page reads the catalogue once.
  const products = await fetchProducts();

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar products={products} />
      <main className="w-full p-4">{children}</main>
      <SiteFooter categories={categoriesOf(products)} />
      {modal}
    </div>
  );
}
