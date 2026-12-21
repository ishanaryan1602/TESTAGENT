import Link from 'next/link';
import { AccountMenu } from '@/features/auth/components/account-menu';
import { CartSheet } from '@/features/cart/components/cart-sheet';

export function Navbar() {
  return (
    <header className="border-b">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="font-semibold">
          TESTAGENT
        </Link>
        <div className="flex items-center gap-2">
          <CartSheet />
          <AccountMenu />
        </div>
      </nav>
    </header>
  );
}
