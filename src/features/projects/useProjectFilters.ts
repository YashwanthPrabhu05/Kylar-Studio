import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { defaultFilters, type ProjectFilters, type ProjectSort, type ProjectView } from './filters';
import type { ProjectSource, ProjectStatus } from './types';

const statuses: readonly string[] = ['draft', 'in_review', 'approved'];
const sources: readonly string[] = ['figma', 'claude'];
const sorts: readonly string[] = ['updated', 'name', 'count'];
const views: readonly string[] = ['grid', 'list'];

const pick = <T extends string>(value: string | null, allowed: readonly string[], fallback: T): T =>
  value && allowed.includes(value) ? (value as T) : fallback;

/** Project list filters, stored in the URL so they survive reloads and can be shared. */
export function useProjectFilters() {
  const [params, setParams] = useSearchParams();

  const filters = useMemo<ProjectFilters>(
    () => ({
      q: params.get('q') ?? defaultFilters.q,
      status: pick<ProjectStatus | 'all'>(params.get('status'), statuses, 'all'),
      source: pick<ProjectSource | 'all'>(params.get('source'), sources, 'all'),
      sort: pick<ProjectSort>(params.get('sort'), sorts, defaultFilters.sort),
      view: pick<ProjectView>(params.get('view'), views, defaultFilters.view),
    }),
    [params],
  );

  const update = useCallback(
    (patch: Partial<ProjectFilters>) =>
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          Object.entries(patch).forEach(([key, value]) => {
            if (!value || value === defaultFilters[key as keyof ProjectFilters]) next.delete(key);
            else next.set(key, value);
          });
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );

  const clear = useCallback(
    () => update({ q: '', status: 'all', source: 'all' }),
    [update],
  );

  const isFiltered = filters.q !== '' || filters.status !== 'all' || filters.source !== 'all';
  return { filters, update, clear, isFiltered };
}
