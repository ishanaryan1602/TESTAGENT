'use client';

import Link from 'next/link';
import { AccountMenu } from '@/features/auth/components/account-menu';
import { CartSheet } from '@/features/cart/components/cart-sheet';
import { categoriesOf, categoryHref } from '@/features/products/categories';
import type { Product } from '@/features/products/types';
import { MobileMenu } from './mobile-menu';

export function Navbar({ products }: { products: Product[] }) {
  const categories = categoriesOf(products);

  return (
    <header className="bg-background sticky top-0 z-40 border-b">
      <nav aria-label="Main" className="flex h-16 w-full items-center gap-6 px-4 md:h-20">
        <MobileMenu categories={categories} />
        <Link href="/" className="text-sale text-2xl font-extrabold tracking-tight">
          TESTAGENT
        </Link>
        <ul className="hidden gap-6 text-sm font-medium md:flex">
          {categories.map((category) => (
            <li key={category}>
              <Link href={categoryHref(category)} className="hover:underline">
                {category}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1">
          <AccountMenu />
          <CartSheet />
        </div>
      </nav>
    </header>
  );
}
