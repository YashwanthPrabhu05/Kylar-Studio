export const appConfig = {
  themeStorageKey: import.meta.env.VITE_THEME_STORAGE_KEY,
  /** Simulated network latency for mock fetch functions, in ms. */
  mockLatencyMs: 350,
  /** How long a toast stays on screen, in ms. */
  toastDurationMs: 5000,
  /** Keyboard shortcut that focuses global search. */
  searchShortcutKey: 'k',
} as const;
