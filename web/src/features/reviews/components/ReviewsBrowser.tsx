import { useMemo } from 'react';
import { AsyncView } from '@/components/ui/AsyncView';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { TabPanel } from '@/components/ui/TabPanel';
import { Tabs } from '@/components/ui/Tabs';
import { copy } from '@/config/copy';
import { labelNames } from '@/config/labels';
import { useSession } from '@/features/session/useSession';
import { useUrlFilters } from '@/hooks/useUrlFilters';
import { defaultReviewFilters, filterReviews, reviewStatuses, reviewTabs, visibleReviews, type ReviewFilters } from '../filters';
import { useReviews } from '../hooks';
import { ReviewFilterBar } from './ReviewFilterBar';
import { ReviewList } from './ReviewList';
import { ReviewListSkeleton } from './ReviewListSkeleton';

const ID_PREFIX = 'reviews';
const tabItems = reviewTabs.map((id) => ({ id, label: copy.reviews.tabs[id] }));

/** Allowed values per key, so a hand-edited URL falls back to the default. */
const allowed = { tab: reviewTabs, status: ['all', ...reviewStatuses], label: ['all', ...labelNames] } as const;

/** The Reviews page body: tabs, filters and the list. */
export function ReviewsBrowser() {
  const state = useReviews();
  const { role, actorId } = useSession();
  const { filters, update, clear, isFiltered } = useUrlFilters<ReviewFilters>(defaultReviewFilters, allowed, ['tab']);
  const visible = useMemo(() => (state.status === 'success' ? visibleReviews(state.data, role) : []), [state, role]);
  const projects = useMemo(() => [...new Set(visible.map((item) => item.projectSlug))].sort(), [visible]);

  return (
    <>
      <Tabs
        label={copy.reviews.viewsLabel}
        items={tabItems}
        value={filters.tab}
        onChange={(tab) => update({ tab: tab as ReviewFilters['tab'] })}
        idPrefix={ID_PREFIX}
      />
      <ReviewFilterBar filters={filters} projects={projects} onChange={update} />
      <TabPanel idPrefix={ID_PREFIX} tab={filters.tab}>
        <div aria-live="polite">
          <AsyncView state={state} loading={<ReviewListSkeleton />}>
            {() => {
              const shown = filterReviews(visible, filters, actorId);
              return (
                <Panel
                  flush
                  title={copy.reviews.title}
                  action={<span className="text-xs text-fg-muted">{copy.reviews.count(shown.length)}</span>}
                >
                  {shown.length ? (
                    <ReviewList reviews={shown} showProject />
                  ) : (
                    <EmptyState title={copy.reviews.emptyTitle[filters.tab]} description={copy.reviews.emptyBody}>
                      {isFiltered && <Button onClick={clear}>{copy.projects.clearFilters}</Button>}
                    </EmptyState>
                  )}
                </Panel>
              );
            }}
          </AsyncView>
        </div>
      </TabPanel>
    </>
  );
}
