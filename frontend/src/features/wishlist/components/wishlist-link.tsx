'use client';

import { Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useWishlistStore } from '../store';

export function WishlistLink() {
  const count = useWishlistStore((state) => (state.hydrated ? state.ids.length : 0));

  return (
    <Button
      render={<Link href="/favourites" />}
      nativeButton={false}
      variant="ghost"
      size="icon"
      aria-label={count > 0 ? `Favourites, ${count} saved` : 'Favourites'}
    >
      <Heart />
    </Button>
  );
}
