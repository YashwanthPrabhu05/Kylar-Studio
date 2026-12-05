import { memo } from 'react';
import { Button } from '@/components/ui/Button';
import { copy } from '@/config/copy';
import { formatRelative } from '@/lib/time';
import type { PendingInvite } from '../types';

interface InviteRowProps {
  invite: PendingInvite;
  canManage: boolean;
  onResend: (invite: PendingInvite) => void;
  onRevoke: (invite: PendingInvite) => void;
}

export const InviteRow = memo(function InviteRow({ invite, canManage, onResend, onRevoke }: InviteRowProps) {
  const text = copy.members.invites;
  return (
    <tr>
      <td className="font-semibold">{invite.email}</td>
      <td>{copy.roles[invite.role]}</td>
      <td className="text-fg-muted">{formatRelative(invite.invitedAt)}</td>
      <td className="text-right">
        {canManage && (
          <span className="inline-flex gap-2">
            <Button size="sm" aria-label={text.resendLabel(invite.email)} onClick={() => onResend(invite)}>
              {text.resend}
            </Button>
            <Button size="sm" variant="danger" aria-label={text.revokeLabel(invite.email)} onClick={() => onRevoke(invite)}>
              {text.revoke}
            </Button>
          </span>
        )}
      </td>
    </tr>
  );
});
