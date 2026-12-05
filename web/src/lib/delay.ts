import { appConfig } from '@/config/app';
import { OfflineError } from './errors';

/** Resolves `value` after the mock network latency, or rejects offline. Used by every mock fetch function. */
export function simulateRequest<T>(value: T): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => (navigator.onLine ? resolve(value) : reject(new OfflineError())), appConfig.mockLatencyMs);
  });
}
