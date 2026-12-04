import { useAsync } from '@/hooks/useAsync';
import { fetchReleases } from './data';

export const useReleases = () => useAsync(fetchReleases);
