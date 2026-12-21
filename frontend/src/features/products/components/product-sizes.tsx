'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

export function ProductSizes({ sizes }: { sizes: readonly string[] }) {
  const [size, setSize] = useState<string>();
  if (sizes.length === 0) return null;

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Size</p>
      <div role="radiogroup" aria-label="Size" className="grid grid-cols-5 gap-2">
        {sizes.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={size === option}
            onClick={() => setSize(option)}
            className={cn(
              'focus-visible:ring-ring h-11 border text-sm outline-none focus-visible:ring-2',
              size === option
                ? 'border-foreground bg-foreground text-background'
                : 'hover:border-foreground',
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
