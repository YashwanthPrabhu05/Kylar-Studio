import { useMemo } from 'react';
import { useAsync } from '@/hooks/useAsync';
import { useDataVersion } from '@/hooks/useDataVersion';
import { useSession } from '@/features/session/useSession';
import {
  addReply,
  addThread,
  createReview,
  fetchProjectReviews,
  fetchReviewDetail,
  fetchReviews,
  rerequestReview,
  REVIEWS_TOPIC,
  setReviewStatus,
  setThreadResolved,
  submitDecision,
} from './data';
import type { Decision, NewReviewInput, ReviewStatus } from './types';

export function useReviews() {
  const version = useDataVersion(REVIEWS_TOPIC);
  return useAsync(fetchReviews, [version]);
}

export function useProjectReviews(slug: string) {
  const version = useDataVersion(REVIEWS_TOPIC);
  return useAsync(() => fetchProjectReviews(slug), [slug, version]);
}

export function useReviewDetail(slug: string, number: number) {
  const version = useDataVersion(REVIEWS_TOPIC);
  return useAsync(() => fetchReviewDetail(slug, number), [slug, number, version]);
}

/** The signed-in person and role as an `{ id, role }` pair for the access helpers. */
export function useActor() {
  const { actorId, role } = useSession();
  return useMemo(() => ({ id: actorId, role }), [actorId, role]);
}

/** Review mutations performed as the current person. Reading hooks refresh afterwards. */
export function useReviewActions() {
  const { id: actorId } = useActor();
  return useMemo(
    () => ({
      create: (input: NewReviewInput) => createReview(input, actorId),
      comment: (reviewId: string, text: string, pin?: { screenId: string; x: number; y: number }) => addThread(reviewId, actorId, text, pin),
      reply: (threadId: string, text: string) => addReply(threadId, actorId, text),
      resolve: setThreadResolved,
      decide: (reviewId: string, decision: Decision, summary: string) => submitDecision(reviewId, actorId, decision, summary),
      setStatus: (reviewId: string, status: ReviewStatus) => setReviewStatus(reviewId, actorId, status),
      rerequest: (reviewId: string) => rerequestReview(reviewId, actorId),
    }),
    [actorId],
  );
}

