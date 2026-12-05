import type { PersonRef } from '@/features/members/types';

/** A message from a person. */
export interface Comment {
  id: string;
  author: PersonRef;
  text: string;
  /** ISO timestamp. */
  at: string;
}

/** A line in a timeline such as "Sam closed this review". */
export interface TimelineNote {
  id: string;
  actor: PersonRef;
  /** Already-translated verb phrase, e.g. "closed this review". */
  text: string;
  at: string;
}
