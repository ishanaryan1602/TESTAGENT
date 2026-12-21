import Link from 'next/link';

interface Banner {
  title: string;
  href: string;
  image: string | undefined;
}

/** Two large pictures side by side, each with its title and a link on top. */
export function Hero({ banners }: { banners: Banner[] }) {
  return (
    <section aria-label="Highlights" className="grid gap-1">
      {banners.map((banner) => (
        <Link
          key={banner.title}
          href={banner.href}
          className="bg-muted group relative block h-[70vh] overflow-hidden first:min-h-[28rem] last:h-[45vh]"
        >
          {banner.image && <img src={banner.image} alt="" className="size-full object-cover" />}
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute inset-x-6 bottom-8 max-w-xl space-y-3 text-white md:inset-x-12">
            <span className="block text-4xl font-bold md:text-6xl">{banner.title}</span>
            <span className="bg-background text-foreground inline-block px-6 py-3 text-sm font-medium">
              Shop now
            </span>
          </span>
        </Link>
      ))}
    </section>
  );
}
