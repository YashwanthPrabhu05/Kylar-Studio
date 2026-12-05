import type { PersonRef } from '@/features/members/types';

export interface AuditEntry {
  id: string;
  actor: PersonRef;
  /** Verb phrase, e.g. "approved". */
  action: string;
  /** What was acted on, e.g. "Cart v3". */
  target: string;
  at: string;
}
