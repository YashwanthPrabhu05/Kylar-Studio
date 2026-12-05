import type { Label } from '@/config/labels';
import type { Issue } from './types';

export type IssueState = 'open' | 'closed';
export type IssueSort = 'new' | 'old' | 'talk';

export interface IssueFilters {
  [key: string]: string;
  state: IssueState;
  q: string;
  label: Label | 'all';
  assignee: string;
  sort: IssueSort;
}

export const defaultIssueFilters: IssueFilters = { state: 'open', q: '', label: 'all', assignee: 'all', sort: 'new' };

const sorters: Record<IssueSort, (a: Issue, b: Issue) => number> = {
  new: (a, b) => b.createdAt.localeCompare(a.createdAt),
  old: (a, b) => a.createdAt.localeCompare(b.createdAt),
  talk: (a, b) => b.commentCount - a.commentCount,
};

export function filterIssues(issues: readonly Issue[], filters: IssueFilters): Issue[] {
  const needle = filters.q.trim().toLowerCase();
  return issues
    .filter((issue) => {
      if (issue.status !== filters.state) return false;
      if (filters.label !== 'all' && !issue.labels.includes(filters.label)) return false;
      if (filters.assignee !== 'all' && issue.assignee?.id !== filters.assignee) return false;
      return !needle || `${issue.title} #${issue.number}`.toLowerCase().includes(needle);
    })
    .sort(sorters[filters.sort]);
}
