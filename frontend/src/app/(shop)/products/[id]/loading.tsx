import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]" aria-hidden>
      <div className="grid grid-cols-2 gap-1">
        <Skeleton className="aspect-[3/4]" />
        <Skeleton className="aspect-[3/4]" />
      </div>
      <div className="max-w-md space-y-4">
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}
