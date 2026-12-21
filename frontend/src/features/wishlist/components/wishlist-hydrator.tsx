'use client';

import { useEffect } from 'react';
import { useWishlistStore } from '../store';

/** Reads the saved favourites from the browser once the page has loaded. Renders nothing. */
export function WishlistHydrator() {
  useEffect(() => {
    void Promise.resolve(useWishlistStore.persist.rehydrate()).then(() =>
      useWishlistStore.setState({ hydrated: true }),
    );
  }, []);

  return null;
}
