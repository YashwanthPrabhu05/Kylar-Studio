import { Skeleton } from '@/components/ui/Skeleton';

export function ReviewListSkeleton() {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-3 rounded-panel border border-line bg-surface p-6">
      <Skeleton className="h-5 w-1/2" />
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-5 w-1/3" />
    </div>
  );
}
