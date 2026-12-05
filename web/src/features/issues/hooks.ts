import { useMemo } from 'react';
import { useAsync } from '@/hooks/useAsync';
import { useDataVersion } from '@/hooks/useDataVersion';
import { useSession } from '@/features/session/useSession';
import { addIssueComment, createIssue, fetchIssueDetail, fetchProjectIssues, ISSUES_TOPIC, setIssueStatus } from './data';
import type { IssueStatus, NewIssueInput } from './types';

export function useProjectIssues(slug: string) {
  const version = useDataVersion(ISSUES_TOPIC);
  return useAsync(() => fetchProjectIssues(slug), [slug, version]);
}

export function useIssueDetail(slug: string, number: number) {
  const version = useDataVersion(ISSUES_TOPIC);
  return useAsync(() => fetchIssueDetail(slug, number), [slug, number, version]);
}

/** Issue mutations performed as the current person. Reading hooks refresh afterwards. */
export function useIssueActions() {
  const { actorId } = useSession();
  return useMemo(
    () => ({
      create: (input: NewIssueInput) => createIssue(input, actorId),
      comment: (issueId: string, text: string) => addIssueComment(issueId, actorId, text),
      setStatus: (issueId: string, status: IssueStatus) => setIssueStatus(issueId, actorId, status),
    }),
    [actorId],
  );
}
