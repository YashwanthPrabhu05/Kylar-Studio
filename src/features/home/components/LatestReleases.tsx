import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import { useReleases } from '@/features/releases/hooks';
import { formatRelative } from '@/lib/time';
import { AsyncView } from '@/components/ui/AsyncView';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconTile } from '@/components/ui/IconTile';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';

export function LatestReleases() {
  const state = useReleases();
  return (
    <AsyncView state={state} loading={<Skeleton className="h-40 rounded-panel" />}>
      {(releases) => (
        <Panel title={copy.home.releases.title}>
          {releases.length ? (
            <ul>
              {releases.map((release) => (
                <li key={release.id} className="border-t border-line py-2.5 first:border-t-0 first:pt-0 last:pb-0">
                  <Link
                    to={`/projects/${release.projectSlug}`}
                    className="group flex items-center gap-3"
                  >
                    <IconTile icon="package-check" tone="success" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold break-words text-accent group-hover:underline">{release.name}</span>
                      <span className="block text-xs text-fg-muted">
                        {copy.home.releases.meta(release.screenCount, formatRelative(release.publishedAt))}
                      </span>
                    </span>
                    <Badge icon="tag">{release.tag}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title={copy.home.releases.empty} />
          )}
        </Panel>
      )}
    </AsyncView>
  );
}
