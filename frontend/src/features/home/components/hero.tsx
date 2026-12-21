import Link from 'next/link';

interface Banner {
  title: string;
  href: string;
  image: string | undefined;
}

/** Two large pictures side by side, each with its title and a link on top. */
export function Hero({ banners }: { banners: Banner[] }) {
  return (
    <section aria-label="Highlights" className="grid gap-1 md:grid-cols-2">
      {banners.map((banner) => (
        <Link
          key={banner.title}
          href={banner.href}
          className="bg-muted group relative block aspect-[4/5] overflow-hidden md:aspect-[3/4] lg:aspect-[4/5]"
        >
          {banner.image && <img src={banner.image} alt="" className="size-full object-cover" />}
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute inset-x-6 bottom-6 space-y-2 text-white">
            <span className="block text-3xl font-bold md:text-4xl">{banner.title}</span>
            <span className="block text-sm font-medium underline underline-offset-4">Shop now</span>
          </span>
        </Link>
      ))}
    </section>
  );
}
