import { useAsync } from '@/hooks/useAsync';
import { useDataVersion } from '@/hooks/useDataVersion';
import { fetchIntegrations, INTEGRATIONS_TOPIC } from './data';

export function useIntegrations() {
  const version = useDataVersion(INTEGRATIONS_TOPIC);
  return useAsync(fetchIntegrations, [version]);
}

