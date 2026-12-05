import { Fragment, useMemo, useState } from 'react';
import { copy } from '@/config/copy';
import { cn } from '@/lib/cn';
import { formatDate, formatMonth } from '@/lib/time';
import { AsyncView } from '@/components/ui/AsyncView';
import { Panel } from '@/components/ui/Panel';
import { Segmented } from '@/components/ui/Segmented';
import { Skeleton } from '@/components/ui/Skeleton';
import { monthLabels, summarizeGraph, type HeatLevel } from '../activityGraph';
import { useActivityGraph } from '../hooks';
import type { ActivityDay, ActivityGraphType } from '../types';

const heatClass: Record<HeatLevel, string> = {
  0: 'bg-heat-0',
  1: 'bg-heat-1',
  2: 'bg-heat-2',
  3: 'bg-heat-3',
  4: 'bg-heat-4',
};

const typeOptions = (Object.keys(copy.home.graph.types) as ActivityGraphType[]).map((value) => ({
  value,
  label: copy.home.graph.types[value],
}));

/** Weekday labels sit on Mon, Wed and Fri rows (Sunday is row 0). */
const weekdayLabels: Record<number, string> = {
  1: copy.home.graph.weekdays[0],
  3: copy.home.graph.weekdays[1],
  5: copy.home.graph.weekdays[2],
};

function Graph({ days }: { days: readonly ActivityDay[] }) {
  const [type, setType] = useState<ActivityGraphType>('all');
  const summary = useMemo(() => summarizeGraph(days, type), [days, type]);
  const weeks = Math.ceil(days.length / 7);
  const months = useMemo(() => monthLabels(days, formatMonth), [days]);

  return (
    <Panel
      title={copy.home.graph.title(summary.total)}
      action={<Segmented label={copy.home.graph.typeLabel} options={typeOptions} value={type} onChange={setType} />}
    >
      <p className="mb-3 flex flex-wrap gap-x-5 text-[13px] text-fg-muted">
        <span>
          <b className="font-semibold text-fg">{summary.activeDays}</b> {copy.home.graph.activeDays}
        </span>
        <span>
          <b className="font-semibold text-fg">{summary.longestStreak}</b>
          {copy.home.graph.streak}
        </span>
        <span>
          {copy.home.graph.busiest}: <b className="font-semibold text-fg">{summary.busiest.value}</b> {copy.home.graph.busiestOn}{' '}
          {summary.busiest.date && formatDate(summary.busiest.date)}
        </span>
      </p>
      <div role="region" aria-label={copy.home.graph.scrollLabel} tabIndex={0} className="overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-accent">
        <div
          role="img"
          aria-label={copy.home.graph.imageLabel(summary.total)}
          className="grid min-w-212 grid-flow-col grid-cols-[2rem_repeat(53,minmax(0.5rem,1fr))] grid-rows-[1.25rem_repeat(7,auto)] gap-0.75"
        >
          <span />
          {Array.from({ length: 7 }, (_, row) => (
            <span key={row} className="flex items-center text-xs text-fg-muted">
              {weekdayLabels[row]}
            </span>
          ))}
          {Array.from({ length: weeks }, (_, week) => {
            return (
              <Fragment key={week}>
                <span className="relative text-xs whitespace-nowrap text-fg-muted">
                  <span className="absolute left-0">{months[week]}</span>
                </span>
                {Array.from({ length: 7 }, (_, row) => {
                  const index = week * 7 + row;
                  const day = days[index];
                  if (!day) return <span key={row} />;
                  return (
                    <span
                      key={row}
                      title={copy.home.graph.cellTitle(formatDate(day.date), day.upload, day.review, day.comment)}
                      className={cn('aspect-square rounded-full', heatClass[summary.levels[index] ?? 0])}
                    />
                  );
                })}
              </Fragment>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-fg-muted">
        <span>{copy.home.graph.footer}</span>
        <span aria-hidden="true" className="inline-flex items-center gap-1">
          {copy.home.graph.quiet}
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <i key={level} className={cn('size-2.5 rounded-full', heatClass[level])} />
          ))}
          {copy.home.graph.busy}
        </span>
      </div>
    </Panel>
  );
}

export function ActivityHeatmap() {
  const state = useActivityGraph();
  return (
    <AsyncView state={state} loading={<Skeleton className="h-64 rounded-panel" />}>
      {(days) => <Graph days={days} />}
    </AsyncView>
  );
}
