'use client';

import Link from 'next/link';
import { AccountMenu } from '@/features/auth/components/account-menu';
import { BagLink } from '@/features/cart/components/bag-link';
import { categoriesOf, categoryHref } from '@/features/products/categories';
import type { Product } from '@/features/products/types';
import { WishlistLink } from '@/features/wishlist/components/wishlist-link';
import { MobileMenu } from './mobile-menu';
import { SearchPanel } from './search-panel';

// "dark" gives this header and everything inside it the dark colours, whatever the page theme is.
export function Navbar({ products }: { products: Product[] }) {
  const categories = categoriesOf(products);

  return (
    <header className="dark bg-background text-foreground sticky top-0 z-40">
      <nav aria-label="Main" className="flex h-14 w-full items-center gap-8 px-4 md:h-16">
        <MobileMenu categories={categories} />
        <Link href="/" className="text-sale text-2xl font-extrabold tracking-tight italic">
          TESTAGENT
        </Link>
        <ul className="hidden gap-6 text-base uppercase md:flex">
          {categories.map((category) => (
            <li key={category}>
              <Link
                href={categoryHref(category)}
                className="text-foreground/60 hover:text-foreground transition-colors"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1">
          <SearchPanel popular={categories} />
          <AccountMenu />
          <WishlistLink />
          <BagLink />
        </div>
      </nav>
    </header>
  );
}
