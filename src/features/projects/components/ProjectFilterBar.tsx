import { copy } from '@/config/copy';
import { useDebouncedField } from '@/hooks/useDebouncedField';
import { Segmented } from '@/components/ui/Segmented';
import { SearchInput } from '@/components/ui/SearchInput';
import { Select } from '@/components/ui/Select';
import { statusMeta } from '@/config/status';
import { sourceMeta } from '../sources';
import type { ProjectFilters, ProjectSort, ProjectView } from '../filters';
import type { ProjectSource, ProjectStatus } from '../types';

const statusOptions = [
  { value: 'all', label: copy.projects.allStatuses },
  ...(['draft', 'in_review', 'approved'] as const).map((value) => ({ value, label: statusMeta[value].label })),
];
const sourceOptions = [
  { value: 'all', label: copy.projects.allSources },
  ...(['figma', 'claude'] as const).map((value) => ({ value, label: sourceMeta[value].label })),
];
const sortOptions = (Object.keys(copy.projects.sort) as ProjectSort[]).map((value) => ({
  value,
  label: copy.projects.sort[value],
}));

interface ProjectFilterBarProps {
  filters: ProjectFilters;
  onChange: (patch: Partial<ProjectFilters>) => void;
}

export function ProjectFilterBar({ filters, onChange }: ProjectFilterBarProps) {
  const [query, setQuery] = useDebouncedField(filters.q, (q) => onChange({ q }));
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <SearchInput
        label={copy.projects.searchLabel}
        placeholder={copy.projects.searchPlaceholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        wrapperClassName="flex-1 basis-60 max-w-90"
      />
      <Select
        aria-label={copy.projects.filterStatus}
        options={statusOptions}
        value={filters.status}
        onChange={(event) => onChange({ status: event.target.value as ProjectStatus | 'all' })}
      />
      <Select
        aria-label={copy.projects.filterSource}
        options={sourceOptions}
        value={filters.source}
        onChange={(event) => onChange({ source: event.target.value as ProjectSource | 'all' })}
      />
      <Select
        aria-label={copy.projects.sortLabel}
        options={sortOptions}
        value={filters.sort}
        onChange={(event) => onChange({ sort: event.target.value as ProjectSort })}
      />
      <Segmented<ProjectView>
        label={copy.projects.viewLabel}
        className="ml-auto"
        value={filters.view}
        onChange={(view) => onChange({ view })}
        options={[
          { value: 'grid', label: copy.projects.gridView, icon: 'grid', iconOnly: true },
          { value: 'list', label: copy.projects.listView, icon: 'list', iconOnly: true },
        ]}
      />
    </div>
  );
}
