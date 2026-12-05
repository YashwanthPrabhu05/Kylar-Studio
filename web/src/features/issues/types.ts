import type { Label } from '@/config/labels';
import type { WorkflowStatus } from '@/config/status';
import type { Comment } from '@/features/discussion/types';
import type { PersonRef } from '@/features/members/types';

export type IssueStatus = Extract<WorkflowStatus, 'open' | 'closed'>;

export interface IssueScreen {
  id: string;
  name: string;
  version: number;
}

export interface Issue {
  id: string;
  number: number;
  projectSlug: string;
  title: string;
  status: IssueStatus;
  author: PersonRef;
  assignee: PersonRef | null;
  labels: Label[];
  screen: IssueScreen | null;
  /** The opening message; shown as the first comment. */
  body: string;
  createdAt: string;
  updatedAt: string;
  /** Comments after the opening message. */
  commentCount: number;
}

export interface IssueEvent {
  id: string;
  kind: 'closed' | 'reopened';
  actor: PersonRef;
  at: string;
}

export type IssueTimelineEntry =
  | { kind: 'comment'; id: string; at: string; comment: Comment }
  | { kind: 'event'; id: string; at: string; event: IssueEvent };

export interface IssueDetail {
  issue: Issue;
  timeline: IssueTimelineEntry[];
}

export interface NewIssueInput {
  projectSlug: string;
  title: string;
  description: string;
  screenId: string | null;
  assigneeId: string | null;
  labels: Label[];
}
