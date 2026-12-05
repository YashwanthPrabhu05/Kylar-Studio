import type { ActivityDay, ActivityGraphType } from './types';

const DAY_MS = 86_400_000;

const hash = (n: number): number => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const startOfDay = (time: number): number => new Date(time).setHours(0, 0, 0, 0);

/** Deterministic sample data for the last ~year, shaped like API rows. */
export function buildActivityDays(): ActivityDay[] {
  const last = startOfDay(Date.now());
  const first = last - (52 * 7 + new Date(last).getDay()) * DAY_MS;
  const days: ActivityDay[] = [];
  for (let time = first, index = 0; time <= last; time += DAY_MS, index++) {
    const weekday = new Date(time).getDay();
    const age = (last - time) / DAY_MS;
    const day: ActivityDay = { date: new Date(time).toISOString(), upload: 0, review: 0, comment: 0 };
    const burst = age < 120 ? 0.34 : age < 240 ? 0.1 : 0.02;
    if (weekday > 0 && weekday < 6 && hash(index + 7) < burst) {
      const count = 1 + Math.floor(hash(index * 3 + 1) * (age < 30 ? 9 : 5));
      for (let k = 0; k < count; k++) {
        const r = hash(index * 17 + k * 5);
        day[r < 0.38 ? 'upload' : r < 0.68 ? 'review' : 'comment']++;
      }
    }
    days.push(day);
  }
  return days;
}

const dayValue = (day: ActivityDay, type: ActivityGraphType): number =>
  type === 'all' ? day.upload + day.review + day.comment : day[type];

/** Month name to print above each week column, or "" where none fits (labels need ~3 columns of room). */
export function monthLabels(days: readonly ActivityDay[], format: (iso: string) => string): string[] {
  const weeks = Math.ceil(days.length / 7);
  const starts: number[] = [];
  for (let week = 0; week < weeks; week++) {
    const first = days[week * 7];
    const previous = days[(week - 1) * 7];
    if (first && (!previous || format(first.date) !== format(previous.date))) starts.push(week);
  }
  const labels = Array<string>(weeks).fill("");
  starts.forEach((week, index) => {
    const next = starts[index + 1] ?? weeks + 3;
    const day = days[week * 7];
    if (next - week >= 3 && day) labels[week] = format(day.date);
  });
  return labels;
}

export type HeatLevel = 0 | 1 | 2 | 3 | 4;

export interface GraphSummary {
  total: number;
  activeDays: number;
  longestStreak: number;
  busiest: { value: number; date: string };
  /** Heat level (0-4) per day, same order as the input. */
  levels: HeatLevel[];
}

export function summarizeGraph(days: readonly ActivityDay[], type: ActivityGraphType): GraphSummary {
  const values = days.map((day) => dayValue(day, type));
  const max = Math.max(1, ...values);
  const levels = values.map<HeatLevel>((v) => (!v ? 0 : v <= max * 0.25 ? 1 : v <= max * 0.5 ? 2 : v <= max * 0.75 ? 3 : 4));
  let streak = 0;
  let longestStreak = 0;
  let activeDays = 0;
  let busiestIndex = 0;
  values.forEach((value, index) => {
    if (value) {
      streak++;
      activeDays++;
      longestStreak = Math.max(longestStreak, streak);
    } else if (new Date(days[index]?.date ?? 0).getDay() % 6) {
      streak = 0; // weekends do not break a streak
    }
    if (value > (values[busiestIndex] ?? 0)) busiestIndex = index;
  });
  return {
    total: values.reduce((sum, value) => sum + value, 0),
    activeDays,
    longestStreak,
    busiest: { value: values[busiestIndex] ?? 0, date: days[busiestIndex]?.date ?? '' },
    levels,
  };
}
