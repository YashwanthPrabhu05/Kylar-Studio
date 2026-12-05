import { useNavigate } from 'react-router-dom';
import { copy } from '@/config/copy';
import { navigation } from '@/config/navigation';
import { useSession } from '@/features/session/useSession';
import { roles } from '@/features/session/types';
import { Avatar } from '@/components/ui/Avatar';
import { Menu, type MenuEntry } from '@/components/ui/Menu';
import { Skeleton } from '@/components/ui/Skeleton';

const accountLinks = navigation.filter((entry) => entry.placement === 'account');

export function AccountMenu() {
  const { user, role, setRole } = useSession();
  const navigate = useNavigate();

  if (!user) return <Skeleton className="size-8 rounded-full" />;

  const entries: MenuEntry[] = [
    { kind: 'heading', id: 'signed-in', label: copy.account.signedInAs(user.name) },
    { kind: 'heading', id: 'preview', label: copy.account.previewAs },
    ...roles.map<MenuEntry>((value) => ({
      kind: 'item',
      id: `role-${value}`,
      label: copy.roles[value],
      checked: role === value,
      onSelect: () => setRole(value),
    })),
    { kind: 'separator', id: 'sep' },
    ...accountLinks.map<MenuEntry>((entry) => ({
      kind: 'item',
      id: entry.id,
      label: entry.label,
      icon: entry.icon,
      onSelect: () => navigate(entry.path),
    })),
  ];

  return (
    <Menu
      label={copy.account.menuLabel(user.name)}
      trigger={<Avatar initials={user.initials} tone={user.color} />}
      triggerClassName="rounded-full"
      entries={entries}
      panelClassName="w-60"
    />
  );
}
