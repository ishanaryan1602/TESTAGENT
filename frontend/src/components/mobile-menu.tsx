'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import type { Product } from '@/features/products/types';
import { platformGroups, solutionsLinks } from './navbar-data';

interface MenuLink {
  title: string;
  href: string;
}

export function MobileMenu({ products }: { products: Product[] }) {
  const [open, setOpen] = useState(false);

  const groups: { label: string; links: MenuLink[] }[] = [
    {
      label: 'Products',
      links: products.map((p) => ({ title: p.name, href: `/products/${p.id}` })),
    },
    { label: 'Solutions', links: solutionsLinks },
    { label: 'Platform', links: platformGroups.flatMap((group) => group.items) },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu" />}
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="overflow-y-auto px-4 pb-4">
          <Accordion>
            {groups.map((group) => (
              <AccordionItem key={group.label} value={group.label}>
                <AccordionTrigger>{group.label}</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1">
                    {group.links.map((link) => (
                      <li key={link.title}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="hover:bg-muted block rounded-md px-2 py-2 text-sm"
                        >
                          {link.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          {['Resources', 'Pricing'].map((label) => (
            <Link
              key={label}
              href="#"
              onClick={() => setOpen(false)}
              className="block border-b py-2.5 text-sm font-medium"
            >
              {label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
