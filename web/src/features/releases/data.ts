import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import type { Release } from './types';

const releases: Release[] = [
  { id: 'rel2', projectSlug: 'checkout-app', name: 'Checkout v1.2', tag: 'v1.2', screenCount: 18, publishedAt: minutesAgo(180) },
  { id: 'rel1', projectSlug: 'design-system', name: 'Design system v2.3', tag: 'v2.3', screenCount: 64, publishedAt: minutesAgo(1080) },
];

/** Swap the body for a real API call; callers stay unchanged. */
export function fetchReleases(): Promise<Release[]> {
  return simulateRequest(releases);
}
