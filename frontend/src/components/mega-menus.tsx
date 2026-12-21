import Link from 'next/link';
import type { ReactNode } from 'react';
import { Package } from 'lucide-react';
import { NavigationMenuLink } from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import type { Product } from '@/features/products/types';
import {
  platformGroups,
  platformPanel,
  solutionsBanners,
  solutionsLinks,
  type NavItem,
} from './navbar-data';

function IconBox({ icon: Icon }: Pick<NavItem, 'icon'>) {
  return (
    <span className="bg-background text-foreground flex size-8 shrink-0 items-center justify-center rounded-md border">
      <Icon className="size-4" />
    </span>
  );
}

function MenuItem({ item }: { item: NavItem }) {
  return (
    <NavigationMenuLink
      render={<Link href={item.href} />}
      className="flex-col items-start gap-1 p-3"
    >
      <span className="flex items-center gap-3 font-medium">
        <IconBox icon={item.icon} />
        {item.title}
      </span>
      <span className="text-muted-foreground line-clamp-2 pl-11 text-sm">{item.description}</span>
    </NavigationMenuLink>
  );
}

function Panel({
  title,
  image,
  href,
  linkLabel,
}: {
  title: string;
  image: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="bg-muted flex flex-col gap-4 rounded-lg p-6">
      <p className="text-center text-xl font-semibold">{title}</p>
      <img
        src={image}
        alt=""
        loading="lazy"
        className="aspect-[3/2] w-full rounded-md object-cover"
      />
      <NavigationMenuLink render={<Link href={href} />} className="justify-center font-medium">
        {linkLabel}
      </NavigationMenuLink>
    </div>
  );
}

/** Every menu is as wide as the window. Its content stays in a column that lines up with the page. */
function MegaMenu({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className="w-screen">
      <div className={cn('mx-auto max-w-7xl p-4', className)}>{children}</div>
    </div>
  );
}

const WIDE = 'grid gap-4 lg:grid-cols-[1fr_1fr_1fr]';

export function ProductsMenu({ products }: { products: Product[] }) {
  const items = products.map<NavItem>((product) => ({
    title: product.name,
    description: product.description,
    href: `/products/${product.id}`,
    icon: Package,
  }));
  const first = products[0];

  return (
    <MegaMenu className={WIDE}>
      <ul className="grid gap-1 sm:grid-cols-2 lg:col-span-2">
        {items.map((item) => (
          <li key={item.href}>
            <MenuItem item={item} />
          </li>
        ))}
      </ul>
      {first && (
        <Panel
          title="Explore the shop"
          image={first.imageUrl}
          href="/"
          linkLabel="View all products"
        />
      )}
    </MegaMenu>
  );
}

export function SolutionsMenu() {
  return (
    <MegaMenu className="space-y-4">
      <ul className="grid gap-4 md:grid-cols-2">
        {solutionsBanners.map((banner) => (
          <li key={banner.title}>
            <NavigationMenuLink
              render={<Link href={banner.href} />}
              className="relative h-28 overflow-hidden rounded-lg p-0 text-white"
            >
              <img
                src={banner.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute inset-0 bg-black/50" />
              <span className="relative flex items-center gap-4 p-5">
                <IconBox icon={banner.icon} />
                <span>
                  <span className="block font-medium">{banner.title}</span>
                  <span className="block text-sm text-white/80">{banner.description}</span>
                </span>
              </span>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
      <ul className="grid gap-4 border-t pt-4 sm:grid-cols-2 lg:grid-cols-4">
        {solutionsLinks.map((link) => (
          <li key={link.title}>
            <NavigationMenuLink
              render={<Link href={link.href} />}
              className="flex-col items-start gap-1"
            >
              <span className="font-medium">{link.title}</span>
              <span className="text-muted-foreground text-sm">{link.description}</span>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
    </MegaMenu>
  );
}

export function PlatformMenu() {
  return (
    <MegaMenu className={WIDE}>
      {platformGroups.map((group) => (
        <div key={group.label} className="space-y-1">
          <p className="text-muted-foreground px-3 text-xs">{group.label}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.title}>
                <MenuItem item={item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Panel
        title={platformPanel.title}
        image={platformPanel.image}
        href="#"
        linkLabel="See what's new"
      />
    </MegaMenu>
  );
}
