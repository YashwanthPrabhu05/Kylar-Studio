import type { Label } from '@/config/labels';
import type { WorkflowStatus } from '@/config/status';
import type { Comment } from '@/features/discussion/types';
import type { PersonRef } from '@/features/members/types';
import type { ProjectSource } from '@/features/projects/types';

export type ReviewStatus = Extract<WorkflowStatus, 'draft' | 'open' | 'changes_requested' | 'approved' | 'closed'>;
export type ReviewerState = 'pending' | 'approved' | 'changes' | 'comment';
export type Decision = 'comment' | 'approve' | 'changes';

export interface Reviewer {
  person: PersonRef;
  state: ReviewerState;
}

export interface ReviewScreen {
  id: string;
  name: string;
  version: number;
}

export interface Review {
  id: string;
  number: number;
  projectSlug: string;
  source: ProjectSource;
  title: string;
  status: ReviewStatus;
  author: PersonRef;
  reviewers: Reviewer[];
  description: string;
  screens: ReviewScreen[];
  labels: Label[];
  targetRelease: string | null;
  createdAt: string;
  updatedAt: string;
  /** Threads plus replies. */
  commentCount: number;
  /** Written by the reviewer who last requested changes. */
  summary: string;
}

/** A comment on the review, optionally pinned to a spot on a screen. */
export interface Thread extends Comment {
  /** 1-based number shown on the screen; null for a plain comment. */
  pin: number | null;
  screenId: string | null;
  /** Position of the pin as a percentage of the preview. */
  x: number;
  y: number;
  resolved: boolean;
  replies: Comment[];
}

export type ReviewEventKind =
  | 'opened'
  | 'ready'
  | 'approved'
  | 'changes'
  | 'commented'
  | 'closed'
  | 'reopened'
  | 'rerequested'
  | 'revoked';

export interface ReviewEvent {
  id: string;
  kind: ReviewEventKind;
  actor: PersonRef;
  at: string;
  /** Summary text attached to a decision. */
  text: string;
}

export type TimelineEntry =
  | { kind: 'thread'; id: string; at: string; thread: Thread }
  | { kind: 'event'; id: string; at: string; event: ReviewEvent };

export interface ReviewDetail {
  review: Review;
  timeline: TimelineEntry[];
}

export interface NewReviewInput {
  projectSlug: string;
  title: string;
  description: string;
  screenIds: string[];
  reviewerIds: string[];
  labels: Label[];
  targetRelease: string | null;
  draft: boolean;
}
