import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { copy } from '@/config/copy';
import type { Review } from '../types';

const changes = copy.reviews.detail.changes;

/** Lists what each screen in the review changes compared with its previous version. */
export function ReviewChangesTab({ review }: { review: Review }) {
  return (
    <Panel title={changes.title} flush>
      {review.screens.length ? (
        <ul>
          {review.screens.map((screen) => (
            <li key={screen.id} className="border-t border-line px-6 py-3.5 first:border-t-0">
              {screen.version > 1 ? changes.newVersion(screen.name, screen.version) : changes.newScreen(screen.name)}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={changes.empty} description={changes.emptyBody} />
      )}
    </Panel>
  );
}
