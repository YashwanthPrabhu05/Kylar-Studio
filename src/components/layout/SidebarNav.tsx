import { Fragment } from 'react';
import { copy } from '@/config/copy';
import { navigation, sidebarSections } from '@/config/navigation';
import type { SidebarCounts } from '@/features/navigation/types';
import { SidebarNavLink } from './SidebarNavLink';

interface SidebarNavProps {
  /** Undefined while the summary loads or if it failed. */
  counts?: SidebarCounts;
}

const entriesBySection = sidebarSections.map((section) => ({
  section,
  entries: navigation.filter((entry) => entry.placement === 'sidebar' && entry.section === section),
}));

export function SidebarNav({ counts }: SidebarNavProps) {
  return (
    <nav
      aria-label={copy.sidebar.primaryLabel}
      className="fixed inset-x-0 bottom-0 z-40 flex h-(--tabbar-height) items-stretch gap-0 border-t border-line bg-canvas px-1 pb-[env(safe-area-inset-bottom)] md:static md:block md:h-auto md:border-0 md:bg-transparent md:p-0"
    >
      {entriesBySection.map(({ section, entries }, index) => (
        <Fragment key={section}>
          {index > 0 && <div role="separator" className="mx-1 mt-2.5 mb-0.5 hidden h-px bg-line md:block" />}
          <div className="max-md:contents">
            <h2 className="hidden px-3 pt-3 pb-1.5 text-[11px] leading-4 font-medium tracking-widest text-fg-muted uppercase md:block">
              {copy.navSections[section]}
            </h2>
            <ul className="flex max-md:contents md:flex-col md:gap-0.5">
              {entries.map((entry) => (
                <li key={entry.id} className="max-md:min-w-0 max-md:flex-1">
                  <SidebarNavLink entry={entry} count={entry.countKey ? counts?.[entry.countKey] : undefined} />
                </li>
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </nav>
  );
}
