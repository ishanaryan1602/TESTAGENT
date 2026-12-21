'use client';

import { useEffect } from 'react';
import { useAuthStore } from '../store';
import type { AuthUser } from '../types';

/** Gives the browser store the user that the server found from the cookie. Renders nothing. */
export function AuthHydrator({ user }: { user: AuthUser | null }) {
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    setUser(user);
  }, [user, setUser]);

  return null;
}
