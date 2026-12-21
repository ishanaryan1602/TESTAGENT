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
      <p>
        <span className="uppercase">Colour:</span> {color}
      </p>
      {/* The cells share their borders: the grid draws the left and top, each cell the right and bottom. */}
      <div
        role="radiogroup"
        aria-label="Colour"
        className="grid grid-cols-5 border-t border-l border-white/30"
      >
        {colors.map((option) => (
          <button
            key={option.name}
            type="button"
            role="radio"
            aria-checked={color === option.name}
            aria-label={option.name}
            onClick={() => setColor(option.name)}
            className={cn(
              'focus-visible:ring-ring aspect-[2/3] border-r border-b border-white/30 p-2 outline-none focus-visible:ring-2',
              color === option.name && 'ring-foreground ring-2 ring-inset',
            )}
          >
            <span className="block size-full" style={{ backgroundColor: option.hex }} />
          </button>
        ))}
      </div>
    </div>
  );
}
