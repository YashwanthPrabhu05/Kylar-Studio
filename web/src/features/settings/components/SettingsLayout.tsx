import type { ReactNode } from 'react';
import { TabPanel } from '@/components/ui/TabPanel';
import { Tabs } from '@/components/ui/Tabs';
import { copy } from '@/config/copy';

export interface SettingsSection {
  id: string;
  label: string;
  render: () => ReactNode;
}

interface SettingsLayoutProps {
  sections: readonly SettingsSection[];
  active: string;
  onChange: (id: string) => void;
}

const ID_PREFIX = 'settings';

/** Section list on the left (a tab bar on mobile) and the chosen section on the right. */
export function SettingsLayout({ sections, active, onChange }: SettingsLayoutProps) {
  const current = sections.find((item) => item.id === active) ?? sections[0];
  if (!current) return null;
  return (
    <div className="grid items-start gap-5 md:grid-cols-[220px_minmax(0,1fr)]">
      <Tabs
        label={copy.settings.sectionsLabel}
        items={sections.map(({ id, label }) => ({ id, label }))}
        value={current.id}
        onChange={onChange}
        idPrefix={ID_PREFIX}
        orientation="vertical"
      />
      <TabPanel idPrefix={ID_PREFIX} tab={current.id}>
        {current.render()}
      </TabPanel>
    </div>
  );
}
