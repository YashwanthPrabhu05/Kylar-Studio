import { useSyncExternalStore } from 'react';

const versions = new Map<string, number>();
const listeners = new Set<() => void>();

/** Call after a mutation so every hook reading `topic` refetches. */
export function bumpDataVersion(topic: string): void {
  versions.set(topic, (versions.get(topic) ?? 0) + 1);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** A number that changes whenever `topic` is mutated. Pass it in a fetch hook's deps. */
export function useDataVersion(topic: string): number {
  return useSyncExternalStore(subscribe, () => versions.get(topic) ?? 0);
}
