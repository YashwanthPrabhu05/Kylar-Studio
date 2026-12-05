import type { ReactNode } from 'react';
import { Icon } from './Icon';
import type { IconName } from './iconPaths';

interface BadgeProps {
  icon?: IconName;
  children: ReactNode;
}

/** Outlined metadata chip, e.g. a project's source ("Figma"). */
export function Badge({ icon, children }: BadgeProps) {
  return (
    <span className="inline-flex h-6 items-center gap-1 rounded-md border border-line bg-surface-muted px-2 text-xs font-medium whitespace-nowrap">
      {icon && <Icon name={icon} size="sm" />}
      {children}
    </span>
  );
}
