import type { Role } from './types';

export type Permission =
  | 'create_project'
  | 'manage'
  | 'submit_review'
  | 'comment'
  | 'decide'
  | 'create_issue'
  | 'close_issue';

const permissionRoles: Record<Permission, readonly Role[]> = {
  create_project: ['designer', 'admin'],
  manage: ['admin'],
  submit_review: ['designer', 'admin'],
  comment: ['designer', 'manager', 'admin'],
  decide: ['manager', 'admin'],
  create_issue: ['designer', 'manager', 'developer', 'admin'],
  close_issue: ['designer', 'admin'],
};

export const can = (role: Role, permission: Permission): boolean => permissionRoles[permission].includes(role);

export const permissions = Object.keys(permissionRoles) as Permission[];
