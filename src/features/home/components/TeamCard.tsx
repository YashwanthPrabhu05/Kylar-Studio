import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import { useMembers } from '@/features/members/useMembers';
import { usePermission } from '@/features/session/usePermission';
import { AsyncView } from '@/components/ui/AsyncView';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';
import { Tooltip } from '@/components/ui/Tooltip';
import { buttonStyles } from '@/components/ui/buttonStyles';

export function TeamCard() {
  const state = useMembers();
  const canInvite = usePermission('manage');
  return (
    <AsyncView state={state} loading={<Skeleton className="h-28 rounded-panel" />}>
      {(members) => (
        <Panel title={copy.home.team.title} action={<span className="text-xs text-fg-muted">{copy.home.team.members(members.length)}</span>}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <AvatarStack people={members.map(({ id, initials, color }) => ({ id, initials, tone: color }))} />
            {canInvite ? (
              <Link to="/members" className={buttonStyles()}>
                <Icon name="user-plus" />
                {copy.home.team.invite}
              </Link>
            ) : (
              <Tooltip content={copy.permissions.denied.manage}>
                <Button icon="user-plus" aria-disabled="true">
                  {copy.home.team.invite}
                </Button>
              </Tooltip>
            )}
          </div>
        </Panel>
      )}
    </AsyncView>
  );
}
