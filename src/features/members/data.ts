import { bumpDataVersion } from '@/hooks/useDataVersion';
import { initialsOf } from '@/lib/initials';
import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import type { Role } from '@/features/session/types';
import type { Member, PendingInvite, PersonRef, ProjectMember } from './types';

export const MEMBERS_TOPIC = 'members';

const person = (id: string, name: string, color: Member['color'], role: Role): Member => ({
  id,
  name,
  initials: initialsOf(name),
  color,
  role,
  email: `${name.toLowerCase().replace(' ', '.')}@kylar.studio`,
});

/** Everyone who ever existed, so records that mention a removed member still resolve. */
const everyone: Member[] = [
  person('u1', 'Priya Nair', 'blue', 'designer'),
  person('u2', 'Sam Carter', 'green', 'manager'),
  person('u3', 'Dev Rao', 'purple', 'developer'),
  person('u4', 'Mira Chen', 'amber', 'designer'),
  person('u5', 'Lena Ortiz', 'red', 'admin'),
  person('u6', 'Ana Ruiz', 'blue', 'manager'),
  person('u7', 'Jonas Weber', 'gray', 'developer'),
  person('u8', 'Kiko Tanaka', 'green', 'designer'),
];

let members: Member[] = [...everyone];
let invites: PendingInvite[] = [
  { id: 'inv1', email: 'noor.ali@kylar.studio', role: 'designer', invitedAt: minutesAgo(1500) },
  { id: 'inv2', email: 'tom.hale@kylar.studio', role: 'developer', invitedAt: minutesAgo(300) },
];

let counter = 0;
const finish = () => bumpDataVersion(MEMBERS_TOPIC);

/** Swap each function body for a real API call; callers stay unchanged. */
export function fetchMembers(): Promise<Member[]> {
  return simulateRequest([...members]);
}

export function fetchInvites(): Promise<PendingInvite[]> {
  return simulateRequest([...invites]);
}

/** True when the address already belongs to a member or a pending invite. Used for form validation. */
export const emailInUse = (email: string): boolean => {
  const needle = email.trim().toLowerCase();
  return members.some((item) => item.email === needle) || invites.some((item) => item.email === needle);
};

export async function inviteMember(email: string, role: Role): Promise<void> {
  await simulateRequest(null);
  invites = [{ id: `inv${++counter + 100}`, email: email.trim().toLowerCase(), role, invitedAt: new Date().toISOString() }, ...invites];
  finish();
}

export async function revokeInvite(id: string): Promise<void> {
  await simulateRequest(null);
  invites = invites.filter((item) => item.id !== id);
  finish();
}

export async function resendInvite(id: string): Promise<void> {
  await simulateRequest(null);
  invites = invites.map((item) => (item.id === id ? { ...item, invitedAt: new Date().toISOString() } : item));
  finish();
}

export async function changeMemberRole(id: string, role: Role): Promise<void> {
  await simulateRequest(null);
  members = members.map((item) => (item.id === id ? { ...item, role } : item));
  finish();
}

export async function removeMember(id: string): Promise<void> {
  await simulateRequest(null);
  members = members.filter((item) => item.id !== id);
  finish();
}

const projectRoles: Record<string, ReadonlyArray<readonly [string, Role]>> = {
  'crea-portfolio': [['u4', 'designer'], ['u6', 'manager'], ['u3', 'developer']],
  'checkout-app': [['u1', 'designer'], ['u2', 'manager'], ['u3', 'developer'], ['u5', 'admin']],
  onboarding: [['u1', 'designer'], ['u2', 'manager']],
  'design-system': [['u4', 'designer'], ['u6', 'manager'], ['u7', 'developer'], ['u5', 'admin']],
  'settings-revamp': [['u8', 'designer'], ['u2', 'manager']],
  'mobile-wallet': [['u4', 'designer'], ['u6', 'manager'], ['u3', 'developer']],
  'marketing-site': [['u8', 'designer']],
};

/** Synchronous lookup used by other features' mock data to embed people in records. */
export function personRef(id: string): PersonRef {
  const found = everyone.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown member ${id}`);
  return { id: found.id, name: found.name, initials: found.initials, color: found.color };
}

export function fetchProjectMembers(projectSlug: string): Promise<ProjectMember[]> {
  const active = new Set(members.map((item) => item.id));
  return simulateRequest(
    (projectRoles[projectSlug] ?? []).filter(([id]) => active.has(id)).map(([id, role]) => ({ ...personRef(id), role })),
  );
}
