import { useCallback } from 'react';
import { copy } from '@/config/copy';
import { useToast } from '@/hooks/useToast';
import { useProjectActions } from './hooks';
import type { Project } from './types';

/** Returns a handler that stars or unstars a project and offers Undo. */
export function useStarToggle(): (project: Project) => void {
  const toast = useToast();
  const { setStarred } = useProjectActions();

  return useCallback(
    (project: Project) => {
      const next = !project.starred;
      void setStarred(project.id, next).then(() =>
        toast({
          message: next ? copy.projects.toastStarred(project.name) : copy.projects.toastUnstarred(project.name),
          actionLabel: copy.projects.undo,
          onAction: () => void setStarred(project.id, !next),
        }),
      );
    },
    [setStarred, toast],
  );
}
