import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';
import type { IconName } from './iconPaths';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  /** Required: icon-only controls need an accessible name. */
  label: string;
}

export const iconButtonStyles =
  'relative inline-flex size-10 shrink-0 items-center justify-center rounded-pill text-fg transition-colors duration-(--duration-fast) hover:bg-hover';

export function IconButton({ icon, label, className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button type={type} aria-label={label} className={cn(iconButtonStyles, className)} {...rest}>
      <Icon name={icon} size="lg" />
    </button>
  );
}
