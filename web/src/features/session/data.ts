import { bumpDataVersion } from '@/hooks/useDataVersion';
import { initialsOf } from '@/lib/initials';
import { simulateRequest } from '@/lib/delay';
import type { User } from './types';

export const SESSION_TOPIC = 'session';

let currentUser: User = {
  id: 'u1',
  name: 'Priya Nair',
  initials: 'PN',
  email: 'priya.nair@kylar.studio',
  color: 'blue',
  role: 'designer',
};

/** Swap the body for a real API call; callers stay unchanged. */
export function fetchCurrentUser(): Promise<User> {
  return simulateRequest(currentUser);
}

export async function updateCurrentUser(name: string): Promise<void> {
  await simulateRequest(null);
  currentUser = { ...currentUser, name, initials: initialsOf(name) };
  bumpDataVersion(SESSION_TOPIC);
}
