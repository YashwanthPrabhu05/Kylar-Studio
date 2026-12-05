import { useMemo } from 'react';
import { useAsync } from '@/hooks/useAsync';
import { useDataVersion } from '@/hooks/useDataVersion';
import { fetchNotifications, markAllNotificationsRead, markNotificationRead, NOTIFICATIONS_TOPIC } from './data';

export function useNotifications() {
  const version = useDataVersion(NOTIFICATIONS_TOPIC);
  return useAsync(fetchNotifications, [version]);
}

/** Mutations for notifications. Reading hooks refresh automatically afterwards. */
export function useNotificationActions() {
  return useMemo(() => ({ markRead: markNotificationRead, markAllRead: markAllNotificationsRead }), []);
}
