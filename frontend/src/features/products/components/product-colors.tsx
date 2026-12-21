'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { ProductColor } from '../types';

export function ProductColors({ colors }: { colors: ProductColor[] }) {
  // The cart has no variants yet, so the colour is only for looking at.
  const [color, setColor] = useState(colors[0]?.name);
  if (colors.length === 0) return null;

  return (
    <div className="space-y-3">
      <p className="text-sm">
        <span className="font-medium">Color:</span>{' '}
        <span className="text-muted-foreground">{color}</span>
      </p>
      <div role="radiogroup" aria-label="Color" className="flex gap-3">
        {colors.map((option) => (
          <button
            key={option.name}
            type="button"
            role="radio"
            aria-checked={color === option.name}
            aria-label={option.name}
            onClick={() => setColor(option.name)}
            className={cn(
              'focus-visible:ring-ring size-8 rounded-full border-2 border-transparent p-0.5 transition-colors outline-none focus-visible:ring-2',
              color === option.name && 'border-foreground',
            )}
          >
            <span
              className="block size-full rounded-full ring-1 ring-black/10"
              style={{ backgroundColor: option.hex }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
