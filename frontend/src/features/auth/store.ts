import { create } from 'zustand';
import type { AuthUser } from './types';

interface AuthState {
  user: AuthUser | null;
  /** "unknown" until the server's answer reaches the browser, so the navbar shows a skeleton and not a wrong button. */
  status: 'unknown' | 'ready';
  setUser: (user: AuthUser | null) => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  status: 'unknown',
  setUser: (user) => set({ user, status: 'ready' }),
}));
