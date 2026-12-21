import { ASSURANCES } from '../assurances';

export function ProductAssurances() {
  return (
    <ul className="grid gap-2">
      {ASSURANCES.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-start gap-3">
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
