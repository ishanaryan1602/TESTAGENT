import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { MotionProvider } from '@/components/motion-provider';
import { Toaster } from '@/components/ui/sonner';
import { AuthHydrator } from '@/features/auth/components/auth-hydrator';
import { getCurrentUser } from '@/features/auth/server';
import { CartHydrator } from '@/features/cart/components/cart-hydrator';
import { WishlistHydrator } from '@/features/wishlist/components/wishlist-hydrator';
import { cn } from '@/lib/utils';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'TESTAGENT',
  description: 'A small shop app built to be investigated.',
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const user = await getCurrentUser();

  return (
    // data-scroll-behavior lets Next.js keep smooth scrolling from jumping during page changes.
    <html lang="en" data-scroll-behavior="smooth" className={cn('font-sans', geist.variable)}>
      <body className="min-h-screen antialiased">
        <MotionProvider>
          <AuthHydrator user={user} />
          <CartHydrator />
          <WishlistHydrator />
          {children}
        </MotionProvider>
        <Toaster />
      </body>
    </html>
  );
}
