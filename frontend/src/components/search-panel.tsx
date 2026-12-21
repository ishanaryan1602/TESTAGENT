'use client';

import { Search } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export function SearchPanel({ popular }: { popular: string[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get('q')).trim();
    if (!query) return;
    setOpen(false);
    router.push(`/?q=${encodeURIComponent(query)}#products`);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Search" />}>
        <Search />
      </SheetTrigger>
      {/* The panel opens outside the page, so it asks for the dark colours itself. */}
      <SheetContent
        side="right"
        className="dark bg-background text-foreground w-full gap-8 p-6 sm:max-w-xl"
      >
        <SheetTitle className="sr-only">Search</SheetTitle>
        <form
          onSubmit={onSubmit}
          role="search"
          className="flex items-center gap-3 border-b pb-2 pr-10"
        >
          <Search className="size-5 shrink-0" aria-hidden />
          <input
            name="q"
            type="search"
            autoComplete="off"
            placeholder="Search"
            aria-label="Search"
            className="placeholder:text-foreground/60 w-full bg-transparent text-lg outline-none"
          />
        </form>
        <nav aria-label="Popular searches" className="space-y-4">
          <p className="font-semibold uppercase">Popular searches</p>
          <ul className="space-y-4">
            {popular.map((term) => (
              <li key={term}>
                <Link
                  href={`/?q=${encodeURIComponent(term)}#products`}
                  onClick={() => setOpen(false)}
                  className="uppercase hover:underline"
                >
                  {term}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
