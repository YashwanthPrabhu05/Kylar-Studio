import { useMemo } from 'react';
import { AsyncView } from '@/components/ui/AsyncView';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { SearchInput } from '@/components/ui/SearchInput';
import { Segmented } from '@/components/ui/Segmented';
import { Select } from '@/components/ui/Select';
import { Skeleton } from '@/components/ui/Skeleton';
import { copy } from '@/config/copy';
import { labelNames, type Label } from '@/config/labels';
import { useMembers } from '@/features/members/useMembers';
import type { Project } from '@/features/projects/types';
import { PermissionLink } from '@/features/session/components/PermissionLink';
import { useDebouncedField } from '@/hooks/useDebouncedField';
import { useUrlFilters } from '@/hooks/useUrlFilters';
import { defaultIssueFilters, filterIssues, type IssueFilters, type IssueSort, type IssueState } from '../filters';
import { useProjectIssues } from '../hooks';
import { IssueRow } from './IssueRow';

const allowed = { state: ['open', 'closed'], sort: ['new', 'old', 'talk'], label: ['all', ...labelNames] } as const;
const labelOptions = [{ value: 'all', label: copy.issues.allLabels }, ...labelNames.map((value) => ({ value, label: copy.labels[value] }))];
const sortOptions = (Object.keys(copy.issues.sort) as IssueSort[]).map((value) => ({ value, label: copy.issues.sort[value] }));

/** The Issues tab of a project page. */
export function IssuesTab({ project }: { project: Project }) {
  const state = useProjectIssues(project.slug);
  const members = useMembers();
  const { filters, update } = useUrlFilters<IssueFilters>(defaultIssueFilters, allowed);
  const [query, setQuery] = useDebouncedField(filters.q, (q) => update({ q }));

  const assigneeOptions = useMemo(
    () => [
      { value: 'all', label: copy.issues.anyone },
      ...(members.status === 'success'
        ? members.data.filter((item) => item.role === 'designer' || item.role === 'admin').map((item) => ({ value: item.id, label: item.name }))
        : []),
    ],
    [members],
  );
  const issues = state.status === 'success' ? state.data : [];
  const openCount = issues.filter((item) => item.status === 'open').length;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Segmented<IssueState>
          label={copy.issues.stateLabel}
          value={filters.state}
          onChange={(value) => update({ state: value })}
          options={[
            { value: 'open', label: copy.issues.open(openCount) },
            { value: 'closed', label: copy.issues.closed(issues.length - openCount) },
          ]}
        />
        <SearchInput
          label={copy.issues.searchLabel}
          placeholder={copy.issues.searchPlaceholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          wrapperClassName="flex-1 basis-60 max-w-90"
        />
        <Select
          aria-label={copy.issues.filterLabel}
          options={labelOptions}
          value={filters.label}
          onChange={(event) => update({ label: event.target.value as Label | 'all' })}
        />
        <Select
          aria-label={copy.issues.filterAssignee}
          options={assigneeOptions}
          value={filters.assignee}
          onChange={(event) => update({ assignee: event.target.value })}
        />
        <Select
          aria-label={copy.issues.sortLabel}
          options={sortOptions}
          value={filters.sort}
          onChange={(event) => update({ sort: event.target.value as IssueSort })}
        />
        <span className="ml-auto">
          <PermissionLink permission="create_issue" to={`/projects/${project.slug}/issues/new`} icon="plus">
            {copy.issues.newIssue}
          </PermissionLink>
        </span>
      </div>
      <div aria-live="polite">
        <AsyncView state={state} loading={<Skeleton className="h-48 rounded-panel" />}>
          {(all) => {
            const shown = filterIssues(all, filters);
            return (
              <Panel flush>
                {shown.length ? (
                  <ul>
                    {shown.map((issue) => (
                      <IssueRow key={issue.id} issue={issue} />
                    ))}
                  </ul>
                ) : (
                  <EmptyState title={copy.issues.emptyTitle(filters.state)} description={copy.issues.emptyBody} />
                )}
              </Panel>
            );
          }}
        </AsyncView>
      </div>
    </>
  );
}
