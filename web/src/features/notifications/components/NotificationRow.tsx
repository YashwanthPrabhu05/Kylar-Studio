import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';
import type { IconName } from '@/components/ui/iconPaths';
import { copy } from '@/config/copy';
import { formatRelative } from '@/lib/time';
import { cn } from '@/lib/cn';
import type { AppNotification, NotificationKind } from '../types';

const kindIcon: Record<NotificationKind, IconName> = {
  review: 'review',
  issue: 'issue',
  release: 'package',
  mention: 'message',
};

interface NotificationRowProps {
  item: AppNotification;
  onOpen: (item: AppNotification) => void;
}

export const NotificationRow = memo(function NotificationRow({ item, onOpen }: NotificationRowProps) {
  return (
    <li className={cn('border-t border-line first:border-t-0', !item.read && 'bg-accent-soft/40')}>
      <Link to={item.to} onClick={() => onOpen(item)} className="flex items-center gap-3 px-6 py-3.5 hover:bg-hover">
        {item.actor ? (
          <Avatar initials={item.actor.initials} tone={item.actor.color} />
        ) : (
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-neutral-soft text-fg-muted">
            <Icon name={kindIcon[item.kind]} />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-sm">
            {item.actor && <b className="font-semibold">{item.actor.name} </b>}
            {item.text} <b className="font-semibold">{item.target}</b>
          </span>
          <time dateTime={item.at} className="text-xs text-fg-muted">
            {formatRelative(item.at)}
          </time>
        </span>
        {!item.read && (
          <>
            <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-accent-solid" />
            <span className="sr-only">{copy.notifications.unreadLabel}</span>
          </>
        )}
      </Link>
    </li>
  );
});
