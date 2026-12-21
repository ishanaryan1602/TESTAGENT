import { RotateCcw, ShieldCheck, Truck } from 'lucide-react';

// The same for every product, so it lives here and not in the database.
const ASSURANCES = [
  { icon: Truck, title: 'Free delivery', text: 'On orders above ₹999' },
  { icon: RotateCcw, title: 'Easy returns', text: 'Within 7 days' },
  { icon: ShieldCheck, title: '1 year warranty', text: 'On every product' },
] as const;

export function ProductAssurances() {
  return (
    <ul className="grid gap-2 2xl:grid-cols-3">
      {ASSURANCES.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-start gap-3 rounded-lg border p-3">
          <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
          <span className="text-sm">
            <span className="block font-medium">{title}</span>
            <span className="text-muted-foreground">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
