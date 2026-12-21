'use client';

import { useEffect } from 'react';
import { useCartStore } from '../store';

/** Reads the saved cart from the browser once the page has loaded. Renders nothing. */
export function CartHydrator() {
  useEffect(() => {
    void Promise.resolve(useCartStore.persist.rehydrate()).then(() =>
      useCartStore.setState({ hydrated: true }),
    );
  }, []);

  return null;
}
