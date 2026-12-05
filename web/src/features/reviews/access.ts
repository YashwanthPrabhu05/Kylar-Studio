import { can } from '@/features/session/permissions';
import type { Role } from '@/features/session/types';
import type { Review } from './types';

interface Actor {
  role: Role;
  id: string;
}

/** Developers only see approved reviews. */
export const canView = (actor: Actor, review: Review): boolean => actor.role !== 'developer' || review.status === 'approved';

export const canComment = (actor: Actor, review: Review): boolean => can(actor.role, 'comment') && review.status !== 'closed';

const isOwner = (actor: Actor, review: Review): boolean => actor.role === 'admin' || review.author.id === actor.id;

/** Assigned reviewers and admins can decide, as long as the review is open and they did not write it. */
export const canDecide = (actor: Actor, review: Review): boolean =>
  can(actor.role, 'decide') &&
  (review.status === 'open' || review.status === 'changes_requested') &&
  review.author.id !== actor.id &&
  (actor.role === 'admin' || review.reviewers.some((item) => item.person.id === actor.id));

export const canMarkReady = (actor: Actor, review: Review): boolean =>
  review.status === 'draft' && can(actor.role, 'submit_review') && isOwner(actor, review);

export const canClose = (actor: Actor, review: Review): boolean =>
  (review.status === 'open' || review.status === 'changes_requested' || review.status === 'draft' || review.status === 'closed') &&
  isOwner(actor, review);

export const canRevoke = (actor: Actor, review: Review): boolean => review.status === 'approved' && actor.role === 'admin';

export const canRerequest = (actor: Actor, review: Review): boolean =>
  review.status === 'changes_requested' && can(actor.role, 'submit_review') && isOwner(actor, review);
