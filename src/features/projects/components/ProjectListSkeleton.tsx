import { Skeleton } from '@/components/ui/Skeleton';

export function ProjectListSkeleton() {
  return (
    <div role="status" aria-busy="true" className="grid gap-4 md:grid-cols-2">
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} className="h-56 rounded-card" />
      ))}
    </div>
  );
}
