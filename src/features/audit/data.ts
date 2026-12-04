import { personRef } from '@/features/members/data';
import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import type { AuditEntry } from './types';

const entry = (id: string, actorId: string, action: string, target: string, minutes: number): AuditEntry => ({
  id,
  actor: personRef(actorId),
  action,
  target,
  at: minutesAgo(minutes),
});

const entries: AuditEntry[] = [
  entry('a1', 'u2', 'requested changes on', 'Payment v4', 127),
  entry('a2', 'u1', 'opened review', 'Add payment error state', 90),
  entry('a3', 'u5', 'published release', 'Checkout v1.2', 180),
  entry('a4', 'u5', 'changed the role of Jonas Weber to', 'Developer', 600),
  entry('a5', 'u2', 'approved', 'Cart v3', 1500),
  entry('a6', 'u5', 'invited', 'noor.ali@kylar.studio', 1500),
  entry('a7', 'u4', 'created project', 'crea-portfolio', 2900),
  entry('a8', 'u1', 'closed issue', '#19 Currency format on total', 2900),
  entry('a9', 'u5', 'connected', 'Figma', 4300),
  entry('a10', 'u6', 'approved', 'Tokens update', 5000),
  entry('a11', 'u5', 'published release', 'Design system v2.3', 5200),
  entry('a12', 'u5', 'removed', 'a former member', 9000),
];

/** Swap the body for a real API call; callers stay unchanged. */
export function fetchAuditLog(): Promise<AuditEntry[]> {
  return simulateRequest(entries);
}
