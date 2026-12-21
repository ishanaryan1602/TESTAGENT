'use client';

import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useWishlistStore } from '../store';

export function WishlistButton({
  productId,
  name,
  className,
}: {
  productId: string;
  name: string;
  className?: string;
}) {
  const saved = useWishlistStore((state) => state.hydrated && state.ids.includes(productId));
  const toggle = useWishlistStore((state) => state.toggle);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from favourites` : `Add ${name} to favourites`}
      onClick={() => toggle(productId)}
      className={cn('focus-visible:ring-ring p-2 outline-none focus-visible:ring-2', className)}
    >
      <Heart className={cn('size-5', saved && 'fill-current')} aria-hidden />
    </button>
  );
}
