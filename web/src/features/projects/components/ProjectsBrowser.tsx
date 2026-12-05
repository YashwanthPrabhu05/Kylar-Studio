import { copy } from '@/config/copy';
import { AsyncView } from '@/components/ui/AsyncView';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { filterProjects } from '../filters';
import { useProjects } from '../hooks';
import { useProjectFilters } from '../useProjectFilters';
import { useStarToggle } from '../useStarToggle';
import { ProjectFilterBar } from './ProjectFilterBar';
import { ProjectList } from './ProjectList';
import { ProjectListSkeleton } from './ProjectListSkeleton';

/** The Projects page body: filters plus the grid or list. */
export function ProjectsBrowser() {
  const state = useProjects();
  const { filters, update, clear, isFiltered } = useProjectFilters();
  const toggleStar = useStarToggle();

  return (
    <>
      <ProjectFilterBar filters={filters} onChange={update} />
      <div aria-live="polite">
        <AsyncView state={state} loading={<ProjectListSkeleton />}>
          {(projects) => {
            const visible = filterProjects(projects, filters);
            if (!visible.length) {
              return (
                <Panel>
                  <EmptyState title={copy.projects.emptyTitle} description={copy.projects.emptyBody}>
                    {isFiltered && <Button onClick={clear}>{copy.projects.clearFilters}</Button>}
                  </EmptyState>
                </Panel>
              );
            }
            return <ProjectList projects={visible} view={filters.view} onToggleStar={toggleStar} showNewCard={!isFiltered} />;
          }}
        </AsyncView>
      </div>
    </>
  );
}
