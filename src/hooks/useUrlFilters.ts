import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Filter state stored in the URL query so it survives reloads and can be shared.
 * `defaults` lists every key; values equal to the default are left out of the URL.
 * `allowed` restricts a key to known values, so a hand-edited URL falls back to the default.
 * Keys in `persist` (a selected tab, say) survive `clear` and do not count as filters.
 */
export function useUrlFilters<T extends Record<string, string>>(
  defaults: T,
  allowed: Partial<Record<keyof T, readonly string[]>> = {},
  persist: readonly (keyof T)[] = [],
) {
  const [params, setParams] = useSearchParams();

  const filters = useMemo(() => {
    const next: Record<string, string> = { ...defaults };
    for (const key of Object.keys(defaults)) {
      const value = params.get(key);
      const list = allowed[key as keyof T];
      if (value !== null && (!list || list.includes(value))) next[key] = value;
    }
    return next as T;
  }, [params, defaults, allowed]);

  const update = useCallback(
    (patch: Partial<T>) =>
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          Object.entries(patch).forEach(([key, value]) => {
            if (!value || value === defaults[key]) next.delete(key);
            else next.set(key, String(value));
          });
          return next;
        },
        { replace: true },
      ),
    [setParams, defaults],
  );

  const filterKeys = useMemo(() => Object.keys(defaults).filter((key) => !persist.includes(key)), [defaults, persist]);
  const isFiltered = filterKeys.some((key) => filters[key] !== defaults[key]);
  const clear = useCallback(
    () => update(Object.fromEntries(filterKeys.map((key) => [key, defaults[key]])) as Partial<T>),
    [update, filterKeys, defaults],
  );

  return { filters, update, clear, isFiltered };
}
