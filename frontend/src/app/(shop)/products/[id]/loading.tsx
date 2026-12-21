import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="grid gap-8 lg:grid-cols-[3fr_2fr]" aria-hidden>
      <Skeleton className="aspect-[1.27] w-full " />
      <div className="space-y-4 ">
        <Skeleton className="h-9 w-2/3" />
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  );
}
