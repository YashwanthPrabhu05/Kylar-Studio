import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import type { IconName } from '@/components/ui/iconPaths';
import { Tooltip } from '@/components/ui/Tooltip';
import { buttonStyles, type ButtonSize, type ButtonVariant } from '@/components/ui/buttonStyles';
import { copy } from '@/config/copy';
import type { Permission } from '../permissions';
import { usePermission } from '../usePermission';

interface PermissionLinkProps {
  permission: Permission;
  to: string;
  icon?: IconName;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

/** A link styled as a button. Roles without `permission` see it disabled, with the reason in a tooltip. */
export function PermissionLink({ permission, to, icon, variant = 'primary', size, children }: PermissionLinkProps) {
  const allowed = usePermission(permission);
  if (allowed) {
    return (
      <Link to={to} className={buttonStyles({ variant, size })}>
        {icon && <Icon name={icon} />}
        {children}
      </Link>
    );
  }
  return (
    <Tooltip content={copy.permissions.denied[permission]}>
      <Button variant={variant} size={size} icon={icon} aria-disabled="true">
        {children}
      </Button>
    </Tooltip>
  );
}
