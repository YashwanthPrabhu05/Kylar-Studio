import { copy } from '@/config/copy';
import { AsyncView } from '@/components/ui/AsyncView';
import { Count } from '@/components/ui/Count';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';
import { useProjectScreens } from '../hooks';
import type { Project } from '../types';
import { ScreenRow } from './ScreenRow';

export function ScreensTab({ project }: { project: Project }) {
  const state = useProjectScreens(project.id);
  return (
    <AsyncView state={state} loading={<Skeleton className="h-64 rounded-panel" />}>
      {(screens) => (
        <Panel title={copy.projects.detail.tabs.screens} action={<Count value={screens.length} />} flush>
          {screens.length ? (
            <ul>
              {screens.map((screen) => (
                <ScreenRow key={screen.id} screen={screen} />
              ))}
            </ul>
          ) : (
            <EmptyState title={copy.projects.detail.screensEmptyTitle} description={copy.projects.detail.screensEmptyBody} />
          )}
        </Panel>
      )}
    </AsyncView>
  );
}
