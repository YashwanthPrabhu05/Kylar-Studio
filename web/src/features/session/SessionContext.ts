import { createContext } from 'react';
import type { Role, User } from './types';

export interface SessionValue {
  /** Null while the session loads. */
  user: User | null;
  /** The role currently in effect; can be previewed without changing the user. */
  role: Role;
  /** Id of the person acting: the signed-in user, or the sample person for a previewed role. */
  actorId: string;
  setRole: (role: Role) => void;
}

export const SessionContext = createContext<SessionValue | null>(null);
