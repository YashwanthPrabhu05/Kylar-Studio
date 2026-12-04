import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { copy } from '@/config/copy';
import type { NavEntry } from '@/config/navigation';
import { Icon } from '@/components/ui/Icon';

interface SidebarNavLinkProps {
  entry: Pick<NavEntry, 'path' | 'label' | 'icon'>;
  count?: number;
}

/** Sidebar row on desktop, bottom tab on mobile. */
export const SidebarNavLink = memo(function SidebarNavLink({ entry, count }: SidebarNavLinkProps) {
  return (
    <NavLink
      to={entry.path}
      end={entry.path === '/'}
      className="group flex h-13 min-w-0 flex-col items-center justify-center gap-0.5 rounded-control text-[11px] text-fg-muted transition-colors duration-(--duration-fast) hover:bg-hover hover:text-fg aria-[current=page]:bg-active aria-[current=page]:font-semibold aria-[current=page]:text-fg md:h-9 md:flex-row md:justify-start md:gap-2.5 md:px-3 md:text-sm md:aria-[current=page]:bg-ink md:aria-[current=page]:font-medium md:aria-[current=page]:text-ink-fg"
    >
      <Icon name={entry.icon} className="md:size-4.5" />
      <span className="truncate">{entry.label}</span>
      {count !== undefined && (
        <span
          aria-label={copy.sidebar.countLabel(count)}
          className="ml-auto hidden h-5 min-w-6 items-center justify-center rounded-pill bg-chip px-1.5 text-xs text-fg md:inline-flex md:group-aria-[current=page]:bg-ink-fg/20 md:group-aria-[current=page]:text-ink-fg"
        >
          {count}
        </span>
      )}
    </NavLink>
  );
});
