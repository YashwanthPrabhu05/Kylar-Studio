import { useCallback } from 'react';
import { useAsync } from '@/hooks/useAsync';
import { useDataVersion } from '@/hooks/useDataVersion';
import { createProject, fetchProject, fetchProjects, fetchProjectScreens, PROJECTS_TOPIC, setProjectStarred } from './data';
import type { NewProjectInput } from './types';

export function useProjects() {
  const version = useDataVersion(PROJECTS_TOPIC);
  return useAsync(fetchProjects, [version]);
}

export function useProject(slug: string) {
  const version = useDataVersion(PROJECTS_TOPIC);
  return useAsync(() => fetchProject(slug), [slug, version]);
}

export function useProjectScreens(projectId: string) {
  const version = useDataVersion(PROJECTS_TOPIC);
  return useAsync(() => fetchProjectScreens(projectId), [projectId, version]);
}

/** Mutations for projects. Reading hooks refresh automatically afterwards. */
export function useProjectActions() {
  const setStarred = useCallback((id: string, starred: boolean) => setProjectStarred(id, starred), []);
  const create = useCallback((input: NewProjectInput) => createProject(input), []);
  return { setStarred, create };
}
