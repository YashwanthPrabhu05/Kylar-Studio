import { useNavigate } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { iconButtonStyles } from '@/components/ui/IconButton';
import { Menu, type MenuEntry } from '@/components/ui/Menu';
import { copy } from '@/config/copy';
import { useNotificationActions, useNotifications } from '../hooks';

const PREVIEW_COUNT = 5;

/** Bell in the top bar: a dropdown with the latest notifications. */
export function NotificationsMenu() {
  const state = useNotifications();
  const actions = useNotificationActions();
  const navigate = useNavigate();
  const all = state.status === 'success' ? state.data : [];
  const unread = all.filter((item) => !item.read).length;

  const entries: MenuEntry[] = [
    { kind: 'heading', id: 'heading', label: copy.topbar.notifications },
    ...(all.length
      ? all.slice(0, PREVIEW_COUNT).map<MenuEntry>((item) => ({
          kind: 'item',
          id: item.id,
          label: `${item.actor ? `${item.actor.name} ` : ''}${item.text} ${item.target}`,
          icon: item.read ? undefined : 'circle',
          onSelect: () => {
            if (!item.read) void actions.markRead(item.id);
            navigate(item.to);
          },
        }))
      : [{ kind: 'heading', id: 'empty', label: copy.notifications.menu.empty } as const]),
    { kind: 'separator', id: 'sep' },
    ...(unread ? [{ kind: 'item', id: 'mark-all', label: copy.notifications.markAllRead, icon: 'check', onSelect: () => void actions.markAllRead() } as const] : []),
    { kind: 'item', id: 'all', label: copy.notifications.menu.viewAll, icon: 'arrow', onSelect: () => navigate('/notifications') },
  ];

  return (
    <Menu
      label={unread ? copy.topbar.notificationsUnread(unread) : copy.topbar.notifications}
      trigger={
        <>
          <Icon name="bell" size="lg" />
          {unread > 0 && (
            <span aria-hidden="true" className="absolute top-1.5 right-1.5 size-2.5 rounded-full bg-accent-solid ring-2 ring-canvas" />
          )}
        </>
      }
      triggerClassName={iconButtonStyles}
      entries={entries}
      panelClassName="w-80 max-w-[calc(100vw-1.5rem)]"
    />
  );
}
