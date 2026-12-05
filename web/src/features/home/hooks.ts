import { useAsync } from '@/hooks/useAsync';
import type { Role } from '@/features/session/types';
import { fetchActivityGraph, fetchAttentionItems } from './data';

export const useAttentionItems = (role: Role) => useAsync(() => fetchAttentionItems(role), [role]);

export const useActivityGraph = () => useAsync(fetchActivityGraph);
