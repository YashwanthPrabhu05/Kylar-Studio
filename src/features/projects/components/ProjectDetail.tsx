import type { ReactNode } from 'react';
import { AsyncView } from '@/components/ui/AsyncView';
import { Skeleton } from '@/components/ui/Skeleton';
import { TabPanel } from '@/components/ui/TabPanel';
import { Tabs } from '@/components/ui/Tabs';
import { copy } from '@/config/copy';
import NotFoundPage from '@/pages/NotFoundPage';
import { useProject } from '../hooks';
import { useStarToggle } from '../useStarToggle';
import type { Project } from '../types';
import { ProjectHeader } from './ProjectHeader';

export interface ProjectTab {
  id: string;
  label: string;
  render: (project: Project) => ReactNode;
}

interface ProjectDetailProps {
  slug: string;
  /** Id of the active tab; an unknown id shows "not found". */
  tab: string;
  tabs: readonly ProjectTab[];
  onTabChange: (tabId: string) => void;
}

const ID_PREFIX = 'project';

function DetailSkeleton() {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-4">
      <Skeleton className="h-10 w-72" />
      <Skeleton className="h-5 w-96 max-w-full" />
      <Skeleton className="mt-4 h-72 rounded-panel" />
    </div>
  );
}

export function ProjectDetail({ slug, tab, tabs, onTabChange }: ProjectDetailProps) {
  const state = useProject(slug);
  const toggleStar = useStarToggle();
  const active = tabs.find((item) => item.id === tab);

  return (
    <AsyncView state={state} loading={<DetailSkeleton />}>
      {(project) =>
        !project || !active ? (
          <NotFoundPage />
        ) : (
          <>
            <ProjectHeader project={project} onToggleStar={toggleStar} />
            <div className="my-5">
              <Tabs
                label={copy.projects.detail.tabsLabel}
                items={tabs.map(({ id, label }) => ({ id, label }))}
                value={active.id}
                onChange={onTabChange}
                idPrefix={ID_PREFIX}
              />
            </div>
            <TabPanel idPrefix={ID_PREFIX} tab={active.id}>
              {active.render(project)}
            </TabPanel>
          </>
        )
      }
    </AsyncView>
  );
}
