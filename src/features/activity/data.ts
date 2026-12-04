import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import type { ActivityEvent } from './types';

const event = (id: string, projectSlug: string, actor: string, verb: string, target: string, minutes: number, to?: string): ActivityEvent => ({
  id,
  projectSlug,
  actor,
  verb,
  target,
  at: minutesAgo(minutes),
  to,
});

const events: ActivityEvent[] = [
  event('a1', 'checkout-app', 'Sam', 'approved', 'Cart v3', 60),
  event('a2', 'checkout-app', 'Mira', 'requested review on', 'Add payment error state #12', 120, '/projects/checkout-app/reviews'),
  event('a3', 'checkout-app', 'Priya', 'uploaded', 'Payment v4', 25),
  event('a4', 'checkout-app', 'Dev', 'downloaded assets from', 'Checkout v1.2', 420),
  event('a5', 'checkout-app', 'Sam', 'requested changes on', 'Payment v4', 240),
  event('a6', 'design-system', 'Lena', 'published', 'Design system v2.3', 1080),
  event('a7', 'onboarding', 'Priya', 'created', 'Welcome screen', 186),
  event('a8', 'settings-revamp', 'Kiko', 'uploaded', 'Profile header v3', 1500),
];

const newestFirst = (list: ActivityEvent[]) => [...list].sort((a, b) => b.at.localeCompare(a.at));

/** Swap each function body for a real API call; callers stay unchanged. */
export function fetchActivity(): Promise<ActivityEvent[]> {
  return simulateRequest(newestFirst(events));
}

export function fetchProjectActivity(projectSlug: string): Promise<ActivityEvent[]> {
  return simulateRequest(newestFirst(events.filter((item) => item.projectSlug === projectSlug)));
}
