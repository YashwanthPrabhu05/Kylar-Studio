import { useCallback, useSyncExternalStore } from 'react';
import { appConfig } from '@/config/app';
import { readStorage, writeStorage } from '@/lib/storage';
import {
  isThemePreference,
  nextThemePreference,
  resolveTheme,
  type ResolvedTheme,
  type ThemePreference,
} from '@/lib/theme';

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set<() => void>();

const stored = readStorage(appConfig.themeStorageKey);
let preference: ThemePreference = isThemePreference(stored) ? stored : 'system';

function apply(): void {
  document.documentElement.setAttribute('data-theme', resolveTheme(preference, darkQuery.matches));
}

function emit(): void {
  apply();
  listeners.forEach((listener) => listener());
}

darkQuery.addEventListener('change', emit);
apply();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getPreference = (): ThemePreference => preference;

function setPreference(next: ThemePreference): void {
  preference = next;
  writeStorage(appConfig.themeStorageKey, next);
  emit();
}

export interface ThemeApi {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (next: ThemePreference) => void;
  cycle: () => void;
}

export function useTheme(): ThemeApi {
  const current = useSyncExternalStore(subscribe, getPreference);
  const cycle = useCallback(() => setPreference(nextThemePreference(preference)), []);
  return {
    preference: current,
    resolved: resolveTheme(current, darkQuery.matches),
    setPreference,
    cycle,
  };
}
