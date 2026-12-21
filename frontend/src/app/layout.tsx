import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { MotionProvider } from '@/components/motion-provider';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'TESTAGENT',
  description: 'A small shop app built to be investigated.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-scroll-behavior lets Next.js keep smooth scrolling from jumping during page changes.
    <html lang="en" data-scroll-behavior="smooth" className={cn('font-sans', geist.variable)}>
      <body className="min-h-screen antialiased">
        <MotionProvider>{children}</MotionProvider>
        <Toaster />
      </body>
    </html>
  );
}
