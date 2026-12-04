import type { AvatarColor, Role } from '@/features/session/types';

export interface Member {
  id: string;
  name: string;
  initials: string;
  color: AvatarColor;
  role: Role;
  email: string;
}

/** The few fields needed to show a person next to content. Embedded in other records. */
export type PersonRef = Pick<Member, 'id' | 'name' | 'initials' | 'color'>;

/** A workspace member with the role they hold inside one project. */
export interface ProjectMember extends PersonRef {
  role: Role;
}

export interface PendingInvite {
  id: string;
  email: string;
  role: Role;
  /** ISO timestamp of the latest send. */
  invitedAt: string;
}
