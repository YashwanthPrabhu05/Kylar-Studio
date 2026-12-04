import { PageHeader } from '@/components/layout/PageHeader';
import { copy } from '@/config/copy';
import { AuditSection } from '@/features/audit/components/AuditSection';
import { IntegrationsSection } from '@/features/integrations/components/IntegrationsSection';
import { AppearanceSection } from '@/features/settings/components/AppearanceSection';
import { MembersSection } from '@/features/settings/components/MembersSection';
import { ProfileSection } from '@/features/settings/components/ProfileSection';
import { RolesSection } from '@/features/settings/components/RolesSection';
import { SettingsLayout, type SettingsSection } from '@/features/settings/components/SettingsLayout';
import { useUrlFilters } from '@/hooks/useUrlFilters';

/** Sections of the settings page. Adding a section = adding one entry here. */
const sections: readonly SettingsSection[] = [
  { id: 'profile', label: copy.settings.sections.profile, render: () => <ProfileSection /> },
  { id: 'members', label: copy.settings.sections.members, render: () => <MembersSection /> },
  { id: 'roles', label: copy.settings.sections.roles, render: () => <RolesSection /> },
  { id: 'integrations', label: copy.settings.sections.integrations, render: () => <IntegrationsSection /> },
  { id: 'audit', label: copy.settings.sections.audit, render: () => <AuditSection /> },
  { id: 'appearance', label: copy.settings.sections.appearance, render: () => <AppearanceSection /> },
];

const defaults = { section: sections[0]?.id ?? 'profile' };
const allowed = { section: sections.map((item) => item.id) };

export default function SettingsPage() {
  const { filters, update } = useUrlFilters(defaults, allowed);
  return (
    <>
      <PageHeader title={copy.settings.title} subtitle={copy.settings.subtitle} />
      <SettingsLayout sections={sections} active={filters.section} onChange={(section) => update({ section })} />
    </>
  );
}
