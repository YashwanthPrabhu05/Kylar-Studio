import type { PersonRef } from '@/features/members/types';

export type NotificationKind = 'review' | 'issue' | 'release' | 'mention';

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  /** Who caused it; null for system events such as a published release. */
  actor: PersonRef | null;
  /** Verb phrase after the actor, e.g. "requested changes on". */
  text: string;
  /** What it is about, shown in bold, e.g. "Payment v4". */
  target: string;
  /** Where the notification leads. */
  to: string;
  at: string;
  read: boolean;
}
