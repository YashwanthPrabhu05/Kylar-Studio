import { Link } from 'react-router-dom';
import { Panel } from '@/components/ui/Panel';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { copy } from '@/config/copy';
import { useMembers } from '@/features/members/useMembers';

const text = copy.settings.members;

export function MembersSection() {
  const state = useMembers();
  const total = state.status === 'success' ? state.data.length : 0;
  return (
    <Panel title={text.title}>
      <p className="mb-4 text-fg-muted">{text.body(total)}</p>
      <Link to="/members" className={buttonStyles()}>
        {text.manage}
      </Link>
    </Panel>
  );
}
