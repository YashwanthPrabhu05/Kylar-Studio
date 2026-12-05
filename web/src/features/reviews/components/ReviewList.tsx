import type { ReactNode } from 'react';
import type { Review } from '../types';
import { ReviewRow } from './ReviewRow';

interface ReviewListProps {
  reviews: readonly Review[];
  showProject?: boolean;
  /** Renders the action for one row. */
  rowAction?: (review: Review) => ReactNode;
}

export function ReviewList({ reviews, showProject, rowAction }: ReviewListProps) {
  return (
    <ul>
      {reviews.map((review) => (
        <ReviewRow key={review.id} review={review} showProject={showProject} action={rowAction?.(review)} />
      ))}
    </ul>
  );
}
