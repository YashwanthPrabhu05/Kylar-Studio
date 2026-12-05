import { cn } from '@/lib/cn';

interface SkeletonProps {
  className?: string;
}

/** Shimmering placeholder block. Size it with className. */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-shimmer rounded-md bg-linear-to-r from-skeleton-from via-skeleton-to to-skeleton-from bg-[length:200%_100%]',
        className,
      )}
    />
  );
}
