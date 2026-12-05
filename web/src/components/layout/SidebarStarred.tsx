import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { copy } from '@/config/copy';
import type { SidebarSummaryState } from '@/features/navigation/useSidebarSummary';
import type { StarredProject } from '@/features/navigation/types';
import { Icon } from '@/components/ui/Icon';
import { Skeleton } from '@/components/ui/Skeleton';

const StarredItem = memo(function StarredItem({ project }: { project: StarredProject }) {
  return (
    <li>
      <NavLink
        to={`/projects/${project.slug}`}
        className="flex h-8.5 items-center gap-2.5 rounded-control px-3 text-sm text-fg-muted hover:bg-hover hover:text-fg aria-[current=page]:bg-active aria-[current=page]:text-fg"
      >
        <Icon name="folder" className="size-4.5 text-accent" />
        <span className="min-w-0 flex-1 truncate">{project.name}</span>
        <span
          aria-label={copy.sidebar.openReviewsLabel(project.openReviews)}
          className="inline-flex h-5 min-w-6 items-center justify-center rounded-pill bg-chip px-1.5 text-xs text-fg"
        >
          {project.openReviews}
        </span>
      </NavLink>
    </li>
  );
});

interface SidebarStarredProps {
  summary: SidebarSummaryState;
}

/** Starred projects. Hidden on mobile, where the bottom tab bar has no room. */
export function SidebarStarred({ summary }: SidebarStarredProps) {
  return (
    <section aria-labelledby="starred-heading" className="mt-2.5 hidden border-t border-line md:block">
      <h2
        id="starred-heading"
        className="px-3 pt-3 pb-1.5 text-[11px] leading-4 font-medium tracking-widest text-fg-muted uppercase"
      >
        {copy.navSections.starred}
      </h2>
      {summary.status === 'loading' && (
        <div className="flex flex-col gap-2 px-3" aria-hidden="true">
          <Skeleton className="h-5" />
          <Skeleton className="h-5" />
          <Skeleton className="h-5" />
        </div>
      )}
      {summary.status === 'error' && (
        <p className="px-3 text-fg-muted">
          {copy.sidebar.starredError}{' '}
          <button type="button" onClick={summary.reload} className="text-accent underline">
            {copy.sidebar.retry}
          </button>
        </p>
      )}
      {summary.status === 'success' &&
        (summary.data.starred.length ? (
          <ul>
            {summary.data.starred.map((project) => (
              <StarredItem key={project.id} project={project} />
            ))}
          </ul>
        ) : (
          <p className="px-3 text-fg-muted">{copy.sidebar.starredEmpty}</p>
        ))}
    </section>
  );
}
