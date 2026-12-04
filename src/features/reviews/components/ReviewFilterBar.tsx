import { SearchInput } from '@/components/ui/SearchInput';
import { Select } from '@/components/ui/Select';
import { copy } from '@/config/copy';
import { labelNames, type Label } from '@/config/labels';
import { statusMeta } from '@/config/status';
import { useDebouncedField } from '@/hooks/useDebouncedField';
import { reviewStatuses, type ReviewFilters } from '../filters';
import type { ReviewStatus } from '../types';

const statusOptions = [
  { value: 'all', label: copy.reviews.allStatuses },
  ...reviewStatuses.map((value) => ({ value, label: statusMeta[value].label })),
];
const labelOptions = [{ value: 'all', label: copy.reviews.allLabels }, ...labelNames.map((value) => ({ value, label: copy.labels[value] }))];

interface ReviewFilterBarProps {
  filters: ReviewFilters;
  projects: readonly string[];
  onChange: (patch: Partial<ReviewFilters>) => void;
}

export function ReviewFilterBar({ filters, projects, onChange }: ReviewFilterBarProps) {
  const [query, setQuery] = useDebouncedField(filters.q, (q) => onChange({ q }));
  const projectOptions = [{ value: 'all', label: copy.reviews.allProjects }, ...projects.map((value) => ({ value, label: value }))];
  return (
    <div className="my-4 flex flex-wrap items-center gap-2">
      <SearchInput
        label={copy.reviews.searchLabel}
        placeholder={copy.reviews.searchPlaceholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        wrapperClassName="flex-1 basis-60 max-w-90"
      />
      <Select
        aria-label={copy.reviews.filterStatus}
        options={statusOptions}
        value={filters.status}
        onChange={(event) => onChange({ status: event.target.value as ReviewStatus | 'all' })}
      />
      <Select
        aria-label={copy.reviews.filterProject}
        options={projectOptions}
        value={filters.project}
        onChange={(event) => onChange({ project: event.target.value })}
      />
      <Select
        aria-label={copy.reviews.filterLabel}
        options={labelOptions}
        value={filters.label}
        onChange={(event) => onChange({ label: event.target.value as Label | 'all' })}
      />
    </div>
  );
}
