import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { copy } from '@/config/copy';
import type { Review } from '../types';

export function ReviewScreensTab({ review }: { review: Review }) {
  return (
    <Panel title={copy.reviews.detail.sidebar.screens} flush>
      {review.screens.length ? (
        <ul>
          {review.screens.map((screen) => (
            <li key={screen.id} className="flex items-center justify-between gap-3 border-t border-line px-6 py-3.5 first:border-t-0">
              <span className="font-semibold">{screen.name}</span>
              <span className="text-xs text-fg-muted">{copy.projects.detail.version(screen.version)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={copy.reviews.detail.screensEmpty} />
      )}
    </Panel>
  );
}
