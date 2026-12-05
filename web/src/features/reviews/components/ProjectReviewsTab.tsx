import { useMemo } from 'react';
import { AsyncView } from '@/components/ui/AsyncView';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { SearchInput } from '@/components/ui/SearchInput';
import { Segmented } from '@/components/ui/Segmented';
import { Select } from '@/components/ui/Select';
import { copy } from '@/config/copy';
import type { Project } from '@/features/projects/types';
import { PermissionLink } from '@/features/session/components/PermissionLink';
import { useToast } from '@/hooks/useToast';
import { useDebouncedField } from '@/hooks/useDebouncedField';
import { useUrlFilters } from '@/hooks/useUrlFilters';
import { canClose, canView } from '../access';
import {
  defaultProjectReviewFilters,
  filterProjectReviews,
  isOpenReview,
  type ProjectReviewFilters,
  type ProjectReviewSort,
  type ProjectReviewState,
} from '../filters';
import { useActor, useProjectReviews, useReviewActions } from '../hooks';
import type { Review } from '../types';
import { ReviewList } from './ReviewList';
import { ReviewListSkeleton } from './ReviewListSkeleton';

const allowed = { state: ['open', 'closed'], sort: ['new', 'old', 'talk'] } as const;
const sortOptions = (Object.keys(copy.reviews.project.sort) as ProjectReviewSort[]).map((value) => ({
  value,
  label: copy.reviews.project.sort[value],
}));

/** The Reviews tab of a project page. */
export function ProjectReviewsTab({ project }: { project: Project }) {
  const state = useProjectReviews(project.slug);
  const actor = useActor();
  const actions = useReviewActions();
  const toast = useToast();
  const { filters, update } = useUrlFilters<ProjectReviewFilters>(defaultProjectReviewFilters, allowed);
  const [query, setQuery] = useDebouncedField(filters.q, (q) => update({ q }));

  const visible = useMemo(() => (state.status === 'success' ? state.data.filter((item) => canView(actor, item)) : []), [state, actor]);
  const openCount = visible.filter(isOpenReview).length;
  const shown = filterProjectReviews(visible, filters);

  const toggle = async (review: Review) => {
    const closing = review.status !== 'closed';
    await actions.setStatus(review.id, closing ? 'closed' : 'open');
    toast({ message: closing ? copy.reviews.toasts.closed : copy.reviews.toasts.reopened });
  };

  const rowAction = (review: Review) =>
    canClose(actor, review) ? (
      <Button size="sm" onClick={() => toggle(review)}>
        {review.status === 'closed' ? copy.reviews.project.reopen : copy.reviews.project.close}
      </Button>
    ) : null;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Segmented<ProjectReviewState>
          label={copy.reviews.project.stateLabel}
          value={filters.state}
          onChange={(value) => update({ state: value })}
          options={[
            { value: 'open', label: `${copy.reviews.project.open} ${openCount}` },
            { value: 'closed', label: `${copy.reviews.project.closed} ${visible.length - openCount}` },
          ]}
        />
        <SearchInput
          label={copy.reviews.searchLabel}
          placeholder={copy.reviews.searchPlaceholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          wrapperClassName="flex-1 basis-60 max-w-90"
        />
        <Select
          aria-label={copy.reviews.project.sortLabel}
          options={sortOptions}
          value={filters.sort}
          onChange={(event) => update({ sort: event.target.value as ProjectReviewSort })}
        />
        <span className="ml-auto">
          <PermissionLink permission="submit_review" to={`/projects/${project.slug}/reviews/new`} icon="plus">
            {copy.reviews.newReview}
          </PermissionLink>
        </span>
      </div>
      <div aria-live="polite">
        <AsyncView state={state} loading={<ReviewListSkeleton />}>
          {() => (
            <Panel flush>
              {shown.length ? (
                <ReviewList reviews={shown} rowAction={rowAction} />
              ) : (
                <EmptyState
                  title={filters.state === 'open' ? copy.reviews.project.emptyOpen : copy.reviews.project.emptyClosed}
                  description={copy.reviews.project.emptyBody}
                />
              )}
            </Panel>
          )}
        </AsyncView>
      </div>
    </>
  );
}
