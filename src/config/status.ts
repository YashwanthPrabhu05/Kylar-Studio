import { copy } from './copy';
import type { Tone } from '@/components/ui/tones';

export type WorkflowStatus = 'draft' | 'in_review' | 'changes_requested' | 'approved' | 'open' | 'closed';

export interface StatusMeta {
  label: string;
  tone: Tone;
}

/** One lookup for every status pill in the app. */
export const statusMeta: Record<WorkflowStatus, StatusMeta> = {
  draft: { label: copy.status.draft, tone: 'neutral' },
  in_review: { label: copy.status.in_review, tone: 'warning' },
  changes_requested: { label: copy.status.changes_requested, tone: 'danger' },
  approved: { label: copy.status.approved, tone: 'violet' },
  open: { label: copy.status.open, tone: 'success' },
  closed: { label: copy.status.closed, tone: 'neutral' },
};
