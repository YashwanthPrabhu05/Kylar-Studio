import { useMemo } from 'react';
import { useAsync } from '@/hooks/useAsync';
import { useDataVersion } from '@/hooks/useDataVersion';
import {
  changeMemberRole,
  fetchInvites,
  fetchMembers,
  fetchProjectMembers,
  inviteMember,
  MEMBERS_TOPIC,
  removeMember,
  resendInvite,
  revokeInvite,
} from './data';

export function useMembers() {
  const version = useDataVersion(MEMBERS_TOPIC);
  return useAsync(fetchMembers, [version]);
}

export function useInvites() {
  const version = useDataVersion(MEMBERS_TOPIC);
  return useAsync(fetchInvites, [version]);
}

export function useProjectMembers(projectSlug: string) {
  const version = useDataVersion(MEMBERS_TOPIC);
  return useAsync(() => fetchProjectMembers(projectSlug), [projectSlug, version]);
}

/** Mutations for members and invites. Reading hooks refresh automatically afterwards. */
export function useMemberActions() {
  return useMemo(
    () => ({ invite: inviteMember, revokeInvite, resendInvite, changeRole: changeMemberRole, remove: removeMember }),
    [],
  );
}
