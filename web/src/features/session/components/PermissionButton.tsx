import type { ButtonHTMLAttributes } from 'react';
import { Button } from '@/components/ui/Button';
import { Tooltip } from '@/components/ui/Tooltip';
import type { IconName } from '@/components/ui/iconPaths';
import type { ButtonSize, ButtonVariant } from '@/components/ui/buttonStyles';
import { copy } from '@/config/copy';
import type { Permission } from '../permissions';
import { usePermission } from '../usePermission';

interface PermissionButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  permission: Permission;
  onClick: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
}

/** A button that is disabled, with the reason in a tooltip, for roles without `permission`. */
export function PermissionButton({ permission, onClick, children, ...rest }: PermissionButtonProps) {
  const allowed = usePermission(permission);
  if (allowed) {
    return (
      <Button onClick={onClick} {...rest}>
        {children}
      </Button>
    );
  }
  return (
    <Tooltip content={copy.permissions.denied[permission]}>
      <Button aria-disabled="true" {...rest}>
        {children}
      </Button>
    </Tooltip>
  );
}
