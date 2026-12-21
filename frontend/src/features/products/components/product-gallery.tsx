'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

/** Small pictures down the left side pick the big one, as on a marketplace page. */
export function ProductGallery({ name, images }: { name: string; images: string[] }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      <ul className="flex gap-2 sm:flex-col" aria-label="Pictures">
        {images.map((src, index) => (
          <li key={src}>
            <button
              type="button"
              aria-label={`Show picture ${index + 1}`}
              aria-current={index === selected}
              onMouseEnter={() => setSelected(index)}
              onFocus={() => setSelected(index)}
              onClick={() => setSelected(index)}
              className={cn(
                'focus-visible:ring-ring block size-14 overflow-hidden rounded-lg border-2 outline-none focus-visible:ring-2',
                index === selected ? 'border-foreground' : 'border-transparent',
              )}
            >
              <img src={src} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <img
        src={images[selected]}
        alt={`${name}, picture ${selected + 1}`}
        className="bg-muted aspect-square w-full rounded-xl border object-cover"
      />
    </div>
  );
}
