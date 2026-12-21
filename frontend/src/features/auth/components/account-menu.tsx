'use client';

import { User } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuthStore } from '../store';

/** The navbar icon. It opens the account page, or the sign in page when nobody is signed in. */
export function AccountMenu() {
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);

  if (status === 'unknown') return <Skeleton className="size-8" />;

  return (
    <Button
      render={<Link href={user ? '/account' : '/login'} />}
      nativeButton={false}
      variant="ghost"
      size="icon"
      aria-label={user ? `Account of ${user.name}` : 'Sign in'}
    >
      <User />
    </Button>
  );
}
