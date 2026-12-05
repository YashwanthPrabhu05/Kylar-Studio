import { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatRelative } from '@/lib/time';
import type { ActivityEvent } from '../types';

const TimelineItem = memo(function TimelineItem({ event }: { event: ActivityEvent }) {
  const target = <b className="font-medium text-fg">{event.target}</b>;
  return (
    <li className="group relative pb-5 pl-7 last:pb-1 before:absolute before:top-3.5 before:bottom-[-2px] before:left-[5px] before:w-0.5 before:rounded-sm before:bg-line last:before:hidden">
      <span
        aria-hidden="true"
        className="absolute top-1 left-0 size-3 rounded-full bg-line-strong ring-3 ring-surface group-first:bg-ink"
      />
      <time dateTime={event.at} className="block text-[13px] leading-[18px] text-fg-muted">
        {formatRelative(event.at)}
      </time>
      <p className="mt-0.5 text-[15px] leading-[22px] text-fg-muted">
        <b className="font-medium text-fg">{event.actor}</b> {event.verb}{' '}
        {event.to ? (
          <Link to={event.to} className="hover:underline">
            {target}
          </Link>
        ) : (
          target
        )}
      </p>
    </li>
  );
});

interface ActivityTimelineProps {
  events: readonly ActivityEvent[];
}

export function ActivityTimeline({ events }: ActivityTimelineProps) {
  return (
    <ul>
      {events.map((event) => (
        <TimelineItem key={event.id} event={event} />
      ))}
    </ul>
  );
}
