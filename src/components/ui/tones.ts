export type Tone = 'success' | 'warning' | 'danger' | 'violet' | 'accent' | 'neutral';

/** Soft background + text colour for each status tone. Shared by Pill and IconTile. */
export const toneStyles: Record<Tone, string> = {
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
  violet: 'bg-violet-soft text-violet',
  accent: 'bg-accent-soft text-accent',
  neutral: 'bg-neutral-soft text-fg-muted',
};
