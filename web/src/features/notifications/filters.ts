import { dayGroupOf, type DayGroup } from '@/lib/time';
import type { AppNotification } from './types';

export type NotificationTab = 'all' | 'unread' | 'mentions';
export const notificationTabs: readonly NotificationTab[] = ['all', 'unread', 'mentions'];

const matchers: Record<NotificationTab, (item: AppNotification) => boolean> = {
  all: () => true,
  unread: (item) => !item.read,
  mentions: (item) => item.kind === 'mention',
};

export const filterNotifications = (items: readonly AppNotification[], tab: NotificationTab): AppNotification[] =>
  items.filter(matchers[tab]);

const dayGroups: readonly DayGroup[] = ['today', 'yesterday', 'earlier'];

export const groupByDay = (items: readonly AppNotification[]): { group: DayGroup; items: AppNotification[] }[] =>
  dayGroups
    .map((group) => ({ group, items: items.filter((item) => dayGroupOf(item.at) === group) }))
    .filter((entry) => entry.items.length > 0);
