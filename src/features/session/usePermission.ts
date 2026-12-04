import { can, type Permission } from './permissions';
import { useSession } from './useSession';

/** Whether the role currently in effect holds `permission`. */
export function usePermission(permission: Permission): boolean {
  return can(useSession().role, permission);
}
