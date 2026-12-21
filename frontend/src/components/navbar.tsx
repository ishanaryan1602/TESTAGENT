'use client';

import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { AccountMenu } from '@/features/auth/components/account-menu';
import { CartSheet } from '@/features/cart/components/cart-sheet';
import type { Product } from '@/features/products/types';
import { PlatformMenu, ProductsMenu, SolutionsMenu } from './mega-menus';
import { MobileMenu } from './mobile-menu';

export function Navbar({ products }: { products: Product[] }) {
  return (
    <header className="bg-background sticky top-0 z-40 border-b">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4"
      >
        <div className="flex items-center gap-2">
          <MobileMenu products={products} />
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md">
              <ShoppingBag className="size-4" />
            </span>
            TESTAGENT
          </Link>
        </div>

        <NavigationMenu align="center" className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ProductsMenu products={products} />
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
              <NavigationMenuContent>
                <SolutionsMenu />
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Platform</NavigationMenuTrigger>
              <NavigationMenuContent>
                <PlatformMenu />
              </NavigationMenuContent>
            </NavigationMenuItem>
            {['Resources', 'Pricing'].map((label) => (
              <NavigationMenuItem key={label}>
                <NavigationMenuLink
                  render={<Link href="#" />}
                  className={navigationMenuTriggerStyle()}
                >
                  {label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <CartSheet />
          <AccountMenu />
        </div>
      </nav>
    </header>
  );
}
