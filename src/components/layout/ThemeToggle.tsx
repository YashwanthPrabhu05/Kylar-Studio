import { copy } from '@/config/copy';
import { useTheme } from '@/hooks/useTheme';
import { nextThemePreference, type ThemePreference } from '@/lib/theme';
import { IconButton } from '@/components/ui/IconButton';
import type { IconName } from '@/components/ui/iconPaths';

const themeIcon: Record<ThemePreference, IconName> = {
  system: 'monitor',
  light: 'sun',
  dark: 'moon',
};

/** Cycles System → Light → Dark. */
export function ThemeToggle() {
  const { preference, cycle } = useTheme();
  const label = copy.theme.toggleLabel(copy.theme[preference], copy.theme[nextThemePreference(preference)]);
  return <IconButton icon={themeIcon[preference]} label={label} onClick={cycle} />;
}
