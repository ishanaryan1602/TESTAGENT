import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Hero({ heroImage }: { heroImage: string | undefined }) {
  return (
    <section aria-label="Offers" className="grid gap-4 lg:grid-cols-3">
      <div className="bg-promo text-promo-foreground relative flex min-h-80 flex-col justify-between gap-6 overflow-hidden rounded-2xl p-8 lg:col-span-2">
        <div className="relative z-10 max-w-md space-y-3">
          <p className="text-sm font-medium tracking-wide uppercase">Welcome offer</p>
          <h1 className="text-4xl leading-tight font-extrabold md:text-5xl">
            Enjoy 20% off your first purchase
          </h1>
          <p>
            Use code{' '}
            <span className="rounded bg-black/10 px-1.5 py-0.5 font-mono font-semibold">
              WELCOME20
            </span>{' '}
            at checkout.
          </p>
        </div>
        <Button
          render={<Link href="#products" />}
          nativeButton={false}
          size="lg"
          className="relative z-10 w-fit"
        >
          Shop now
        </Button>
        {heroImage && (
          <img
            src={heroImage}
            alt=""
            className="absolute inset-y-0 right-0 hidden h-full w-2/5 rounded-l-[3rem] object-cover md:block"
          />
        )}
      </div>
      <div className="bg-primary text-primary-foreground flex min-h-80 flex-col justify-between gap-6 rounded-2xl p-8">
        <div className="space-y-3">
          <p className="text-sm font-medium tracking-wide uppercase opacity-80">Free delivery</p>
          <h2 className="text-3xl leading-tight font-bold">On every order above ₹999</h2>
          <p className="opacity-80">
            Delivered in 3 to 5 working days, with easy returns within 7 days.
          </p>
        </div>
        <Button
          render={<Link href="#new" />}
          nativeButton={false}
          variant="secondary"
          className="w-fit"
        >
          See new arrivals
        </Button>
      </div>
    </section>
  );
}
