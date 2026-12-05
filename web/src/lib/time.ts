import { copy } from '@/config/copy';

const MINUTE = 60_000;

/** ISO timestamp for `minutes` before now. Used by mock data. */
export const minutesAgo = (minutes: number): string => new Date(Date.now() - minutes * MINUTE).toISOString();

/** "12 min ago", "3 h ago", "Yesterday", "2 d ago", "3 w ago". */
export function formatRelative(iso: string): string {
  const minutes = (Date.now() - new Date(iso).getTime()) / MINUTE;
  if (minutes < 60) return copy.time.minutesAgo(Math.max(1, Math.round(minutes)));
  const hours = minutes / 60;
  if (hours < 24) return copy.time.hoursAgo(Math.round(hours));
  const days = Math.floor(hours / 24);
  if (days === 1) return copy.time.yesterday;
  return days < 7 ? copy.time.daysAgo(days) : copy.time.weeksAgo(Math.round(days / 7));
}

export type DayPart = 'morning' | 'afternoon' | 'evening';

export const dayPartOf = (hour: number): DayPart => (hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening');

/** "Mon, 18 Nov 2026". */
export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

/** "Nov". */
export const formatMonth = (iso: string): string => new Date(iso).toLocaleDateString('en-GB', { month: 'short' });

export type DayGroup = 'today' | 'yesterday' | 'earlier';

const DAY = 86_400_000;

/** Which calendar-day bucket a timestamp falls in, for grouped lists. */
export function dayGroupOf(iso: string): DayGroup {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const time = new Date(iso).getTime();
  if (time >= startOfToday) return 'today';
  return time >= startOfToday - DAY ? 'yesterday' : 'earlier';
}
