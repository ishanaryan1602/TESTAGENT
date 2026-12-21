import type { ReactNode } from 'react';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Navbar } from '@/components/navbar';
import { SiteFooter } from '@/components/site-footer';
import { fetchProducts } from '@/features/products/api';
import { categoriesOf } from '@/features/products/categories';

export default async function ShopLayout({ children }: { children: ReactNode }) {
  // The navbar lists the categories, so every shop page reads the catalogue once.
  const products = await fetchProducts();

  return (
    // "dark" gives the whole shop the dark colours.
    <div data-shop className="dark bg-background text-foreground min-h-screen">
      <AnnouncementBar />
      <Navbar products={products} />
      <main className="w-full p-4">{children}</main>
      <SiteFooter categories={categoriesOf(products)} />
    </div>
  );
}
