import Link from 'next/link';
import { Button } from '@/components/ui/button';

const BENEFITS = [
  '20% off your first purchase with the code WELCOME20',
  'Free delivery on orders above ₹999',
  'Easy returns within 7 days',
] as const;

/** Sits beside the sign-in form and invites new customers to register. */
export function MemberPanel() {
  return (
    <aside className="bg-muted space-y-4 p-8">
      <h2 className="text-2xl font-bold">Become a member</h2>
      <ul className="list-disc space-y-2 pl-5 text-sm">
        {BENEFITS.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
      <Button
        render={<Link href="/register" />}
        nativeButton={false}
        variant="outline"
        size="lg"
        className="w-full"
      >
        Become a member
      </Button>
    </aside>
  );
}
