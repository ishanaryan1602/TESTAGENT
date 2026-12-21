import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Banner {
  title: string;
  caption: string;
  href: string;
  image: string | undefined;
}

/** Full-width pictures, each with a black bar under it, like the rest of the dark header. */
export function Hero({ banners }: { banners: Banner[] }) {
  return (
    <section aria-label="Highlights">
      {banners.map((banner) => (
        <Link key={banner.title} href={banner.href} className="group block">
          <div className="bg-muted relative h-[75vh] min-h-96 overflow-hidden">
            {banner.image && (
              <img src={banner.image} alt="" className="size-full object-cover object-top" />
            )}
            <span className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-5xl leading-none font-extrabold text-white uppercase drop-shadow md:inset-x-10 md:text-8xl">
              {banner.title}
            </span>
          </div>
          <div className="dark bg-background text-foreground flex items-center justify-between gap-4 px-4 py-5 md:px-6">
            <span className="space-y-1">
              <span className="block text-sm font-medium uppercase">{banner.caption}</span>
              <span className="text-foreground/60 block text-xs">
                T&amp;C apply. Offer may vary.
              </span>
            </span>
            <ArrowRight
              className="size-6 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </div>
        </Link>
      ))}
    </section>
  );
}
