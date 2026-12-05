import { useCallback, useState } from 'react';
import { AsyncView } from '@/components/ui/AsyncView';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Count } from '@/components/ui/Count';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';
import { Table } from '@/components/ui/Table';
import { copy } from '@/config/copy';
import { usePermission } from '@/features/session/usePermission';
import { useSession } from '@/features/session/useSession';
import type { Role } from '@/features/session/types';
import { useToast } from '@/hooks/useToast';
import type { Member, PendingInvite } from '../types';
import { useInvites, useMemberActions, useMembers } from '../useMembers';
import { InviteRow } from './InviteRow';
import { MemberRow } from './MemberRow';

/** Members table and pending invitations, with the confirmation dialogs for destructive actions. */
export function MembersManager() {
  const members = useMembers();
  const invites = useInvites();
  const actions = useMemberActions();
  const toast = useToast();
  const canManage = usePermission('manage');
  const { actorId } = useSession();
  const [removing, setRemoving] = useState<Member | null>(null);
  const [revoking, setRevoking] = useState<PendingInvite | null>(null);

  const changeRole = useCallback(
    async (member: Member, role: Role) => {
      await actions.changeRole(member.id, role);
      toast({ message: copy.members.toasts.roleChanged(member.name, copy.roles[role]) });
    },
    [actions, toast],
  );
  const askRemove = useCallback((member: Member) => setRemoving(member), []);
  const resend = useCallback(
    async (invite: PendingInvite) => {
      await actions.resendInvite(invite.id);
      toast({ message: copy.members.toasts.resent });
    },
    [actions, toast],
  );
  const askRevoke = useCallback((invite: PendingInvite) => setRevoking(invite), []);

  return (
    <div className="flex flex-col gap-5">
      <AsyncView state={members} loading={<Skeleton className="h-64 rounded-panel" />}>
        {(list) => {
          const adminCount = list.filter((item) => item.role === 'admin').length;
          return (
            <Panel title={copy.members.title} action={<Count value={list.length} label={copy.members.count(list.length)} />} flush>
              <Table caption={copy.members.tableCaption}>
                <thead>
                  <tr>
                    <th scope="col">{copy.members.columns.name}</th>
                    <th scope="col">{copy.members.columns.role}</th>
                    <th scope="col" className="text-right">
                      {copy.members.columns.actions}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((member) => (
                    <MemberRow
                      key={member.id}
                      member={member}
                      isSelf={member.id === actorId}
                      canManage={canManage}
                      isLastAdmin={member.role === 'admin' && adminCount === 1}
                      onChangeRole={changeRole}
                      onRemove={askRemove}
                    />
                  ))}
                </tbody>
              </Table>
            </Panel>
          );
        }}
      </AsyncView>

      <AsyncView state={invites} loading={<Skeleton className="h-32 rounded-panel" />}>
        {(list) => (
          <Panel title={copy.members.invites.title} action={<Count value={list.length} />} flush>
            {list.length ? (
              <Table caption={copy.members.invites.caption}>
                <thead>
                  <tr>
                    <th scope="col">{copy.members.invites.columns.email}</th>
                    <th scope="col">{copy.members.invites.columns.role}</th>
                    <th scope="col">{copy.members.invites.columns.sent}</th>
                    <th scope="col" className="text-right">
                      {copy.members.invites.columns.actions}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((invite) => (
                    <InviteRow key={invite.id} invite={invite} canManage={canManage} onResend={resend} onRevoke={askRevoke} />
                  ))}
                </tbody>
              </Table>
            ) : (
              <EmptyState title={copy.members.invites.empty} />
            )}
          </Panel>
        )}
      </AsyncView>

      <ConfirmDialog
        open={removing !== null}
        tone="danger"
        title={copy.members.removeTitle(removing?.name ?? '')}
        description={copy.members.removeBody}
        confirmLabel={copy.members.removeConfirm}
        onCancel={() => setRemoving(null)}
        onConfirm={async () => {
          const target = removing;
          setRemoving(null);
          if (!target) return;
          await actions.remove(target.id);
          toast({ message: copy.members.toasts.removed(target.name) });
        }}
      />
      <ConfirmDialog
        open={revoking !== null}
        tone="danger"
        title={copy.members.invites.revokeTitle(revoking?.email ?? '')}
        description={copy.members.invites.revokeBody}
        confirmLabel={copy.members.invites.revokeConfirm}
        onCancel={() => setRevoking(null)}
        onConfirm={async () => {
          const target = revoking;
          setRevoking(null);
          if (!target) return;
          await actions.revokeInvite(target.id);
          toast({ message: copy.members.toasts.revoked });
        }}
      />
    </div>
  );
}
