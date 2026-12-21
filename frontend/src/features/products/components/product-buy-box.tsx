import { MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { Product } from '../types';
import { ProductPurchase } from './product-purchase';

// The same for every product, so it is written here and not stored.
const FACTS = [
  { label: 'Ships from', value: 'TESTAGENT' },
  { label: 'Sold by', value: 'Linden & Co.' },
  { label: 'Returns', value: 'Free within 7 days' },
  { label: 'Warranty', value: '1 year' },
] as const;

/** The box beside the details with the price, delivery and the buy buttons. */
export function ProductBuyBox({ product }: { product: Product }) {
  return (
    <Card className="lg:sticky lg:top-24">
      <CardContent className="space-y-4">
        <p className="text-2xl font-semibold">{product.priceLabel}</p>
        <div className="space-y-1 text-sm">
          <p>
            <span className="font-medium">Free delivery</span> in 3 to 5 working days
          </p>
          <p className="text-muted-foreground flex items-center gap-1">
            <MapPin className="size-4" aria-hidden /> Delivering across India
          </p>
        </div>
        <p className="text-lg font-medium text-green-700">In stock</p>
        <ProductPurchase product={product} />
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          {FACTS.map((fact) => (
            <div key={fact.label} className="contents">
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
