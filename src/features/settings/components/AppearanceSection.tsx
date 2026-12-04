import { Panel } from '@/components/ui/Panel';
import { Segmented } from '@/components/ui/Segmented';
import { copy } from '@/config/copy';
import { useTheme } from '@/hooks/useTheme';
import { themePreferences, type ThemePreference } from '@/lib/theme';

const text = copy.settings.appearance;
const options = themePreferences.map((value) => ({ value, label: copy.theme[value] }));

export function AppearanceSection() {
  const { preference, setPreference } = useTheme();
  return (
    <Panel title={text.title}>
      <p className="mb-4 text-fg-muted">{text.description}</p>
      <Segmented<ThemePreference> label={text.legend} options={options} value={preference} onChange={setPreference} />
    </Panel>
  );
}
