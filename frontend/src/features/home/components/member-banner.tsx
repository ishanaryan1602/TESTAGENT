import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function MemberBanner() {
  return (
    <section
      aria-labelledby="member-heading"
      className="bg-muted flex flex-col items-center gap-3 px-4 py-12 text-center"
    >
      <h2 id="member-heading" className="text-2xl font-bold">
        Become a member
      </h2>
      <p className="max-w-md text-sm">
        Sign up and get 20% off your first purchase. Use the code WELCOME20 at checkout.
      </p>
      <Button render={<Link href="/register" />} nativeButton={false} size="lg">
        Join now
      </Button>
    </section>
  );
}
