import type { Project, ProjectSource, ProjectStatus } from './types';

export type ProjectSort = 'updated' | 'name' | 'count';
export type ProjectView = 'grid' | 'list';

export interface ProjectFilters {
  q: string;
  status: ProjectStatus | 'all';
  source: ProjectSource | 'all';
  sort: ProjectSort;
  view: ProjectView;
}

export const defaultFilters: ProjectFilters = { q: '', status: 'all', source: 'all', sort: 'updated', view: 'grid' };

const sorters: Record<ProjectSort, (a: Project, b: Project) => number> = {
  updated: (a, b) => b.updatedAt.localeCompare(a.updatedAt),
  name: (a, b) => a.name.localeCompare(b.name),
  count: (a, b) => b.screenCount - a.screenCount,
};

export function filterProjects(projects: readonly Project[], filters: ProjectFilters): Project[] {
  const query = filters.q.trim().toLowerCase();
  return projects
    .filter(
      (item) =>
        (filters.status === 'all' || item.status === filters.status) &&
        (filters.source === 'all' || item.source === filters.source) &&
        (!query || item.name.toLowerCase().includes(query)),
    )
    .sort(sorters[filters.sort]);
}
