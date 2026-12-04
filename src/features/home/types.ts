import type { IconName } from '@/components/ui/iconPaths';
import type { Tone } from '@/components/ui/tones';

export interface AttentionItem {
  id: string;
  icon: IconName;
  tone: Tone;
  /** Short status label shown as a pill. */
  pill: string;
  title: string;
  context: string;
  at: string;
  to: string;
}

export interface ActivityDay {
  /** ISO date (midnight, local). */
  date: string;
  upload: number;
  review: number;
  comment: number;
}

export type ActivityGraphType = 'all' | 'upload' | 'review' | 'comment';
