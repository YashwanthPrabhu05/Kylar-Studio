import { cn } from '@/lib/cn';

export type AvatarTone = 'blue' | 'green' | 'purple' | 'amber' | 'red' | 'gray';
export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

const toneClass: Record<AvatarTone, string> = {
  blue: 'bg-accent-soft text-accent',
  green: 'bg-success-soft text-success',
  purple: 'bg-violet-soft text-violet',
  amber: 'bg-warning-soft text-warning',
  red: 'bg-danger-soft text-danger',
  gray: 'bg-neutral-soft text-fg',
};

const sizeClass: Record<AvatarSize, string> = {
  sm: 'size-6 text-[10px]',
  md: 'size-8 text-xs',
  lg: 'size-10 text-sm',
  xl: 'size-14 text-lg',
};

interface AvatarProps {
  initials: string;
  /** Full name, announced to screen readers. Omit when the name is shown beside the avatar. */
  name?: string;
  tone?: AvatarTone;
  size?: AvatarSize;
  className?: string;
}

export function Avatar({ initials, name, tone = 'blue', size = 'md', className }: AvatarProps) {
  return (
    <span
      role={name ? 'img' : undefined}
      aria-label={name}
      aria-hidden={name ? undefined : true}
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold',
        toneClass[tone],
        sizeClass[size],
        className,
      )}
    >
      {initials}
    </span>
  );
}
