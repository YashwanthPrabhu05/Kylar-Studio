import { copy } from '@/config/copy';
import { ActivityTimeline } from '@/features/activity/components/ActivityTimeline';
import { useProjectActivity } from '@/features/activity/hooks';
import { AsyncView } from '@/components/ui/AsyncView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Project } from '../types';

export function ActivityTab({ project }: { project: Project }) {
  const state = useProjectActivity(project.slug);
  return (
    <AsyncView state={state} loading={<Skeleton className="h-64 rounded-panel" />}>
      {(events) => (
        <Panel title={copy.projects.detail.tabs.activity}>
          {events.length ? (
            <ActivityTimeline events={events} />
          ) : (
            <EmptyState title={copy.projects.detail.activityEmpty} />
          )}
        </Panel>
      )}
    </AsyncView>
  );
}
