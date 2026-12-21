import Link from 'next/link';

// The links are placeholders: the shop has no such pages yet.
const COLUMNS = [
  { title: 'Shop', links: ['New arrivals', 'Featured', 'All products'] },
  { title: 'Help', links: ['Delivery', 'Returns', 'Contact us'] },
  { title: 'Company', links: ['About', 'Careers', 'Privacy'] },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="grid gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <p className="text-lg font-semibold">TESTAGENT</p>
          <p className="text-muted-foreground max-w-xs text-sm">
            A small shop for everyday things, delivered to your door.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="space-y-3">
            <p className="font-medium">{column.title}</p>
            <ul className="space-y-2 text-sm">
              {column.links.map((label) => (
                <li key={label}>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="text-muted-foreground border-t px-4 py-4 text-sm">
        © {new Date().getFullYear()} TESTAGENT. A demo store.
      </div>
    </footer>
  );
}
