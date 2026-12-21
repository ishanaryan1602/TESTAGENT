import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">We could not find what you were looking for.</p>
      <Button render={<Link href="/" />} nativeButton={false}>
        Back to the shop
      </Button>
    </section>
  );
}
