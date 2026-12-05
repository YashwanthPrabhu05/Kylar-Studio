export const roles = ['designer', 'manager', 'developer', 'admin'] as const;
export type Role = (typeof roles)[number];

const avatarColors = ['blue', 'green', 'purple', 'amber', 'red', 'gray'] as const;
export type AvatarColor = (typeof avatarColors)[number];

export interface User {
  id: string;
  name: string;
  initials: string;
  email: string;
  color: AvatarColor;
  role: Role;
}
