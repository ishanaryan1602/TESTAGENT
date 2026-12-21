import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/features/auth/server';
import { CheckoutForm } from '@/features/orders/components/checkout-form';

export default async function CheckoutPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login?next=/checkout');

  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Checkout</h1>
      <CheckoutForm />
    </section>
  );
}
