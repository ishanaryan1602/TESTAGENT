'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';
import { SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { LogIn, User } from 'lucide-react';
import { logout } from '../api';
import { useAuthStore } from '../store';

export function AccountMenu() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);
  const setUser = useAuthStore((state) => state.setUser);

  if (status === 'unknown') return <Skeleton className="h-8 w-full" />;

  if (!user) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton render={<Link href="/login" />}>
          <LogIn />
          <span>Sign in</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  async function onSignOut() {
    await logout();
    setUser(null);
    toast('Signed out');
    router.refresh();
  }

  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger render={<SidebarMenuButton />}>
          <User />
          <span>{user.name}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="truncate">{user.email}</DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onSignOut}>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  );
}
