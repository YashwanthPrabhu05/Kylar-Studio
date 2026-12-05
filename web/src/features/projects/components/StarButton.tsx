import { memo } from 'react';
import { copy } from '@/config/copy';
import { cn } from '@/lib/cn';
import { Icon } from '@/components/ui/Icon';

interface StarButtonProps {
  name: string;
  starred: boolean;
  onToggle: () => void;
}

export const StarButton = memo(function StarButton({ name, starred, onToggle }: StarButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={starred}
      aria-label={starred ? copy.projects.unstar(name) : copy.projects.star(name)}
      onClick={onToggle}
      className="relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-md text-fg-muted hover:bg-hover hover:text-fg"
    >
      <Icon name="star" className={cn(starred && 'fill-star stroke-star')} />
    </button>
  );
});
