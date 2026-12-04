import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { toneStyles, type Tone } from './tones';

interface PillProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

/** Rounded status chip: "In review", "Approved", "Open". */
export function Pill({ tone = 'neutral', children, className }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center gap-1 rounded-pill px-2.5 text-xs font-medium whitespace-nowrap',
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
