import { cn } from '@/lib/cn';
import { iconPaths, type IconName } from './iconPaths';

export type IconSize = 'sm' | 'md' | 'lg';

const sizeClass: Record<IconSize, string> = {
  sm: 'size-3.5',
  md: 'size-4',
  lg: 'size-5',
};

interface IconProps {
  name: IconName;
  size?: IconSize;
  className?: string;
}

/** Decorative icon. Pair with visible text or an aria-label on the control that wraps it. */
export function Icon({ name, size = 'md', className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', sizeClass[size], className)}
    >
      {iconPaths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
