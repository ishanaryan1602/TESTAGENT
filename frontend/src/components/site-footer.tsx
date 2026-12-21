import Link from 'next/link';
import { categoryHref } from '@/features/products/categories';

// The links are placeholders: the shop has no such pages yet.
const COLUMNS = [
  { title: 'Corporate info', links: ['Careers', 'About us', 'Sustainability', 'Press'] },
  { title: 'Help', links: ['Customer service', 'My account', 'Delivery', 'Returns', 'Contact'] },
] as const;

const PAYMENTS = ['Cash on delivery', 'Visa', 'Mastercard', 'UPI'] as const;

export function SiteFooter({ categories }: { categories: string[] }) {
  const link = 'uppercase hover:underline';

  return (
    <footer className="bg-background text-foreground mt-16 px-4 pt-10 pb-8 text-sm">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <nav aria-label="Shop" className="space-y-5">
          <p className="font-semibold">Shop</p>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category}>
                <Link href={categoryHref(category)} className={link}>
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="space-y-5">
            <p className="font-semibold">{column.title}</p>
            <ul className="space-y-2">
              {column.links.map((label) => (
                <li key={label}>
                  <Link href="#" className={link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="space-y-5">
          <p className="font-semibold">Become a member</p>
          <p>Join now and get 20% off your first purchase with the code WELCOME20.</p>
          <Link href="/register" className="block uppercase underline">
            Sign up now
          </Link>
        </div>
      </div>

      <p className="text-sale mt-16 text-3xl font-extrabold italic">TESTAGENT</p>
      <p className="mt-10 font-semibold">
        India (₹) <span className="ml-2 font-normal uppercase underline">Change region</span>
      </p>
      <p className="mt-10 text-xs">© {new Date().getFullYear()} TESTAGENT. A demo store.</p>
      <div className="mt-10 space-y-3">
        <p className="font-semibold">Payments</p>
        <ul className="flex flex-wrap gap-2 text-xs">
          {PAYMENTS.map((payment) => (
            <li key={payment} className="border border-white/30 px-3 py-1.5">
              {payment}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
