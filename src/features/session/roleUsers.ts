import type { Role } from './types';

/** Mock identities used when previewing a role from the account menu. */
export const roleUsers: Record<Role, string> = {
  designer: 'u1',
  manager: 'u2',
  developer: 'u3',
  admin: 'u5',
};
