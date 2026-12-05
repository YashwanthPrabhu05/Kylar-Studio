import { copy } from '@/config/copy';
import { ActivityTimeline } from '@/features/activity/components/ActivityTimeline';
import { useActivity } from '@/features/activity/hooks';
import { AsyncView } from '@/components/ui/AsyncView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';

const FEED_LIMIT = 6;

export function RecentActivity() {
  const state = useActivity();
  return (
    <AsyncView state={state} loading={<Skeleton className="h-72 rounded-panel" />}>
      {(events) => (
        <Panel title={copy.home.activity.title}>
          {events.length ? (
            <ActivityTimeline events={events.slice(0, FEED_LIMIT)} />
          ) : (
            <EmptyState title={copy.home.activity.empty} />
          )}
        </Panel>
      )}
    </AsyncView>
  );
}
