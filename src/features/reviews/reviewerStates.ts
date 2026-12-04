import { copy } from '@/config/copy';
import type { Tone } from '@/components/ui/tones';
import type { ReviewerState, ReviewEventKind } from './types';

export const reviewerStateMeta: Record<ReviewerState, { label: string; tone: Tone }> = {
  pending: { label: copy.reviews.detail.reviewerState.pending, tone: 'neutral' },
  approved: { label: copy.reviews.detail.reviewerState.approved, tone: 'violet' },
  changes: { label: copy.reviews.detail.reviewerState.changes, tone: 'danger' },
  comment: { label: copy.reviews.detail.reviewerState.comment, tone: 'accent' },
};

export const eventText: Record<ReviewEventKind, string> = copy.reviews.events;
