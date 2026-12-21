import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="grid gap-8 md:grid-cols-2" aria-hidden>
      <Skeleton className="aspect-[1.27] w-full md:order-2" />
      <div className="space-y-4 md:order-1">
        <Skeleton className="h-9 w-2/3" />
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  );
}
