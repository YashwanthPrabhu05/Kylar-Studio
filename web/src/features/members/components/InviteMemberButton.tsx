import { useState } from 'react';
import { copy } from '@/config/copy';
import { PermissionButton } from '@/features/session/components/PermissionButton';
import { InviteDialog } from './InviteDialog';

/** Header action that opens the invite dialog. Disabled with an explanation for non-admins. */
export function InviteMemberButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PermissionButton permission="manage" variant="primary" icon="user-plus" onClick={() => setOpen(true)}>
        {copy.members.invite.button}
      </PermissionButton>
      <InviteDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
