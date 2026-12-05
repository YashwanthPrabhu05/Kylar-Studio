import { Link } from 'react-router-dom';
import { AsyncView } from '@/components/ui/AsyncView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { Pill } from '@/components/ui/Pill';
import { Skeleton } from '@/components/ui/Skeleton';
import { copy } from '@/config/copy';
import { formatRelative } from '@/lib/time';
import { useReleases } from '../hooks';

export function ReleasesList() {
  const state = useReleases();
  return (
    <AsyncView state={state} loading={<Skeleton className="h-40 rounded-panel" />}>
      {(releases) => (
        <Panel flush>
          {releases.length ? (
            <ul>
              {releases.map((release) => (
                <li key={release.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line px-6 py-4 first:border-t-0">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{release.name}</span>
                    <Pill tone="violet">{release.tag}</Pill>
                  </span>
                  <span className="text-xs text-fg-muted">
                    <Link to={`/projects/${release.projectSlug}`} className="hover:underline">
                      {release.projectSlug}
                    </Link>{' '}
                    · {copy.releases.screens(release.screenCount)} · {copy.releases.published(formatRelative(release.publishedAt))}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title={copy.releases.emptyTitle} description={copy.releases.emptyBody} />
          )}
        </Panel>
      )}
    </AsyncView>
  );
}
