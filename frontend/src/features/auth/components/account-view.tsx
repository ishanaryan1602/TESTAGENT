'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { logout } from '../api';
import { useAuthStore } from '../store';

export function AccountView() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);
  const setUser = useAuthStore((state) => state.setUser);

  if (status === 'unknown') return <Skeleton className="h-40 max-w-md" />;

  if (!user) {
    return (
      <div className="max-w-md space-y-6">
        <p>Sign in to see your account.</p>
        <Button
          render={<Link href="/login?next=/account" />}
          nativeButton={false}
          size="lg"
          className="w-full"
        >
          Sign in
        </Button>
      </div>
    );
  }

  async function onSignOut() {
    await logout();
    setUser(null);
    toast('Signed out');
    router.push('/');
    router.refresh();
  }

  return (
    <div className="max-w-md space-y-8">
      <dl className="divide-y border-y">
        <div className="space-y-1 py-4">
          <dt className="text-muted-foreground text-xs uppercase">Name</dt>
          <dd>{user.name}</dd>
        </div>
        <div className="space-y-1 py-4">
          <dt className="text-muted-foreground text-xs uppercase">Email</dt>
          <dd className="break-all">{user.email}</dd>
        </div>
      </dl>
      <Button variant="outline" size="lg" className="w-full" onClick={onSignOut}>
        Sign out
      </Button>
    </div>
  );
}
