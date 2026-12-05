import type { Label } from '@/config/labels';
import type { Role } from '@/features/session/types';
import type { Review, ReviewStatus } from './types';

export type ReviewTab = 'needs' | 'mine' | 'all';

export interface ReviewFilters {
  [key: string]: string;
  tab: ReviewTab;
  q: string;
  status: ReviewStatus | 'all';
  project: string;
  label: Label | 'all';
}

export const defaultReviewFilters: ReviewFilters = { tab: 'all', q: '', status: 'all', project: 'all', label: 'all' };

export const reviewTabs: readonly ReviewTab[] = ['needs', 'mine', 'all'];
export const reviewStatuses: readonly ReviewStatus[] = ['draft', 'open', 'changes_requested', 'approved', 'closed'];

const matchesQuery = (review: Review, q: string): boolean => {
  const needle = q.trim().toLowerCase();
  return !needle || `${review.title} ${review.projectSlug} #${review.number}`.toLowerCase().includes(needle);
};

/** Developers only see approved reviews. */
export const visibleReviews = (reviews: readonly Review[], role: Role): Review[] =>
  role === 'developer' ? reviews.filter((item) => item.status === 'approved') : [...reviews];

export function filterReviews(reviews: readonly Review[], filters: ReviewFilters, actorId: string): Review[] {
  return reviews
    .filter((review) => {
      if (filters.tab === 'mine' && review.author.id !== actorId) return false;
      if (filters.tab === 'needs') {
        const mine = review.reviewers.find((item) => item.person.id === actorId);
        if (!mine || mine.state !== 'pending' || review.status !== 'open') return false;
      }
      if (filters.status !== 'all' && review.status !== filters.status) return false;
      if (filters.project !== 'all' && review.projectSlug !== filters.project) return false;
      if (filters.label !== 'all' && !review.labels.includes(filters.label)) return false;
      return matchesQuery(review, filters.q);
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export type ProjectReviewState = 'open' | 'closed';
export type ProjectReviewSort = 'new' | 'old' | 'talk';

export interface ProjectReviewFilters {
  [key: string]: string;
  state: ProjectReviewState;
  q: string;
  sort: ProjectReviewSort;
}

export const defaultProjectReviewFilters: ProjectReviewFilters = { state: 'open', q: '', sort: 'new' };

export const isOpenReview = (review: Review): boolean => review.status !== 'closed' && review.status !== 'approved';

const sorters: Record<ProjectReviewSort, (a: Review, b: Review) => number> = {
  new: (a, b) => b.createdAt.localeCompare(a.createdAt),
  old: (a, b) => a.createdAt.localeCompare(b.createdAt),
  talk: (a, b) => b.commentCount - a.commentCount,
};

export const filterProjectReviews = (reviews: readonly Review[], filters: ProjectReviewFilters): Review[] =>
  reviews
    .filter((review) => (filters.state === 'open') === isOpenReview(review) && matchesQuery(review, filters.q))
    .sort(sorters[filters.sort]);
