import type { ReactNode } from 'react';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Navbar } from '@/components/navbar';
import { SiteFooter } from '@/components/site-footer';
import { fetchProducts } from '@/features/products/api';

export default async function ShopLayout({ children }: { children: ReactNode }) {
  // The navbar lists the categories, so every shop page reads the catalogue once.
  const products = await fetchProducts();

  return (
    <>
      <AnnouncementBar />
      <Navbar products={products} />
      <main className="w-full p-4">{children}</main>
      <SiteFooter />
    </>
  );
}
