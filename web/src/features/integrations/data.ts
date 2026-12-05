import { bumpDataVersion } from '@/hooks/useDataVersion';
import { simulateRequest } from '@/lib/delay';
import type { Integration, IntegrationId } from './types';

export const INTEGRATIONS_TOPIC = 'integrations';

let integrations: Integration[] = [
  { id: 'figma', connected: true },
  { id: 'claude', connected: true },
  { id: 'slack', connected: false },
];

/** Swap each function body for a real API call; callers stay unchanged. */
export function fetchIntegrations(): Promise<Integration[]> {
  return simulateRequest([...integrations]);
}

export async function setIntegrationConnected(id: IntegrationId, connected: boolean): Promise<void> {
  await simulateRequest(null);
  integrations = integrations.map((item) => (item.id === id ? { ...item, connected } : item));
  bumpDataVersion(INTEGRATIONS_TOPIC);
}
