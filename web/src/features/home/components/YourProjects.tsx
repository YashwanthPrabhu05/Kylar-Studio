import { useState } from 'react';
import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import { useProjects } from '@/features/projects/hooks';
import { useStarToggle } from '@/features/projects/useStarToggle';
import { ProjectList } from '@/features/projects/components/ProjectList';
import { ProjectListSkeleton } from '@/features/projects/components/ProjectListSkeleton';
import { AsyncView } from '@/components/ui/AsyncView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { Segmented } from '@/components/ui/Segmented';

type Filter = 'recent' | 'starred';
const RECENT_LIMIT = 4;

export function YourProjects() {
  const [filter, setFilter] = useState<Filter>('recent');
  const state = useProjects();
  const toggleStar = useStarToggle();

  return (
    <section aria-labelledby="your-projects">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="your-projects" className="text-lg font-semibold">
          {copy.home.projects.title}
        </h2>
        <Segmented<Filter>
          label={copy.home.projects.filterLabel}
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'recent', label: copy.home.projects.recent },
            { value: 'starred', label: copy.home.projects.starred },
          ]}
        />
      </div>
      <AsyncView state={state} loading={<ProjectListSkeleton />}>
        {(projects) => {
          const shown =
            filter === 'starred'
              ? projects.filter((item) => item.starred)
              : [...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, RECENT_LIMIT);
          return (
            <>
              {shown.length ? (
                <ProjectList projects={shown} view="grid" onToggleStar={toggleStar} showNewCard />
              ) : (
                <Panel>
                  <EmptyState title={copy.home.projects.starredEmpty} description={copy.home.projects.starredEmptyBody} />
                </Panel>
              )}
              {projects.length > shown.length && (
                <p className="mt-3">
                  <Link to="/projects" className="text-accent hover:underline">
                    {copy.home.projects.viewAll(projects.length)}
                  </Link>
                </p>
              )}
            </>
          );
        }}
      </AsyncView>
    </section>
  );
}
