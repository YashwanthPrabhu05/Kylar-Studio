import type { Tone } from '@/components/ui/tones';
import { copy } from './copy';

export type Label = keyof typeof copy.labels;

/** Every label used on reviews and issues, with the tone of its chip. */
export const labelTone: Record<Label, Tone> = {
  design: 'accent',
  bug: 'danger',
  copy: 'neutral',
  blocker: 'danger',
  onboarding: 'violet',
  tokens: 'violet',
  a11y: 'warning',
  question: 'neutral',
};

export const labelNames = (Object.keys(labelTone) as Label[]).sort();
