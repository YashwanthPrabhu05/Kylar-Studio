import type { ReactNode } from 'react';
import { panelId, tabId } from '@/lib/a11y';

interface TabPanelProps {
  idPrefix: string;
  /** Id of the tab this panel belongs to. */
  tab: string;
  children: ReactNode;
}

export function TabPanel({ idPrefix, tab, children }: TabPanelProps) {
  return (
    <div id={panelId(idPrefix, tab)} role="tabpanel" aria-labelledby={tabId(idPrefix, tab)} tabIndex={-1} className="min-w-0 outline-none">
      {children}
    </div>
  );
}
