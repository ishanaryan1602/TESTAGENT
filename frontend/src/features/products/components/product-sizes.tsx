'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

export function ProductSizes({ sizes }: { sizes: readonly string[] }) {
  const [size, setSize] = useState<string>();
  if (sizes.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* The cells share their borders: the grid draws the left and top, each cell the right and bottom. */}
      <div
        role="radiogroup"
        aria-label="Size"
        className="grid grid-cols-5 border-t border-l border-white/30"
      >
        {sizes.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={size === option}
            onClick={() => setSize(option)}
            className={cn(
              'focus-visible:ring-ring h-14 border-r border-b border-white/30 outline-none focus-visible:ring-2',
              size === option ? 'bg-foreground text-background' : 'hover:bg-foreground/10',
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="text-right uppercase underline underline-offset-4">Size guide</p>
    </div>
  );
}
