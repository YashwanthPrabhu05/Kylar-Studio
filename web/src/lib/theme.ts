export const themePreferences = ['system', 'light', 'dark'] as const;
export type ThemePreference = (typeof themePreferences)[number];
export type ResolvedTheme = 'light' | 'dark';

export const isThemePreference = (value: unknown): value is ThemePreference =>
  themePreferences.includes(value as ThemePreference);

export const resolveTheme = (preference: ThemePreference, systemPrefersDark: boolean): ResolvedTheme =>
  preference === 'system' ? (systemPrefersDark ? 'dark' : 'light') : preference;

/** The next preference in the cycle system → light → dark → system. */
export const nextThemePreference = (current: ThemePreference): ThemePreference =>
  themePreferences[(themePreferences.indexOf(current) + 1) % themePreferences.length] ?? 'system';
