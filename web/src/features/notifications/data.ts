import { bumpDataVersion } from '@/hooks/useDataVersion';
import { personRef } from '@/features/members/data';
import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import type { AppNotification, NotificationKind } from './types';

export const NOTIFICATIONS_TOPIC = 'notifications';

const note = (
  id: string,
  kind: NotificationKind,
  actorId: string | null,
  text: string,
  target: string,
  to: string,
  minutes: number,
  read: boolean,
): AppNotification => ({ id, kind, actor: actorId ? personRef(actorId) : null, text, target, to, at: minutesAgo(minutes), read });

let notifications: AppNotification[] = [
  note('n1', 'review', 'u2', 'requested changes on', 'Payment v4', '/projects/checkout-app/reviews/11', 127, false),
  note('n2', 'mention', 'u5', 'mentioned you in', 'Payment v4', '/projects/checkout-app/reviews/11', 400, false),
  note('n3', 'issue', 'u3', 'opened issue', '#14 Button label differs from design', '/projects/checkout-app/issues/14', 300, false),
  note('n4', 'release', null, 'was published:', 'Checkout v1.2', '/releases', 180, true),
  note('n5', 'review', 'u2', 'approved', 'Cart v3', '/projects/checkout-app/reviews/8', 1500, true),
  note('n6', 'mention', 'u2', 'mentioned you in', 'Gap between cards on mobile', '/projects/checkout-app/issues/21', 1700, true),
  note('n7', 'release', null, 'was published:', 'Design system v2.3', '/releases', 4300, true),
  note('n8', 'issue', 'u1', 'closed issue', '#19 Currency format on total', '/projects/checkout-app/issues/19', 5000, true),
];

/** Swap each function body for a real API call; callers stay unchanged. */
export function fetchNotifications(): Promise<AppNotification[]> {
  return simulateRequest([...notifications].sort((a, b) => b.at.localeCompare(a.at)));
}

export async function markNotificationRead(id: string): Promise<void> {
  await simulateRequest(null);
  notifications = notifications.map((item) => (item.id === id ? { ...item, read: true } : item));
  bumpDataVersion(NOTIFICATIONS_TOPIC);
}

export async function markAllNotificationsRead(): Promise<void> {
  await simulateRequest(null);
  notifications = notifications.map((item) => ({ ...item, read: true }));
  bumpDataVersion(NOTIFICATIONS_TOPIC);
}
