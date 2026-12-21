import { Skeleton } from '@/components/ui/skeleton';

export function ProductGridSkeleton() {
  return (
    <div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
      aria-hidden
    >
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-72 w-full" />
      ))}
    </div>
  );
}
