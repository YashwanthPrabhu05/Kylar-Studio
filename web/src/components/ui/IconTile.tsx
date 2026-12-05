import { cn } from '@/lib/cn';
import { Icon } from './Icon';
import type { IconName } from './iconPaths';
import { toneStyles, type Tone } from './tones';

interface IconTileProps {
  icon: IconName;
  tone?: Tone;
}

/** Tinted icon square leading a list row. */
export function IconTile({ icon, tone = 'neutral' }: IconTileProps) {
  return (
    <span className={cn('inline-flex size-8 shrink-0 items-center justify-center rounded-md', toneStyles[tone])}>
      <Icon name={icon} />
    </span>
  );
}
