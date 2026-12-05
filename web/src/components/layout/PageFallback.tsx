import { copy } from '@/config/copy';
import { Skeleton } from '@/components/ui/Skeleton';

/** Shown while a lazy-loaded page chunk downloads. */
export function PageFallback() {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{copy.app.loadingPage}</span>
      <Skeleton className="h-10 w-72" />
      <Skeleton className="mt-3 h-5 w-96 max-w-full" />
      <Skeleton className="mt-8 h-64 w-full rounded-panel" />
    </div>
  );
}
