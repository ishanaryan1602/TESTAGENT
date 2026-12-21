import { Skeleton } from '@/components/ui/skeleton';
import { ProductGridSkeleton } from '@/features/products/components/product-grid-skeleton';

export default function Loading() {
  return (
    <div className="space-y-12" aria-hidden>
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="min-h-80 rounded-2xl lg:col-span-2" />
        <Skeleton className="min-h-80 rounded-2xl" />
      </div>
      <ProductGridSkeleton />
    </div>
  );
}
