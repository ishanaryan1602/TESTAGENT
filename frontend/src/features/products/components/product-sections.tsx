import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ProductSection } from '../types';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    // A native details element opens and closes without any JavaScript.
    <details className="group border-b border-white/15 py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium uppercase [&::-webkit-details-marker]:hidden">
        {title}
        <Plus className="size-5 transition-transform group-open:rotate-45" aria-hidden />
      </summary>
      <div className="space-y-4 pt-4 text-sm leading-6">{children}</div>
    </details>
  );
}

interface ProductSectionsProps {
  description: string;
  highlights: string[];
  sections: ProductSection[];
}

export function ProductSections({ description, highlights, sections }: ProductSectionsProps) {
  return (
    <div className="border-t border-white/15">
      <Section title="Description & fit">
        <p>{description}</p>
        {highlights.length > 0 && (
          <ul className="list-disc space-y-1 pl-5">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
      </Section>
      {sections.map((section) => (
        <Section key={section.title} title={section.title}>
          <p className="text-foreground/70">{section.description}</p>
          {section.rows.length > 0 && (
            <dl>
              {section.rows.map((row) => (
                <div key={row.label} className="grid grid-cols-2 gap-4 py-1.5">
                  <dt className="font-medium">{row.label}</dt>
                  <dd className="text-foreground/70">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Section>
      ))}
    </div>
  );
}
