import { useAsync } from '@/hooks/useAsync';
import { useDataVersion } from '@/hooks/useDataVersion';
import { PROJECTS_TOPIC } from '@/features/projects/data';
import { NOTIFICATIONS_TOPIC } from '@/features/notifications/data';
import { REVIEWS_TOPIC } from '@/features/reviews/data';
import { fetchSidebarSummary } from './data';

export function useSidebarSummary() {
  const projectsVersion = useDataVersion(PROJECTS_TOPIC);
  const reviewsVersion = useDataVersion(REVIEWS_TOPIC);
  const notificationsVersion = useDataVersion(NOTIFICATIONS_TOPIC);
  return useAsync(fetchSidebarSummary, [projectsVersion, reviewsVersion, notificationsVersion]);
}

export type SidebarSummaryState = ReturnType<typeof useSidebarSummary>;
