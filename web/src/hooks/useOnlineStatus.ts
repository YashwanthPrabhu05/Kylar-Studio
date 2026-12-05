import { useCallback, useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();
let online = navigator.onLine;

function set(next: boolean): void {
  if (next === online) return;
  online = next;
  listeners.forEach((listener) => listener());
}

window.addEventListener('online', () => set(true));
window.addEventListener('offline', () => set(false));

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = (): boolean => online;

/** Actively probes the network, since the browser events can lag behind reality. */
async function recheck(): Promise<void> {
  try {
    await fetch(window.location.origin, { method: 'HEAD', cache: 'no-store' });
    set(true);
  } catch {
    set(false);
  }
}

export function useOnlineStatus(): { online: boolean; recheck: () => Promise<void> } {
  const current = useSyncExternalStore(subscribe, getSnapshot);
  return { online: current, recheck: useCallback(recheck, []) };
}
