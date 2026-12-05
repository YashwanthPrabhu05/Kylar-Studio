import { useMemo, useState, type ReactNode } from 'react';
import { useAsync } from '@/hooks/useAsync';
import { useDataVersion } from '@/hooks/useDataVersion';
import { fetchCurrentUser, SESSION_TOPIC } from './data';
import { roleUsers } from './roleUsers';
import { SessionContext, type SessionValue } from './SessionContext';
import type { Role } from './types';

interface SessionProviderProps {
  children: ReactNode;
}

export function SessionProvider({ children }: SessionProviderProps) {
  const version = useDataVersion(SESSION_TOPIC);
  const state = useAsync(fetchCurrentUser, [version]);
  const [previewRole, setRole] = useState<Role | null>(null);
  const user = state.status === 'success' ? state.data : null;

  const value = useMemo<SessionValue>(() => {
    const role = previewRole ?? user?.role ?? 'designer';
    return { user, role, actorId: previewRole ? roleUsers[previewRole] : (user?.id ?? roleUsers[role]), setRole };
  }, [user, previewRole]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
