import { useAsync } from '@/hooks/useAsync';
import { fetchActivity, fetchProjectActivity } from './data';

export const useActivity = () => useAsync(fetchActivity);

export const useProjectActivity = (projectSlug: string) =>
  useAsync(() => fetchProjectActivity(projectSlug), [projectSlug]);
