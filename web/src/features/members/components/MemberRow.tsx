import { memo } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { copy } from '@/config/copy';
import { roles, type Role } from '@/features/session/types';
import type { Member } from '../types';

const roleOptions = roles.map((value) => ({ value, label: copy.roles[value] }));

interface MemberRowProps {
  member: Member;
  isSelf: boolean;
  /** Whether the viewer may change roles and remove people. */
  canManage: boolean;
  /** The only admin cannot be demoted or removed. */
  isLastAdmin: boolean;
  onChangeRole: (member: Member, role: Role) => void;
  onRemove: (member: Member) => void;
}

export const MemberRow = memo(function MemberRow({ member, isSelf, canManage, isLastAdmin, onChangeRole, onRemove }: MemberRowProps) {
  return (
    <tr>
      <td>
        <span className="flex items-center gap-3">
          <Avatar initials={member.initials} tone={member.color} />
          <span className="min-w-0">
            <span className="block font-semibold">
              {member.name}
              {isSelf && <span className="ml-2 text-xs font-normal text-fg-muted">{copy.members.you}</span>}
            </span>
            <span className="block text-xs text-fg-muted">{member.email}</span>
          </span>
        </span>
      </td>
      <td>
        {canManage ? (
          <Select
            aria-label={copy.members.roleFor(member.name)}
            options={roleOptions}
            value={member.role}
            disabled={isLastAdmin}
            title={isLastAdmin ? copy.members.lastAdmin : undefined}
            onChange={(event) => onChangeRole(member, event.target.value as Role)}
          />
        ) : (
          copy.roles[member.role]
        )}
      </td>
      <td className="text-right">
        {canManage && !isSelf && !isLastAdmin && (
          <Button size="sm" variant="danger" aria-label={copy.members.removeLabel(member.name)} onClick={() => onRemove(member)}>
            {copy.members.remove}
          </Button>
        )}
      </td>
    </tr>
  );
});
