import Link from 'next/link';

interface Tile {
  title: string;
  href: string;
  image: string | undefined;
}

/** Two pictures side by side across the page. */
export function DuoBanner({ tiles }: { tiles: [Tile, Tile] }) {
  return (
    <section aria-label="Categories" className="grid gap-1 md:grid-cols-2">
      {tiles.map((tile) => (
        <Link
          key={tile.title}
          href={tile.href}
          className="bg-muted relative block h-[60vh] min-h-80"
        >
          {tile.image && (
            <img src={tile.image} alt="" loading="lazy" className="size-full object-cover" />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute inset-x-4 bottom-6 space-y-2 text-white md:inset-x-6">
            <span className="block text-3xl font-bold uppercase md:text-4xl">{tile.title}</span>
            <span className="block text-sm uppercase underline underline-offset-4">Shop now</span>
          </span>
        </Link>
      ))}
    </section>
  );
}
