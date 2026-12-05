import { useAsync } from '@/hooks/useAsync';
import { fetchAuditLog } from './data';

export const useAuditLog = () => useAsync(fetchAuditLog);
