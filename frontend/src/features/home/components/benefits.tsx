import { ASSURANCES } from '@/features/products/assurances';

export function Benefits() {
  return (
    <ul className="grid gap-4 rounded-2xl border p-6 sm:grid-cols-3">
      {ASSURANCES.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-center gap-4">
          <span className="bg-muted flex size-12 shrink-0 items-center justify-center rounded-full">
            <Icon className="size-6" aria-hidden />
          </span>
          <span>
            <span className="block font-medium">{title}</span>
            <span className="text-muted-foreground text-sm">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
