import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { ProductSection } from '../types';

export function ProductSections({ sections }: { sections: ProductSection[] }) {
  if (sections.length === 0) return null;

  return (
    <Accordion defaultValue={sections.slice(0, 1).map((section) => section.title)}>
      {sections.map((section) => (
        <AccordionItem key={section.title} value={section.title}>
          <AccordionTrigger>{section.title}</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <p className="text-muted-foreground leading-7">{section.description}</p>
            {section.rows.length > 0 && (
              <dl>
                {section.rows.map((row) => (
                  <div
                    key={row.label}
                    className="odd:bg-muted grid grid-cols-2 gap-4 px-4 py-3 text-sm"
                  >
                    <dt className="font-medium">{row.label}</dt>
                    <dd className="text-muted-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
