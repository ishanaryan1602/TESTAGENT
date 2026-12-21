import Link from 'next/link';

// The links are placeholders: the shop has no such pages yet.
const COLUMNS = [
  { title: 'Shop', links: ['New arrivals', 'Sale', 'All products'] },
  { title: 'Corporate info', links: ['About us', 'Careers', 'Sustainability'] },
  { title: 'Help', links: ['Customer service', 'Delivery', 'Returns', 'Contact us'] },
] as const;

export function SiteFooter() {
  return (
    <footer className="dark bg-background text-foreground mt-16 text-sm">
      <div className="grid gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="space-y-3">
            <p className="font-semibold uppercase">{column.title}</p>
            <ul className="space-y-2">
              {column.links.map((label) => (
                <li key={label}>
                  <Link href="#" className="hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="space-y-3">
          <p className="font-semibold uppercase">Become a member</p>
          <p className="text-muted-foreground">
            Join us and get 20% off your first purchase with the code WELCOME20.
          </p>
          <Link href="/register" className="block font-medium underline">
            Sign up
          </Link>
        </div>
      </div>
      <div className="text-foreground/60 flex flex-wrap justify-between gap-2 border-t border-white/15 px-4 py-4 text-xs">
        <span>India (₹)</span>
        <span>© {new Date().getFullYear()} TESTAGENT. A demo store.</span>
      </div>
    </footer>
  );
}
